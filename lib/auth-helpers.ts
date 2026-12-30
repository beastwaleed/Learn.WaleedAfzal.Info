import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { User, type UserRole } from "@/models/User";

export interface SessionUser {
  id: string;
  name?: string | null;
  email?: string | null;
  role: UserRole;
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  let session = null;
  try {
    session = await auth();
  } catch {
    return null;
  }
  if (!session?.user?.id) return null;

  // Look up the role in the database so role changes take effect even when
  // an old session token is still present.
  let role: UserRole = ((session.user as { role?: UserRole }).role ??
    "customer") as UserRole;
  try {
    await connectDB();
    const dbUser = await User.findById(session.user.id)
      .select("role isActive")
      .lean();
    if (!dbUser || !dbUser.isActive) return null;
    role = (dbUser.role as UserRole) ?? role;
  } catch {
    // Fall back to the token role if the database is unavailable.
  }

  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    role,
  };
}

export async function requireAuth(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  return user;
}

export async function requireAdmin(): Promise<SessionUser> {
  const user = await requireAuth();
  if (user.role !== "admin" && user.role !== "super_admin") {
    redirect("/dashboard");
  }
  return user;
}

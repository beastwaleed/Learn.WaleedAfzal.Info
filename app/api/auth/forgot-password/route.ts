import { NextResponse } from "next/server";
import { z } from "zod";
import crypto from "crypto";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";

const schema = z.object({ email: z.string().email() });

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();

    try {
      await connectDB();
    } catch {
      return NextResponse.json(
        { error: "Service is temporarily unavailable. Please try again." },
        { status: 503 }
      );
    }

    const user = await User.findOne({ email }).select("+resetPasswordToken");

    // Always respond success to avoid email enumeration.
    if (!user || !user.isActive) {
      return NextResponse.json({
        message:
          "If an account exists for that email, a password reset link has been generated.",
      });
    }

    const rawToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000);
    await user.save();

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL ||
      process.env.NEXT_PUBLIC_APP_URL ||
      "https://learn.waleedafzal.info";
    const baseUrl = /^https?:\/\//i.test(siteUrl)
      ? siteUrl.replace(/\/+$/, "")
      : `https://${siteUrl}`;
    const resetUrl = `${baseUrl}/reset-password?token=${rawToken}`;

    // Email is not configured (no Resend). Surface the link so the user can
    // copy it. When an email provider is added later, send the link instead.
    const hasEmailProvider = Boolean(process.env.RESEND_API_KEY);
    if (hasEmailProvider) {
      // Placeholder: wire Resend/SMTP here to email resetUrl to user.email.
    }

    return NextResponse.json({
      message:
        "If an account exists for that email, a password reset link has been generated.",
      ...(hasEmailProvider ? {} : { resetUrl }),
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
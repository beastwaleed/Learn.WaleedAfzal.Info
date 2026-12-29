"use server";

import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-helpers";
import { SiteSettings } from "@/models/SiteSettings";
import { AuditLog } from "@/models/AuditLog";

async function requireAdminUser() {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "super_admin")) {
    throw new Error("Forbidden");
  }
  return user;
}

export async function updatePaymentSettings(formData: FormData) {
  const user = await requireAdminUser();
  await connectDB();

  let settings = await SiteSettings.findOne();
  if (!settings) settings = await SiteSettings.create({});

  settings.siteName = String(formData.get("siteName") ?? settings.siteName).trim() || settings.siteName;
  settings.supportEmail = String(formData.get("supportEmail") ?? settings.supportEmail).trim() || settings.supportEmail;
  settings.whatsappNumber = String(formData.get("whatsappNumber") ?? "").trim();

  const methodIds = ["meezan_bank", "easypaisa", "jazzcash"] as const;
  settings.paymentMethods = methodIds.map((id) => {
    const existing = settings!.paymentMethods.find((m) => m.id === id);
    return {
      id,
      label: String(formData.get(`${id}_label`) ?? existing?.label ?? id).trim() || id,
      enabled: formData.get(`${id}_enabled`) === "on",
      accountHolderName: String(formData.get(`${id}_accountHolderName`) ?? "").trim(),
      accountNumber: String(formData.get(`${id}_accountNumber`) ?? "").trim(),
      iban: String(formData.get(`${id}_iban`) ?? "").trim(),
      bankOrWalletName: String(formData.get(`${id}_bankOrWalletName`) ?? existing?.bankOrWalletName ?? id).trim() || id,
      instructions: String(formData.get(`${id}_instructions`) ?? "").trim(),
    };
  });

  await settings.save();
  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "settings.payments",
    targetType: "SiteSettings",
    targetId: settings._id.toString(),
    metadata: { updated: true },
  });
  revalidatePath("/admin/settings/payments");
  revalidatePath("/checkout");
}

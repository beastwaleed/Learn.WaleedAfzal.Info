import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { SiteSettings } from "@/models/SiteSettings";

export async function GET() {
  try {
    await connectDB();
    let doc = await SiteSettings.findOne().lean();
    if (!doc) {
      doc = (await SiteSettings.create({})).toObject();
    }

    const methods = (doc.paymentMethods ?? [])
      .filter((m) => m.enabled)
      .map((m) => ({
        id: m.id,
        label: m.label,
        bankOrWalletName: m.bankOrWalletName,
        accountHolderName: m.accountHolderName,
        accountNumber: m.accountNumber,
        iban: m.iban,
        instructions: m.instructions,
      }));

    return NextResponse.json({
      supportEmail: doc.supportEmail,
      whatsappNumber: doc.whatsappNumber,
      paymentMethods: methods,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to load payment settings." },
      { status: 500 }
    );
  }
}
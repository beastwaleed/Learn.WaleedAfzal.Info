import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPaymentMethodConfig {
  id: "meezan_bank" | "easypaisa" | "jazzcash";
  label: string;
  enabled: boolean;
  accountHolderName: string;
  accountNumber: string;
  iban?: string;
  bankOrWalletName: string;
  instructions: string;
}

export interface ISiteSettings extends Document {
  siteName: string;
  supportEmail: string;
  whatsappNumber: string;
  paymentMethods: IPaymentMethodConfig[];
  updatedAt: Date;
}

const PaymentMethodConfigSchema = new Schema<IPaymentMethodConfig>(
  {
    id: {
      type: String,
      enum: ["meezan_bank", "easypaisa", "jazzcash"],
      required: true,
    },
    label: { type: String, required: true },
    enabled: { type: Boolean, default: true },
    accountHolderName: { type: String, default: "" },
    accountNumber: { type: String, default: "" },
    iban: { type: String, default: "" },
    bankOrWalletName: { type: String, required: true },
    instructions: { type: String, default: "" },
  },
  { _id: false }
);

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    siteName: { type: String, default: "Waleed Afzal Learn" },
    supportEmail: { type: String, default: "support@learn.waleedafzal.info" },
    whatsappNumber: { type: String, default: "" },
    paymentMethods: {
      type: [PaymentMethodConfigSchema],
      default: [
        {
          id: "meezan_bank",
          label: "Meezan Bank",
          enabled: true,
          accountHolderName: "Configure in Admin Settings",
          accountNumber: "Configure in Admin Settings",
          iban: "",
          bankOrWalletName: "Meezan Bank",
          instructions:
            "Transfer the exact order amount to the Meezan Bank account above and upload your payment receipt.",
        },
        {
          id: "easypaisa",
          label: "Easypaisa",
          enabled: true,
          accountHolderName: "Configure in Admin Settings",
          accountNumber: "Configure in Admin Settings",
          bankOrWalletName: "Easypaisa",
          instructions:
            "Send the exact order amount via Easypaisa and upload a screenshot of the confirmation.",
        },
        {
          id: "jazzcash",
          label: "JazzCash",
          enabled: true,
          accountHolderName: "Configure in Admin Settings",
          accountNumber: "Configure in Admin Settings",
          bankOrWalletName: "JazzCash",
          instructions:
            "Send the exact order amount via JazzCash and upload a screenshot of the confirmation.",
        },
      ],
    },
  },
  { timestamps: true }
);

export const SiteSettings: Model<ISiteSettings> =
  mongoose.models.SiteSettings ||
  mongoose.model<ISiteSettings>("SiteSettings", SiteSettingsSchema);

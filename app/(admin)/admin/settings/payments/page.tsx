import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { SiteSettings } from "@/models/SiteSettings";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { updatePaymentSettings } from "./actions";

export default async function AdminPaymentSettingsPage() {
  await requireAdmin();
  const settings = process.env.MONGODB_URI
    ? await (async () => {
        await connectDB();
        let doc = await SiteSettings.findOne().lean();
        if (!doc) doc = (await SiteSettings.create({})).toObject();
        return doc;
      })()
    : null;

  const methods = settings?.paymentMethods ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Payment Settings
        </h1>
        <p className="text-sm text-slate-600">
          Configure payment methods and support details.
        </p>
      </div>

      <form action={updatePaymentSettings} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>General</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-3">
            <Input name="siteName" defaultValue={settings?.siteName ?? "Waleed Afzal Learn"} placeholder="Site name" />
            <Input name="supportEmail" defaultValue={settings?.supportEmail ?? ""} placeholder="Support email" />
            <Input name="whatsappNumber" defaultValue={settings?.whatsappNumber ?? ""} placeholder="WhatsApp number" />
          </CardContent>
        </Card>

        {["meezan_bank", "easypaisa", "jazzcash"].map((id) => {
          const method = methods.find((m) => m.id === id);
          return (
            <Card key={id}>
              <CardHeader>
                <CardTitle>{method?.label ?? id}</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-3">
                <input type="hidden" name={`${id}_id`} value={id} />
                <Input name={`${id}_label`} defaultValue={method?.label ?? id} placeholder="Label" />
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" name={`${id}_enabled`} defaultChecked={method?.enabled ?? true} />
                  Enabled
                </label>
                <Input name={`${id}_accountHolderName`} defaultValue={method?.accountHolderName ?? ""} placeholder="Account holder" />
                <Input name={`${id}_accountNumber`} defaultValue={method?.accountNumber ?? ""} placeholder="Account number" />
                <Input name={`${id}_iban`} defaultValue={method?.iban ?? ""} placeholder="IBAN" />
                <Input name={`${id}_bankOrWalletName`} defaultValue={method?.bankOrWalletName ?? ""} placeholder="Bank/wallet name" />
                <textarea
                  name={`${id}_instructions`}
                  defaultValue={method?.instructions ?? ""}
                  className="min-h-20 rounded-md border border-ink/20 p-3"
                  placeholder="Instructions"
                />
              </CardContent>
            </Card>
          );
        })}

        <Button type="submit" variant="primary">
          Save settings
        </Button>
      </form>
    </div>
  );
}

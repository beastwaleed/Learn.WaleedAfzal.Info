import { requireAdmin } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { AuditLog } from "@/models/AuditLog";
import { User } from "@/models/User";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AdminAuditLogsPage() {
  await requireAdmin();
  const logs = process.env.MONGODB_URI
    ? await (async () => {
        await connectDB();
        const docs = await AuditLog.find().sort({ createdAt: -1 }).limit(100).lean();
        const actors = await User.find({ _id: { $in: docs.map((d) => d.actorId) } })
          .select("email name")
          .lean();
        const actorMap = new Map(actors.map((u) => [u._id.toString(), u]));
        return docs.map((d) => ({
          ...d,
          actor: actorMap.get(d.actorId.toString()),
        }));
      })()
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Audit Logs
        </h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Recent activity ({logs.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {logs.length === 0 ? (
            <p className="text-sm text-slate-500">No audit logs yet.</p>
          ) : (
            <div className="divide-y divide-slate-200">
              {logs.map((log) => (
                <div key={log._id.toString()} className="py-3">
                  <p className="text-sm font-medium text-slate-900">
                    {log.action} · {log.targetType}
                    {log.targetId ? ` ${log.targetId}` : ""}
                  </p>
                  <p className="text-xs text-slate-500">
                    {log.actor?.email ?? log.actorId.toString()} ({log.actorRole}) ·{" "}
                    {new Date(log.createdAt).toLocaleString()}
                  </p>
                  {log.metadata ? (
                    <pre className="mt-1 overflow-x-auto text-xs text-slate-600">
                      {JSON.stringify(log.metadata)}
                    </pre>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

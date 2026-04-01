"use client";

export const dynamic = "force-dynamic";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useAuth } from "@clerk/nextjs";
import { useState } from "react";

export default function ManageOwnTasksPage() {
  const { orgId, userId } = useAuth();
  const members = useQuery(
    api.manageOwnTasks.queries.list,
    orgId ? { orgId } : "skip"
  );
  const updateRole = useMutation(api.manageOwnTasks.mutations.updateRole);
  const removeMember = useMutation(api.manageOwnTasks.mutations.removeMember);

  const [removing, setRemoving] = useState<string | null>(null);

  if (!orgId) {
    return <div className="p-6 text-muted-foreground">Select an organization to continue.</div>;
  }

  if (members === undefined) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 bg-muted rounded" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manage Own Tasks</h1>
      </div>

      <div className="border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="text-left px-4 py-3 text-sm font-medium">Email</th>
              <th className="text-left px-4 py-3 text-sm font-medium">Role</th>
              <th className="text-left px-4 py-3 text-sm font-medium">Joined</th>
              <th className="text-left px-4 py-3 text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.map((m: { _id: string; email: string; role: string; joinedAt: string }) => (
              <tr key={m._id} className="border-t hover:bg-muted/50">
                <td className="px-4 py-3">{m.email}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-secondary">
                    {m.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {new Date(m.joinedAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={async () => {
                      setRemoving(m._id);
                      await removeMember({ id: m._id as any, orgId: orgId! });
                      setRemoving(null);
                    }}
                    disabled={removing === m._id}
                    className="text-sm text-destructive hover:underline disabled:opacity-50"
                  >
                    {removing === m._id ? "Removing..." : "Remove"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

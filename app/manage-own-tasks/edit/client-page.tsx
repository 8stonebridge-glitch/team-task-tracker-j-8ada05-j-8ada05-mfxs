"use client";

export const dynamic = "force-dynamic";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useAuth } from "@clerk/nextjs";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function InviteMemberPage() {
  const { orgId, userId } = useAuth();
  const router = useRouter();
  const addMember = useMutation(api.manage-own-tasks.mutations.addMember);

  const [email, setEmail] = useState("");
  const [role, setRole] = useState("member");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!orgId || !userId) return;

    setIsSubmitting(true);
    setError(null);

    try {
      await addMember({ email, role, orgId, userId });
      router.push("/manage-own-tasks");
    } catch (err: any) {
      setError(err.message || "Failed to invite member");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!orgId) {
    return <div className="p-6 text-muted-foreground">Select an organization to continue.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Invite Member</h1>

      {error && (
        <div className="bg-destructive/10 text-destructive p-3 rounded mb-4">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border rounded px-3 py-2"
            placeholder="colleague@company.com"
          />
        </div>

        <div>
          <label htmlFor="role" className="block text-sm font-medium mb-1">Role</label>
          <select
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border rounded px-3 py-2"
          >
            {(["admin","member"] as string[]).map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={isSubmitting || !email}
          className="bg-primary text-primary-foreground px-4 py-2 rounded disabled:opacity-50"
        >
          {isSubmitting ? "Inviting..." : "Invite Member"}
        </button>
      </form>
    </div>
  );
}

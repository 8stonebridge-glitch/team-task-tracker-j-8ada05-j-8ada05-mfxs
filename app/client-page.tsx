"use client";

export const dynamic = "force-dynamic";
import { useAuth } from "@clerk/nextjs";
import { Button, Card, CardContent, CardHeader } from "@aes/ui";
import Link from "next/link";

export default function DashboardPage() {
  const { orgId, userId, isLoaded } = useAuth();

  if (!isLoaded) return null;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Welcome to Team Task Tracker</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold">View Tasks</h2>
          </CardHeader>
          <CardContent>
            <p>View tasks assigned to you or your team.</p>
            <Link href="/view-tasks">
              <Button className="mt-2">Go to View Tasks</Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold">Manage Own Tasks</h2>
          </CardHeader>
          <CardContent>
            <p>Manage your own tasks efficiently.</p>
            <Link href="/manage-own-tasks">
              <Button className="mt-2">Go to Manage Own Tasks</Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold">Assign Tasks</h2>
          </CardHeader>
          <CardContent>
            <p>Assign tasks to team members as a project manager.</p>
            <Link href="/assign-tasks">
              <Button className="mt-2">Go to Assign Tasks</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

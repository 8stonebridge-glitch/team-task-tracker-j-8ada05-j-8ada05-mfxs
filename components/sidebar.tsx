"use client";

import { Home, LayoutDashboard, ClipboardList, UserCheck, UserPlus } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Dashboard", icon: <Home /> },
    { href: "/view-tasks", label: "View Tasks", icon: <ClipboardList /> },
    { href: "/manage-own-tasks", label: "Manage Own Tasks", icon: <UserCheck /> },
    { href: "/assign-tasks", label: "Assign Tasks", icon: <UserPlus /> },
  ];

  return (
    <div className="bg-gray-950 text-white w-64 min-h-screen">
      <div className="p-4 text-xl font-bold">Team Task Tracker</div>
      <nav className="mt-4">
        {links.map(({ href, label, icon }) => (
          <Link key={href} href={href} className={`flex items-center p-4 ${pathname === href ? "bg-gray-800" : ""}`}>
            {icon}
            <span className="ml-3">{label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}

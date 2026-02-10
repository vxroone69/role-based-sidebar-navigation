"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { userRole } from "../lib/mockRole";
import { getMenuItemsForRole } from "../lib/menuConfig";

interface SidebarProps {
  role: userRole;
}

export default function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const menuItems = getMenuItemsForRole(role);

  return (
    <aside className="w-64 bg-gray-800 text-white min-h-screen">
      <nav className="py-4">
        <ul>
          {menuItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block px-6 py-3 transition-colors ${
                    isActive
                      ? "bg-gray-700 border-l-4 border-green-500 font-semibold"
                      : "hover:bg-gray-700"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
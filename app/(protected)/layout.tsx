//protected layout, will be used for all protected pages (dashboard, profile, settings, etc.)

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { getUserRole } from "../lib/mockRole";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const userRole = getUserRole();

  return (
    <div className="flex flex-col min-h-screen">
      <Header role={userRole} />
      <div className="flex flex-1">
        <Sidebar role={userRole} />
        <main className="flex-1 p-8 bg-gray-50">{children}</main>
      </div>
    </div>
  );
}
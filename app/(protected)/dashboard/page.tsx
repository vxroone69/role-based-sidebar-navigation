/**
 * Dashboard Page
 * 
 * This page is visible to all authenticated users (admin, validator, viewer)
 * It displays a summary/overview of the application
 * 
 * Key Learning Points:
 * - This is a Server Component by default (no "use client")
 * - Server components can access databases/APIs securely
 * - No hooks here (hooks need "use client")
 */

export default function DashboardPage() {
  // Mock data - in real app, this would come from database
  const stats = [
    { label: "Total Records", value: "1,234", color: "bg-blue-500" },
    { label: "Pending Review", value: "45", color: "bg-yellow-500" },
    { label: "Completed", value: "1,189", color: "bg-green-500" },
  ];

  return (
    <div>
      {/* Page Title */}
      <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
      <p className="text-gray-600 mb-8">Welcome back! Here&apos;s your overview.</p>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
            <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
            <div className={`h-1 w-16 ${stat.color} rounded mt-4`}></div>
          </div>
        ))}
      </div>

      {/* Content Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4">Recent Activity</h2>
        <p className="text-gray-600">
          Activity feed and updates will appear here in future updates.
        </p>
      </div>
    </div>
  );
}
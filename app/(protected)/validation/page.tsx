/**
 * Validation Page
 * 
 * ROLE-BASED ACCESS: Only "admin" and "validator" roles can see this
 * 
 * Key Learning:
 * - We use ProtectedRoute to enforce access control
 * - Viewers will see AccessDenied page
 */

import ProtectedRoute from "../../components/ProtectedRoute";

// Mock validation tasks
const validationTasks = [
  {
    id: 1,
    title: "Review Customer Profile",
    status: "pending",
    priority: "high",
    assignee: "John Admin",
  },
  {
    id: 2,
    title: "Verify Document",
    status: "in-progress",
    priority: "medium",
    assignee: "Jane Validator",
  },
  {
    id: 3,
    title: "Compliance Check",
    status: "pending",
    priority: "high",
    assignee: "Unassigned",
  },
];

export default function ValidationPage() {
  return (
    <ProtectedRoute allowedRoles={["admin", "validator"]}>
      <div>
        {/* Page Header */}
        <h1 className="text-4xl font-bold mb-2">Validation</h1>
        <p className="text-gray-600 mb-8">
          Review and validate pending tasks
        </p>

        {/* Tasks Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            {/* Table Header */}
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">
                  Task
                </th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">
                  Status
                </th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">
                  Priority
                </th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">
                  Assigned To
                </th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">
                  Action
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {validationTasks.map((task) => (
                <tr key={task.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-800">
                    {task.title}
                  </td>
                  <td className="px-6 py-4">
                    {/* Status Badge */}
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        task.status === "pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {/* Priority Badge */}
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        task.priority === "high"
                          ? "bg-red-100 text-red-800"
                          : "bg-orange-100 text-orange-800"
                      }`}
                    >
                      {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{task.assignee}</td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:text-blue-800 font-medium">
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-gray-600 text-sm">Pending</p>
            <p className="text-3xl font-bold text-yellow-600">2</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-gray-600 text-sm">In Progress</p>
            <p className="text-3xl font-bold text-blue-600">1</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-gray-600 text-sm">Completed</p>
            <p className="text-3xl font-bold text-green-600">0</p>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
import Link from "next/link";

export default function AccessDenied() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="text-center bg-white p-8 rounded-lg shadow-lg max-w-md">
        {/* Error Code */}
        <h1 className="text-6xl font-bold text-red-600 mb-2">403</h1>
        
        {/* Error Title */}
        <h2 className="text-3xl font-semibold text-gray-800 mb-4">
          Access Denied
        </h2>

        {/* Error Description */}
        <p className="text-gray-600 mb-6">
          You don&apos;t have permission to access this page. 
          Please contact your administrator if you believe this is a mistake.
        </p>

        {/* Action Button */}
        <Link
          href="/dashboard"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}
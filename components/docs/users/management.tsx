"use client";

export default function UsersManagement() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-[#60a5fa] mb-2">User Management</h1>
        <p className="text-gray-400">User accounts and access control</p>
      </header>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Overview</h2>
        <p className="text-gray-300">
          User data is stored in Supabase. This page provides tools for managing user accounts, monitoring status, and controlling access.
        </p>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">User Statuses</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-2 text-gray-300">Status</th>
                <th className="text-left py-2 text-gray-300">Description</th>
                <th className="text-left py-2 text-gray-300">Indicator</th>
              </tr>
            </thead>
            <tbody className="text-gray-400">
              <tr className="border-b border-[#333]">
                <td className="py-2">Active</td>
                <td className="py-2">Currently engaged with the platform</td>
                <td className="py-2"><span className="inline-block w-3 h-3 bg-[#3fb950] rounded-full"></span> Green</td>
              </tr>
              <tr className="border-b border-[#333]">
                <td className="py-2">Inactive</td>
                <td className="py-2">Account exists but not actively using</td>
                <td className="py-2"><span className="inline-block w-3 h-3 bg-gray-500 rounded-full"></span> Gray</td>
              </tr>
              <tr>
                <td className="py-2">Pending</td>
                <td className="py-2">Awaiting verification or setup completion</td>
                <td className="py-2"><span className="inline-block w-3 h-3 bg-yellow-500 rounded-full"></span> Yellow</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Key Metrics</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#1a1a1a] rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-[#60a5fa]">3</div>
            <div className="text-gray-400 text-sm">Total Users</div>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-[#3fb950]">2</div>
            <div className="text-gray-400 text-sm">Active Users</div>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-[#a78bfa]">170</div>
            <div className="text-gray-400 text-sm">Total Sessions</div>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">User Roles</h2>

        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium text-[#3fb950] mb-2">Admin</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li>Full access to all features</li>
              <li>Can manage other users</li>
              <li>Access to analytics and settings</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium text-[#58a6ff] mb-2">User</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li>Standard access to platform features</li>
              <li>Personal workspace management</li>
              <li>Chat and document creation</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#252525] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#60a5fa] mb-4">Actions Available</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li><strong>Search users</strong> - Find users by name or email</li>
          <li><strong>Filter by status</strong> - View active, inactive, or pending users</li>
          <li><strong>View details</strong> - See user activity and session history</li>
          <li><strong>Manage roles</strong> - Assign or change user permissions</li>
        </ul>
      </section>
    </div>
  );
}

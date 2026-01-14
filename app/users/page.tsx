"use client";

import { Users, BarChart3 } from "lucide-react";

export default function UsersPage() {
  return (
    <div className="h-full overflow-y-auto p-8">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Page Header */}
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-lg bg-[#252525] text-[#58a6ff]">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#60a5fa]">Users</h1>
            <p className="text-sm text-[#6e7681]">Analytics & management</p>
          </div>
        </div>

        {/* ==================== ANALYTICS ==================== */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-[#333] pb-3">
            <BarChart3 className="w-5 h-5 text-[#3fb950]" />
            <h2 className="text-xl font-bold text-[#e6edf3]">User Analytics</h2>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Overview</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-[#1a1a1a] rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#60a5fa]">25</div>
                <div className="text-gray-400 text-sm">Total Users</div>
              </div>
              <div className="bg-[#1a1a1a] rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#3fb950]">17 (68%)</div>
                <div className="text-gray-400 text-sm">Activated</div>
              </div>
              <div className="bg-[#1a1a1a] rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-[#a78bfa]">120+</div>
                <div className="text-gray-400 text-sm">Total Tickets</div>
              </div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Use Case Breakdown</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-[#3fb950] pl-4">
                <h4 className="text-[#3fb950] font-medium">Business Operations</h4>
                <p className="text-gray-400 text-sm">1 user, 79 docs | User: daniel-stern</p>
                <p className="text-gray-300 mt-1">Brand bible, pricing strategy, customer service templates</p>
              </div>
              <div className="border-l-4 border-[#f778ba] pl-4">
                <h4 className="text-[#f778ba] font-medium">Content Creation</h4>
                <p className="text-gray-400 text-sm">1 user, 3 books chunked | User: liron (Dan Ariely)</p>
                <p className="text-gray-300 mt-1">Celebrity content strategy, AI image prompts, carousels</p>
              </div>
              <div className="border-l-4 border-[#58a6ff] pl-4">
                <h4 className="text-[#58a6ff] font-medium">Investment & Research</h4>
                <p className="text-gray-400 text-sm">1 user, 22 tickets | User: iddo</p>
                <p className="text-gray-300 mt-1">Crypto analysis, geopolitical research, wellness planning</p>
              </div>
              <div className="border-l-4 border-[#f0883e] pl-4">
                <h4 className="text-[#f0883e] font-medium">Technical Documentation</h4>
                <p className="text-gray-400 text-sm">1 user, 7 tickets | User: elad</p>
                <p className="text-gray-300 mt-1">PLC programming, dairy separator systems, test plans</p>
              </div>
              <div className="border-l-4 border-[#a78bfa] pl-4">
                <h4 className="text-[#a78bfa] font-medium">Product Building</h4>
                <p className="text-gray-400 text-sm">3 users, 63 tickets | User: yaron (CHAMPION)</p>
                <p className="text-gray-300 mt-1">Daily power user building Jarvis + personal projects</p>
              </div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Activation Funnel</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#333]">
                    <th className="text-left py-2 text-gray-300">Stage</th>
                    <th className="text-left py-2 text-gray-300">Count</th>
                    <th className="text-left py-2 text-gray-300">Percentage</th>
                  </tr>
                </thead>
                <tbody className="text-gray-400">
                  <tr className="border-b border-[#333]">
                    <td className="py-2">Signed Up</td>
                    <td className="py-2">25</td>
                    <td className="py-2">100%</td>
                  </tr>
                  <tr className="border-b border-[#333]">
                    <td className="py-2">Created Ticket</td>
                    <td className="py-2">17</td>
                    <td className="py-2">68%</td>
                  </tr>
                  <tr className="border-b border-[#333]">
                    <td className="py-2">Active 7d</td>
                    <td className="py-2">15</td>
                    <td className="py-2">60%</td>
                  </tr>
                  <tr>
                    <td className="py-2">Power User</td>
                    <td className="py-2">7</td>
                    <td className="py-2">28%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Key Insights</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-medium text-[#3fb950] mb-3">Strengths</h4>
                <ul className="list-disc list-inside text-gray-300 space-y-1">
                  <li><strong>60% active in last 7 days</strong></li>
                  <li><strong>7 power users (28%)</strong></li>
                  <li><strong>120+ total tickets</strong></li>
                  <li><strong>Diverse use cases</strong></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-medium text-[#f87171] mb-3">Areas to Address</h4>
                <ul className="list-disc list-inside text-gray-300 space-y-1">
                  <li><strong>Only 32% onboarded</strong></li>
                  <li><strong>4 dormant users (16%)</strong></li>
                  <li><strong>5 at-risk users</strong></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== USER MANAGEMENT ==================== */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-[#333] pb-3">
            <Users className="w-5 h-5 text-[#58a6ff]" />
            <h2 className="text-xl font-bold text-[#e6edf3]">User Management</h2>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Overview</h3>
            <p className="text-gray-300">
              User data is stored in Supabase. This page provides tools for managing user accounts, monitoring status, and controlling access.
            </p>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">User Statuses</h3>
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
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Key Metrics</h3>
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
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">User Roles</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-[#3fb950] font-medium mb-2">Admin</h4>
                <ul className="list-disc list-inside text-gray-300 space-y-1">
                  <li>Full access to all features</li>
                  <li>Can manage other users</li>
                  <li>Access to analytics and settings</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[#58a6ff] font-medium mb-2">User</h4>
                <ul className="list-disc list-inside text-gray-300 space-y-1">
                  <li>Standard access to platform features</li>
                  <li>Personal workspace management</li>
                  <li>Chat and document creation</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-6">
            <h3 className="text-lg font-semibold text-[#60a5fa] mb-4">Actions Available</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li><strong>Search users</strong> - Find users by name or email</li>
              <li><strong>Filter by status</strong> - View active, inactive, or pending users</li>
              <li><strong>View details</strong> - See user activity and session history</li>
              <li><strong>Manage roles</strong> - Assign or change user permissions</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

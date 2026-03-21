import React from 'react';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-blue-600">Nexus SaaS</h1>
        </div>
        <nav className="mt-6">
          <a href="#" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-blue-500 hover:text-white bg-blue-500 text-white">
            Overview
          </a>
          <a href="#" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-blue-500 hover:text-white text-gray-700">
            Users
          </a>
          <a href="#" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-blue-500 hover:text-white text-gray-700">
            Subscriptions
          </a>
          <a href="#" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-blue-500 hover:text-white text-gray-700">
            Analytics
          </a>
          <a href="#" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-blue-500 hover:text-white text-gray-700">
            Settings
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <header className="flex justify-between items-center bg-white p-6 shadow rounded-md mb-8">
          <h2 className="text-xl font-semibold text-gray-800">Dashboard Overview</h2>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Welcome, Admin</span>
            <img className="h-10 w-10 rounded-full" src="https://ui-avatars.com/api/?name=Admin" alt="Admin" />
          </div>
        </header>

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-md shadow flex items-center justify-between">
            <div>
              <h3 className="text-gray-500 text-sm">Total Active Users</h3>
              <p className="text-3xl font-bold text-gray-800">12,430</p>
            </div>
            <div className="bg-blue-100 text-blue-600 p-3 rounded-full">+14%</div>
          </div>
          <div className="bg-white p-6 rounded-md shadow flex items-center justify-between">
            <div>
              <h3 className="text-gray-500 text-sm">Active Subscriptions</h3>
              <p className="text-3xl font-bold text-gray-800">8,920</p>
            </div>
            <div className="bg-green-100 text-green-600 p-3 rounded-full">+7%</div>
          </div>
          <div className="bg-white p-6 rounded-md shadow flex items-center justify-between">
            <div>
              <h3 className="text-gray-500 text-sm">Monthly Revenue</h3>
              <p className="text-3xl font-bold text-gray-800">$142,300</p>
            </div>
            <div className="bg-blue-100 text-blue-600 p-3 rounded-full">+22%</div>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-md shadow overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm border-b">
                <th className="p-4">User</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4">Joined</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b transition hover:bg-gray-50">
                <td className="p-4 flex items-center space-x-3">
                  <img className="h-8 w-8 rounded-full" src="https://ui-avatars.com/api/?name=John+Doe" alt="User" />
                  <span className="font-medium">John Doe</span>
                </td>
                <td className="p-4 text-gray-600">john@example.com</td>
                <td className="p-4"><span className="bg-indigo-100 text-indigo-800 py-1 px-3 rounded-full text-xs">ENTERPRISE</span></td>
                <td className="p-4"><span className="bg-green-100 text-green-800 py-1 px-3 rounded-full text-xs">ACTIVE</span></td>
                <td className="p-4 text-gray-500">Mar 18, 2026</td>
              </tr>
              <tr className="border-b transition hover:bg-gray-50">
                <td className="p-4 flex items-center space-x-3">
                  <img className="h-8 w-8 rounded-full" src="https://ui-avatars.com/api/?name=Jane+Smith" alt="User" />
                  <span className="font-medium">Jane Smith</span>
                </td>
                <td className="p-4 text-gray-600">jane.smith@company.com</td>
                <td className="p-4"><span className="bg-gray-100 text-gray-800 py-1 px-3 rounded-full text-xs">USER</span></td>
                <td className="p-4"><span className="bg-green-100 text-green-800 py-1 px-3 rounded-full text-xs">ACTIVE</span></td>
                <td className="p-4 text-gray-500">Mar 22, 2026</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

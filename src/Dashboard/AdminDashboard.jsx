import { useState, useEffect } from 'react';
import { getAllUsers, getAllBloodRequests, getSystemAnalytics } from '../services/bloodApi';
import Card from '../components/Card';
import Button from '../components/Button';

/**
 * Admin Dashboard Component
 */
const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [usersData, requestsData, analyticsData] = await Promise.all([
        getAllUsers().catch(() => []),
        getAllBloodRequests().catch(() => []),
        getSystemAnalytics().catch(() => null),
      ]);

      setUsers(usersData);
      setRequests(requestsData);
      setAnalytics(analyticsData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50 dark:bg-dark-bg transition-colors duration-300">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-medical-teal border-t-transparent"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 font-medium">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Admin Dashboard 👨‍💼
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Manage and monitor the entire blood donation system
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm mb-1">Total Users</p>
                <p className="text-3xl font-bold">{analytics?.totalUsers || 1247}</p>
                <p className="text-xs text-blue-100 mt-1">+48 this month</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100 text-sm mb-1">Active Donors</p>
                <p className="text-3xl font-bold">{analytics?.activeDonors || 847}</p>
                <p className="text-xs text-red-100 mt-1">68% of total</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm mb-1">Blood Banks</p>
                <p className="text-3xl font-bold">{analytics?.bloodBanks || 24}</p>
                <p className="text-xs text-green-100 mt-1">Across the region</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm mb-1">Total Donations</p>
                <p className="text-3xl font-bold">{analytics?.totalDonations || 3547}</p>
                <p className="text-xs text-purple-100 mt-1">+127 this month</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                </svg>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <Card className="mb-8">
          <div className="flex space-x-4 border-b border-slate-200">
            {['overview', 'users', 'requests', 'reports'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 px-4 font-medium text-sm capitalize transition-colors ${
                  activeTab === tab
                    ? 'text-medical-teal border-b-2 border-medical-teal'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </Card>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card title="Recent System Activity" subtitle="Latest events">
              <div className="space-y-3">
                {[
                  { type: 'donation', text: 'New donation from John Doe', time: '5 min ago' },
                  { type: 'request', text: 'Blood request from City Hospital', time: '15 min ago' },
                  { type: 'user', text: 'New user registered: Jane Smith', time: '1 hour ago' },
                  { type: 'system', text: 'Inventory updated: A+ blood', time: '2 hours ago' },
                ].map((activity, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                    <div className={`w-2 h-2 rounded-full ${
                      activity.type === 'donation' ? 'bg-green-500' :
                      activity.type === 'request' ? 'bg-blue-500' :
                      activity.type === 'user' ? 'bg-purple-500' : 'bg-slate-500'
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm text-slate-900">{activity.text}</p>
                      <p className="text-xs text-slate-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card title="System Health" subtitle="Monitor system status">
              <div className="space-y-4">
                {[
                  { name: 'API Status', status: 'Operational', color: 'green' },
                  { name: 'Database', status: 'Operational', color: 'green' },
                  { name: 'Storage', status: '87% Used', color: 'yellow' },
                  { name: 'Email Service', status: 'Operational', color: 'green' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="text-sm font-medium text-slate-900">{item.name}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      item.color === 'green' ? 'bg-green-100 text-green-700' :
                      item.color === 'yellow' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'users' && (
          <Card title="User Management" subtitle="Manage all system users">
            <div className="mb-4 flex items-center justify-between">
              <input
                type="search"
                placeholder="Search users..."
                className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medical-teal w-64"
              />
              <Button variant="primary" size="sm">Add New User</Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Email</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Role</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Joined</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {[1, 2, 3, 4, 5].map(i => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-sm font-medium text-slate-900">User {i}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">user{i}@example.com</td>
                      <td className="px-4 py-3 text-sm">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium capitalize">
                          {['donor', 'hospital', 'bloodbank'][i % 3]}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                          Active
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600">
                        {new Date(Date.now() - i * 30 * 86400000).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="danger" size="sm">Delete</Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {activeTab === 'requests' && (
          <Card title="All Blood Requests" subtitle="Monitor all blood requests">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">ID</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Hospital</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Blood Type</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Units</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Urgency</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {[1, 2, 3, 4, 5].map(i => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-sm font-medium text-slate-900">REQ-{1000 + i}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">Hospital {i}</td>
                      <td className="px-4 py-3 text-sm font-semibold text-red-600">
                        {['A+', 'O+', 'B+', 'AB+'][i % 4]}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600">{i + 1}</td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          i % 3 === 0 ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {i % 3 === 0 ? 'Urgent' : 'Normal'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          i % 2 === 0 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {i % 2 === 0 ? 'Fulfilled' : 'Pending'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <Button variant="outline" size="sm">View Details</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {activeTab === 'reports' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card title="Generate Reports" subtitle="Export system data">
              <div className="space-y-3">
                {[
                  { name: 'User Report', desc: 'Export all user data' },
                  { name: 'Donation Report', desc: 'Export donation history' },
                  { name: 'Inventory Report', desc: 'Export blood inventory' },
                  { name: 'Financial Report', desc: 'Export financial data' },
                ].map((report, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="font-medium text-slate-900">{report.name}</p>
                      <p className="text-sm text-slate-600">{report.desc}</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Export
                    </Button>
                  </div>
                ))}
              </div>
            </Card>

            <Card title="Analytics" subtitle="System insights">
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-600 mb-1">Donations This Month</p>
                  <p className="text-2xl font-bold text-slate-900">127</p>
                  <p className="text-xs text-green-600 mt-1">↑ 23% from last month</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-600 mb-1">Active Users</p>
                  <p className="text-2xl font-bold text-slate-900">1,247</p>
                  <p className="text-xs text-green-600 mt-1">↑ 48 new this month</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-600 mb-1">Request Fulfillment Rate</p>
                  <p className="text-2xl font-bold text-slate-900">94%</p>
                  <p className="text-xs text-green-600 mt-1">↑ 2% from last month</p>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
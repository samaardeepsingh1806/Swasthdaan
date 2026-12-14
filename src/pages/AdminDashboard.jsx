import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [adminData] = useState({
    name: 'Dr. Admin Kumar',
    email: 'admin@swasthdaan.org',
    role: 'System Administrator',
    lastLogin: '2024-08-03 20:30'
  });
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: '📊' },
    { id: 'donors', name: 'Donors', icon: '❤️' },
    { id: 'requests', name: 'Organ Requests', icon: '🏥' },
    { id: 'hospitals', name: 'Hospitals', icon: '🏢' },
    { id: 'reports', name: 'Reports', icon: '📈' },
    { id: 'settings', name: 'System Settings', icon: '⚙️' }
  ];

  const systemStats = [
    { label: 'Total Donors', value: '1,247', icon: '❤️', color: 'bg-red-500', change: '+12%' },
    { label: 'Active Requests', value: '89', icon: '🏥', color: 'bg-blue-500', change: '+5%' },
    { label: 'Successful Matches', value: '156', icon: '✅', color: 'bg-green-500', change: '+8%' },
    { label: 'Partner Hospitals', value: '45', icon: '🏢', color: 'bg-purple-500', change: '+2%' }
  ];

  const recentDonors = [
    { name: 'John Doe', email: 'john@email.com', organs: 'Heart, Liver', status: 'Active', date: '2024-08-01' },
    { name: 'Jane Smith', email: 'jane@email.com', organs: 'Kidneys', status: 'Pending', date: '2024-08-02' },
    { name: 'Mike Johnson', email: 'mike@email.com', organs: 'Lungs, Heart', status: 'Active', date: '2024-08-03' }
  ];

  const organRequests = [
    { patient: 'Patient A', organ: 'Heart', urgency: 'Critical', hospital: 'AIIMS Delhi', date: '2024-08-01' },
    { patient: 'Patient B', organ: 'Kidney', urgency: 'High', hospital: 'Apollo Mumbai', date: '2024-08-02' },
    { patient: 'Patient C', organ: 'Liver', urgency: 'Medium', hospital: 'Fortis Bangalore', date: '2024-08-03' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-3xl">👨‍💼</div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
                <p className="text-gray-600">System Administration Panel</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                Last login: {adminData.lastLogin}
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
                  {adminData.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="font-semibold text-gray-800">{adminData.name}</h3>
                <p className="text-sm text-gray-600">{adminData.role}</p>
              </div>
              
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                      activeTab === tab.id
                        ? 'bg-blue-500 text-white shadow-lg'
                        : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                    }`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    <span className="font-medium">{tab.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* System Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {systemStats.map((stat, index) => (
                    <div key={index} className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow duration-300">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center text-white text-xl`}>
                          {stat.icon}
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                          <div className="text-sm text-gray-600">{stat.label}</div>
                          <div className="text-xs text-green-600 font-medium">{stat.change}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Organ Requests</h3>
                    <div className="space-y-4">
                      {organRequests.map((request, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                          <div>
                            <div className="font-medium text-gray-800">{request.patient}</div>
                            <div className="text-sm text-gray-600">{request.organ} • {request.hospital}</div>
                          </div>
                          <div className="text-right">
                            <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                              request.urgency === 'Critical' ? 'bg-red-100 text-red-700' :
                              request.urgency === 'High' ? 'bg-orange-100 text-orange-700' :
                              'bg-yellow-100 text-yellow-700'
                            }`}>
                              {request.urgency}
                            </div>
                            <div className="text-xs text-gray-500 mt-1">{request.date}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-xl p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-6">System Alerts</h3>
                    <div className="space-y-4">
                      <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                        <div className="flex items-center space-x-2">
                          <span className="text-red-500">🚨</span>
                          <div className="font-medium text-red-800">Critical Match Found</div>
                        </div>
                        <p className="text-sm text-red-600 mt-1">Heart donor match for Patient A</p>
                      </div>
                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                        <div className="flex items-center space-x-2">
                          <span className="text-yellow-500">⚠️</span>
                          <div className="font-medium text-yellow-800">System Maintenance</div>
                        </div>
                        <p className="text-sm text-yellow-600 mt-1">Scheduled for tonight 2:00 AM</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'donors' && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-800">Donor Management</h3>
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-300">
                    Add New Donor
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Organs</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentDonors.map((donor, index) => (
                        <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-4 font-medium text-gray-800">{donor.name}</td>
                          <td className="py-4 px-4 text-gray-600">{donor.email}</td>
                          <td className="py-4 px-4 text-gray-600">{donor.organs}</td>
                          <td className="py-4 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              donor.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                            }`}>
                              {donor.status}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-gray-600">{donor.date}</td>
                          <td className="py-4 px-4">
                            <div className="flex space-x-2">
                              <button className="text-blue-600 hover:text-blue-800">Edit</button>
                              <button className="text-red-600 hover:text-red-800">Delete</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'requests' && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-800">Organ Requests</h3>
                  <div className="flex space-x-2">
                    <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                      <option>All Urgency</option>
                      <option>Critical</option>
                      <option>High</option>
                      <option>Medium</option>
                    </select>
                    <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                      <option>All Organs</option>
                      <option>Heart</option>
                      <option>Kidney</option>
                      <option>Liver</option>
                    </select>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Patient</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Organ</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Urgency</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Hospital</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {organRequests.map((request, index) => (
                        <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-4 font-medium text-gray-800">{request.patient}</td>
                          <td className="py-4 px-4 text-gray-600">{request.organ}</td>
                          <td className="py-4 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              request.urgency === 'Critical' ? 'bg-red-100 text-red-700' :
                              request.urgency === 'High' ? 'bg-orange-100 text-orange-700' :
                              'bg-yellow-100 text-yellow-700'
                            }`}>
                              {request.urgency}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-gray-600">{request.hospital}</td>
                          <td className="py-4 px-4 text-gray-600">{request.date}</td>
                          <td className="py-4 px-4">
                            <div className="flex space-x-2">
                              <button className="text-green-600 hover:text-green-800">Match</button>
                              <button className="text-blue-600 hover:text-blue-800">View</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'hospitals' && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Partner Hospitals</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { name: 'AIIMS Delhi', location: 'New Delhi', requests: 15, status: 'Active' },
                    { name: 'Apollo Mumbai', location: 'Mumbai', requests: 12, status: 'Active' },
                    { name: 'Fortis Bangalore', location: 'Bangalore', requests: 8, status: 'Active' },
                    { name: 'Max Healthcare', location: 'Gurgaon', requests: 6, status: 'Pending' }
                  ].map((hospital, index) => (
                    <div key={index} className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow duration-300">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-gray-800">{hospital.name}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          hospital.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {hospital.status}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-2">{hospital.location}</p>
                      <p className="text-sm text-gray-500">{hospital.requests} active requests</p>
                      <div className="mt-4 flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 text-sm">View Details</button>
                        <button className="text-gray-600 hover:text-gray-800 text-sm">Edit</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reports' && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">System Reports</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-6 border border-gray-200 rounded-xl">
                    <h4 className="font-semibold text-gray-800 mb-4">Monthly Statistics</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">New Donors</span>
                        <span className="font-medium">47</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Successful Matches</span>
                        <span className="font-medium">23</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Active Requests</span>
                        <span className="font-medium">89</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 border border-gray-200 rounded-xl">
                    <h4 className="font-semibold text-gray-800 mb-4">Export Reports</h4>
                    <div className="space-y-3">
                      <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300">
                        Download Donor Report
                      </button>
                      <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-300">
                        Download Match Report
                      </button>
                      <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-300">
                        Download Hospital Report
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">System Settings</h3>
                <div className="space-y-8">
                  <div className="p-6 border border-gray-200 rounded-xl">
                    <h4 className="font-semibold text-gray-800 mb-4">System Configuration</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Auto-matching enabled</span>
                        <input type="checkbox" checked className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">Email notifications</span>
                        <input type="checkbox" checked className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-700">SMS alerts</span>
                        <input type="checkbox" className="w-4 h-4 text-blue-600" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6 border border-red-200 rounded-xl bg-red-50">
                    <h4 className="font-semibold text-red-800 mb-4">Danger Zone</h4>
                    <div className="space-y-3">
                      <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-300">
                        Reset System Data
                      </button>
                      <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-300">
                        Export All Data
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
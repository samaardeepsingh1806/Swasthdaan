import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function HospitalDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [hospitalData] = useState({
    name: 'Dr. Sarah Wilson',
    email: 'sarah.wilson@apollohospital.com',
    hospital: 'Apollo Hospital Mumbai',
    role: 'Transplant Coordinator',
    lastLogin: '2024-08-03 19:45'
  });
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: '📊' },
    { id: 'requests', name: 'My Requests', icon: '🏥' },
    { id: 'matches', name: 'Matches', icon: '✅' },
    { id: 'patients', name: 'Patients', icon: '👥' },
    { id: 'profile', name: 'Profile', icon: '👤' }
  ];

  const hospitalStats = [
    { label: 'Active Requests', value: '12', icon: '🏥', color: 'bg-blue-500', change: '+3' },
    { label: 'Pending Matches', value: '5', icon: '⏳', color: 'bg-orange-500', change: '+1' },
    { label: 'Successful Transplants', value: '28', icon: '✅', color: 'bg-green-500', change: '+2' },
    { label: 'Patients Waiting', value: '15', icon: '👥', color: 'bg-purple-500', change: '0' }
  ];

  const activeRequests = [
    { id: 'REQ001', patient: 'Patient A', organ: 'Heart', urgency: 'Critical', bloodType: 'O+', waitTime: '45 days', status: 'Searching' },
    { id: 'REQ002', patient: 'Patient B', organ: 'Kidney', urgency: 'High', bloodType: 'A+', waitTime: '120 days', status: 'Match Found' },
    { id: 'REQ003', patient: 'Patient C', organ: 'Liver', urgency: 'Medium', bloodType: 'B-', waitTime: '30 days', status: 'Searching' }
  ];

  const recentMatches = [
    { patient: 'Patient X', organ: 'Kidney', donor: 'Donor D001', compatibility: '98%', status: 'Approved', date: '2024-08-01' },
    { patient: 'Patient Y', organ: 'Heart', donor: 'Donor D002', compatibility: '95%', status: 'Pending', date: '2024-08-02' },
    { patient: 'Patient Z', organ: 'Liver', donor: 'Donor D003', compatibility: '92%', status: 'Reviewing', date: '2024-08-03' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-green-100">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-3xl">🏥</div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Hospital Dashboard</h1>
                <p className="text-gray-600">{hospitalData.hospital}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                {hospitalData.name} • {hospitalData.role}
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-300"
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
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
                  {hospitalData.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="font-semibold text-gray-800">{hospitalData.name}</h3>
                <p className="text-sm text-gray-600">{hospitalData.role}</p>
              </div>
              
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                      activeTab === tab.id
                        ? 'bg-green-500 text-white shadow-lg'
                        : 'text-gray-600 hover:bg-green-50 hover:text-green-600'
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
                {/* Hospital Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {hospitalStats.map((stat, index) => (
                    <div key={index} className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow duration-300">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center text-white text-xl`}>
                          {stat.icon}
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                          <div className="text-sm text-gray-600">{stat.label}</div>
                          <div className="text-xs text-green-600 font-medium">+{stat.change} this week</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">Quick Actions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button className="p-4 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 transition-colors duration-300 text-left">
                      <div className="text-2xl mb-2">🆕</div>
                      <div className="font-semibold text-blue-800">New Organ Request</div>
                      <div className="text-sm text-blue-600">Submit a new organ request for patient</div>
                    </button>
                    <button className="p-4 bg-green-50 border border-green-200 rounded-xl hover:bg-green-100 transition-colors duration-300 text-left">
                      <div className="text-2xl mb-2">🔍</div>
                      <div className="font-semibold text-green-800">Search Donors</div>
                      <div className="text-sm text-green-600">Find compatible donors for patients</div>
                    </button>
                    <button className="p-4 bg-purple-50 border border-purple-200 rounded-xl hover:bg-purple-100 transition-colors duration-300 text-left">
                      <div className="text-2xl mb-2">📋</div>
                      <div className="font-semibold text-purple-800">Patient Records</div>
                      <div className="text-sm text-purple-600">Manage patient information</div>
                    </button>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Activity</h3>
                  <div className="space-y-4">
                    {[
                      { action: 'New organ request submitted', patient: 'Patient A', time: '2 hours ago', icon: '🆕', color: 'text-blue-600' },
                      { action: 'Match found for kidney request', patient: 'Patient B', time: '5 hours ago', icon: '✅', color: 'text-green-600' },
                      { action: 'Patient consultation completed', patient: 'Patient C', time: '1 day ago', icon: '👨‍⚕️', color: 'text-purple-600' }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                        <div className="text-2xl">{activity.icon}</div>
                        <div className="flex-1">
                          <div className="font-medium text-gray-800">{activity.action}</div>
                          <div className="text-sm text-gray-600">{activity.patient} • {activity.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'requests' && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-800">Active Organ Requests</h3>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300">
                    New Request
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Request ID</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Patient</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Organ</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Blood Type</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Urgency</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Wait Time</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeRequests.map((request, index) => (
                        <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-4 font-medium text-gray-800">{request.id}</td>
                          <td className="py-4 px-4 text-gray-600">{request.patient}</td>
                          <td className="py-4 px-4 text-gray-600">{request.organ}</td>
                          <td className="py-4 px-4 text-gray-600">{request.bloodType}</td>
                          <td className="py-4 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              request.urgency === 'Critical' ? 'bg-red-100 text-red-700' :
                              request.urgency === 'High' ? 'bg-orange-100 text-orange-700' :
                              'bg-yellow-100 text-yellow-700'
                            }`}>
                              {request.urgency}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-gray-600">{request.waitTime}</td>
                          <td className="py-4 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              request.status === 'Match Found' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                            }`}>
                              {request.status}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex space-x-2">
                              <button className="text-blue-600 hover:text-blue-800">View</button>
                              <button className="text-green-600 hover:text-green-800">Edit</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'matches' && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Recent Matches</h3>
                <div className="space-y-6">
                  {recentMatches.map((match, index) => (
                    <div key={index} className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow duration-300">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="text-3xl">🫀</div>
                          <div>
                            <h4 className="font-semibold text-gray-800">{match.patient} - {match.organ}</h4>
                            <p className="text-sm text-gray-600">Matched with {match.donor}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-600">{match.compatibility}</div>
                          <div className="text-sm text-gray-600">Compatibility</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            match.status === 'Approved' ? 'bg-green-100 text-green-700' :
                            match.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {match.status}
                          </span>
                          <span className="text-sm text-gray-500">{match.date}</span>
                        </div>
                        <div className="flex space-x-2">
                          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300">
                            View Details
                          </button>
                          {match.status === 'Pending' && (
                            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-300">
                              Approve
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'patients' && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-800">Patient Management</h3>
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-300">
                    Add Patient
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { name: 'Patient A', age: 45, condition: 'Heart Failure', urgency: 'Critical', bloodType: 'O+' },
                    { name: 'Patient B', age: 38, condition: 'Kidney Disease', urgency: 'High', bloodType: 'A+' },
                    { name: 'Patient C', age: 52, condition: 'Liver Disease', urgency: 'Medium', bloodType: 'B-' },
                    { name: 'Patient D', age: 29, condition: 'Lung Disease', urgency: 'High', bloodType: 'AB+' }
                  ].map((patient, index) => (
                    <div key={index} className="p-6 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow duration-300">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-gray-800">{patient.name}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          patient.urgency === 'Critical' ? 'bg-red-100 text-red-700' :
                          patient.urgency === 'High' ? 'bg-orange-100 text-orange-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {patient.urgency}
                        </span>
                      </div>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div>Age: {patient.age}</div>
                        <div>Condition: {patient.condition}</div>
                        <div>Blood Type: {patient.bloodType}</div>
                      </div>
                      <div className="mt-4 flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 text-sm">View Records</button>
                        <button className="text-green-600 hover:text-green-800 text-sm">Update</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Profile Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      value={hospitalData.name}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      value={hospitalData.email}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Hospital</label>
                    <input
                      type="text"
                      value={hospitalData.hospital}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
                    <input
                      type="text"
                      value={hospitalData.role}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      readOnly
                    />
                  </div>
                </div>
                <div className="mt-8">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">Hospital Information</h4>
                  <div className="p-6 bg-green-50 rounded-xl border border-green-200">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="font-medium text-green-800">Department</div>
                        <div className="text-green-600">Organ Transplantation</div>
                      </div>
                      <div>
                        <div className="font-medium text-green-800">License</div>
                        <div className="text-green-600">TXP-2024-001</div>
                      </div>
                      <div>
                        <div className="font-medium text-green-800">Accreditation</div>
                        <div className="text-green-600">NABH Certified</div>
                      </div>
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

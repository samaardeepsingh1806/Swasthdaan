import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function DonorDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [donorData] = useState({
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+91 98765 43210',
    bloodType: 'O+',
    registrationDate: '2024-01-15',
    status: 'Active',
    organsRegistered: ['Heart', 'Kidneys', 'Liver'],
    lastCheckup: '2024-07-15'
  });
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear user session
    navigate('/login');
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: '📊' },
    { id: 'profile', name: 'Profile', icon: '👤' },
    { id: 'medical', name: 'Medical Records', icon: '🏥' },
    { id: 'donations', name: 'Donation History', icon: '❤️' },
    { id: 'settings', name: 'Settings', icon: '⚙️' }
  ];

  const stats = [
    { label: 'Lives Potentially Saved', value: '8', icon: '💝', color: 'bg-red-500' },
    { label: 'Organs Registered', value: donorData.organsRegistered.length, icon: '🫀', color: 'bg-orange-500' },
    { label: 'Years as Donor', value: '1', icon: '⏰', color: 'bg-green-500' },
    { label: 'Health Score', value: '95%', icon: '💪', color: 'bg-blue-500' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-amber-50">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-red-100">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-3xl">🫀</div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Donor Dashboard</h1>
                <p className="text-gray-600">Welcome back, {donorData.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-green-100 px-3 py-1 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-700 text-sm font-medium">{donorData.status}</span>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-300"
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
                <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
                  {donorData.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="font-semibold text-gray-800">{donorData.name}</h3>
                <p className="text-sm text-gray-600">{donorData.bloodType} Blood Type</p>
              </div>
              
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                      activeTab === tab.id
                        ? 'bg-red-500 text-white shadow-lg'
                        : 'text-gray-600 hover:bg-red-50 hover:text-red-600'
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
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat, index) => (
                    <div key={index} className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow duration-300">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center text-white text-xl`}>
                          {stat.icon}
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                          <div className="text-sm text-gray-600">{stat.label}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Activity</h3>
                  <div className="space-y-4">
                    {[
                      { action: 'Health checkup completed', date: '2024-07-15', icon: '🏥', color: 'text-green-600' },
                      { action: 'Profile updated', date: '2024-07-10', icon: '👤', color: 'text-blue-600' },
                      { action: 'Donation preferences updated', date: '2024-07-05', icon: '❤️', color: 'text-red-600' }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                        <div className="text-2xl">{activity.icon}</div>
                        <div className="flex-1">
                          <div className="font-medium text-gray-800">{activity.action}</div>
                          <div className="text-sm text-gray-600">{activity.date}</div>
                        </div>
                      </div>
                    ))}
                  </div>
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
                      value={donorData.name}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      value={donorData.email}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      value={donorData.phone}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Blood Type</label>
                    <input
                      type="text"
                      value={donorData.bloodType}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      readOnly
                    />
                  </div>
                </div>
                <div className="mt-8">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">Registered Organs</h4>
                  <div className="flex flex-wrap gap-3">
                    {donorData.organsRegistered.map((organ, index) => (
                      <span key={index} className="px-4 py-2 bg-red-100 text-red-700 rounded-full font-medium">
                        {organ}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'medical' && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Medical Records</h3>
                <div className="space-y-6">
                  <div className="p-6 bg-green-50 rounded-xl border border-green-200">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="text-2xl">✅</div>
                      <div>
                        <h4 className="font-semibold text-green-800">Latest Health Checkup</h4>
                        <p className="text-green-600">{donorData.lastCheckup}</p>
                      </div>
                    </div>
                    <p className="text-green-700">All medical parameters are within normal range. You are eligible for organ donation.</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <h5 className="font-semibold text-gray-800 mb-2">Blood Pressure</h5>
                      <p className="text-2xl font-bold text-green-600">120/80</p>
                      <p className="text-sm text-gray-600">Normal</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <h5 className="font-semibold text-gray-800 mb-2">Heart Rate</h5>
                      <p className="text-2xl font-bold text-green-600">72 BPM</p>
                      <p className="text-sm text-gray-600">Normal</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'donations' && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Donation History</h3>
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">❤️</div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">Ready to Save Lives</h4>
                  <p className="text-gray-600 mb-6">You are registered and ready to make a difference when the time comes.</p>
                  <div className="inline-flex items-center space-x-2 bg-green-100 px-4 py-2 rounded-full">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-green-700 font-medium">Active Donor Status</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Settings</h3>
                <div className="space-y-6">
                  <div className="p-6 border border-gray-200 rounded-xl">
                    <h4 className="font-semibold text-gray-800 mb-4">Notification Preferences</h4>
                    <div className="space-y-3">
                      {[
                        { label: 'Email notifications', checked: true },
                        { label: 'SMS notifications', checked: false },
                        { label: 'Emergency alerts', checked: true }
                      ].map((setting, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            checked={setting.checked}
                            className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                          />
                          <label className="text-gray-700">{setting.label}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="p-6 border border-red-200 rounded-xl bg-red-50">
                    <h4 className="font-semibold text-red-800 mb-2">Danger Zone</h4>
                    <p className="text-red-600 mb-4">Permanently delete your donor registration.</p>
                    <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-300">
                      Delete Account
                    </button>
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
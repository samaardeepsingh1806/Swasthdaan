import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  

  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [userType, setUserType] = useState('donor'); // 'donor', 'admin', 'hospital'
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Navigate based on user type
      if (userType === 'admin') {
        navigate('/admin');
      } else if (userType === 'hospital') {
        navigate('/hospital-dashboard');
      } else {
        navigate('/dashboard'); // donor/patient dashboard
      }
    }, 2000);
  };

  const userTypes = [
    { id: 'donor', name: 'Donor/Patient', icon: '❤️', description: 'Access your donation status' },
    { id: 'hospital', name: 'Hospital Staff', icon: '🏥', description: 'Manage organ requests' },
    { id: 'admin', name: 'Administrator', icon: '👨‍💼', description: 'System administration' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-amber-50 flex items-center justify-center py-12 px-4">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 bg-red-200/20 rounded-full animate-float"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-orange-200/20 rounded-full animate-bounce"></div>
        <div className="absolute top-1/2 left-10 w-16 h-16 bg-red-300/15 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/3 left-1/3 w-20 h-20 bg-orange-300/15 rounded-full animate-float"></div>
      </div>

      <div className="max-w-md w-full relative">
        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 backdrop-blur-sm border border-white/20">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="text-5xl mb-4 animate-pulse">🫀</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h1>
            <p className="text-gray-600">Sign in to your Swasthdaan account</p>
          </div>

          {/* User Type Selection */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Login as:</label>
            <div className="grid grid-cols-1 gap-3">
              {userTypes.map((type) => (
                <div
                  key={type.id}
                  onClick={() => setUserType(type.id)}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                    userType === type.id
                      ? 'border-red-500 bg-red-50 shadow-md'
                      : 'border-gray-200 hover:border-red-300 hover:bg-red-50/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="text-xl">{type.icon}</div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-800 text-sm">{type.name}</div>
                      <div className="text-xs text-gray-600">{type.description}</div>
                    </div>
                    {userType === type.id && (
                      <div className="text-red-500">✓</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                  placeholder="Enter your email"
                  required
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  📧
                </div>
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 pl-12 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                  placeholder="Enter your password"
                  required
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  🔒
                </div>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-300"
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                />
                <label className="text-sm text-gray-700">Remember me</label>
              </div>
              <a href="#" className="text-sm text-red-600 hover:text-red-700 hover:underline transition-colors duration-300">
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 font-semibold rounded-xl transition-all duration-300 ${
                isLoading
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 transform hover:scale-105 shadow-xl hover:shadow-2xl'
              }`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                  <span>Signing in...</span>
                </div>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-gray-300"></div>
            <div className="px-4 text-sm text-gray-500">or</div>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          {/* Social Login */}
          <div className="space-y-3">
            <button className="w-full py-3 px-4 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors duration-300 flex items-center justify-center space-x-2">
              <span className="text-xl">🔍</span>
              <span className="font-medium text-gray-700">Continue with Google</span>
            </button>
          </div>

          {/* Sign Up Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <Link to="/donor-registration" className="text-red-600 hover:text-red-700 font-semibold hover:underline transition-colors duration-300">
                Sign up as Donor
              </Link>
            </p>
          </div>

          {/* Emergency Contact */}
          <div className="mt-6 p-4 bg-red-50 rounded-xl border border-red-200">
            <div className="flex items-center space-x-2 text-red-700">
              <span className="text-lg">🚨</span>
              <div className="text-sm">
                <div className="font-semibold">Emergency Access</div>
                <div>Call 1-800-LIFEGIFT for urgent matters</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-6 text-sm text-gray-500">
          By signing in, you agree to our{' '}
          <a href="#" className="text-red-600 hover:underline">Terms of Service</a>
          {' '}and{' '}
          <a href="#" className="text-red-600 hover:underline">Privacy Policy</a>
        </div>
      </div>
    </div>
  );
}
import { useState } from 'react';

export default function RegisterDonor() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    bloodType: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    emergencyContact: '',
    emergencyPhone: '',
    medicalHistory: '',
    organs: [],
    agreeTerms: false,
    agreePrivacy: false
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const organOptions = [
    { id: 'heart', name: 'Heart', icon: '🫀' },
    { id: 'kidneys', name: 'Kidneys', icon: '🫘' },
    { id: 'liver', name: 'Liver', icon: '🫁' },
    { id: 'lungs', name: 'Lungs', icon: '🫁' },
    { id: 'pancreas', name: 'Pancreas', icon: '🫄' },
    { id: 'corneas', name: 'Corneas', icon: '👁️' },
    { id: 'skin', name: 'Skin', icon: '🤲' },
    { id: 'bones', name: 'Bones', icon: '🦴' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleOrganChange = (organId) => {
    setFormData(prev => ({
      ...prev,
      organs: prev.organs.includes(organId)
        ? prev.organs.filter(id => id !== organId)
        : [...prev.organs, organId]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Registration successful! Thank you for becoming a donor.');
      // Reset form or redirect
    }, 2000);
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-amber-50">
      {/* Hero Section */}
      <div className="relative py-16 bg-gradient-to-r from-red-600 to-red-700 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <div className="text-5xl mb-6 animate-pulse">🫀</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Become a <span className="text-orange-300">Life Saver</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Join thousands of heroes who have chosen to give the gift of life
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Progress Steps */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl p-8 shadow-xl sticky top-8">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Registration Steps</h3>
              
              <div className="space-y-4">
                {[
                  { step: 1, title: 'Personal Information', icon: '👤' },
                  { step: 2, title: 'Medical Details', icon: '🏥' },
                  { step: 3, title: 'Organ Selection', icon: '❤️' }
                ].map((item) => (
                  <div key={item.step} className={`flex items-center space-x-4 p-4 rounded-2xl transition-all duration-300 ${
                    currentStep === item.step 
                      ? 'bg-red-100 border-2 border-red-300' 
                      : currentStep > item.step 
                      ? 'bg-green-100 border-2 border-green-300'
                      : 'bg-gray-50 border-2 border-gray-200'
                  }`}>
                    <div className={`text-2xl ${
                      currentStep === item.step 
                        ? 'animate-bounce' 
                        : currentStep > item.step 
                        ? ''
                        : 'opacity-50'
                    }`}>
                      {currentStep > item.step ? '✅' : item.icon}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">Step {item.step}</div>
                      <div className="text-sm text-gray-600">{item.title}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Why Donate Section */}
              <div className="mt-8 p-6 bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl">
                <h4 className="font-bold text-gray-800 mb-4">Why Donate?</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <span className="text-red-500">•</span>
                    <span>Save up to 8 lives with one donation</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-red-500">•</span>
                    <span>Give hope to families in need</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="text-red-500">•</span>
                    <span>Leave a lasting legacy of compassion</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Registration Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <form onSubmit={handleSubmit}>
                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center mb-8">
                      <h2 className="text-2xl font-bold text-gray-800 mb-2">Personal Information</h2>
                      <p className="text-gray-600">Tell us about yourself</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">First Name *</label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name *</label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Birth *</label>
                        <input
                          type="date"
                          name="dateOfBirth"
                          value={formData.dateOfBirth}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Blood Type</label>
                        <select
                          name="bloodType"
                          value={formData.bloodType}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                        >
                          <option value="">Select Blood Type</option>
                          <option value="A+">A+</option>
                          <option value="A-">A-</option>
                          <option value="B+">B+</option>
                          <option value="B-">B-</option>
                          <option value="AB+">AB+</option>
                          <option value="AB-">AB-</option>
                          <option value="O+">O+</option>
                          <option value="O-">O-</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Address *</label>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                        required
                      ></textarea>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">City *</label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">State *</label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">PIN Code *</label>
                        <input
                          type="text"
                          name="pincode"
                          value={formData.pincode}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Medical Details */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center mb-8">
                      <h2 className="text-2xl font-bold text-gray-800 mb-2">Medical Details</h2>
                      <p className="text-gray-600">Help us understand your medical history</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Emergency Contact Name *</label>
                        <input
                          type="text"
                          name="emergencyContact"
                          value={formData.emergencyContact}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Emergency Contact Phone *</label>
                        <input
                          type="tel"
                          name="emergencyPhone"
                          value={formData.emergencyPhone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Medical History</label>
                      <textarea
                        name="medicalHistory"
                        value={formData.medicalHistory}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="Please mention any chronic conditions, surgeries, or medications you're currently taking..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300"
                      ></textarea>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                      <div className="flex items-start space-x-3">
                        <div className="text-2xl">ℹ️</div>
                        <div>
                          <h4 className="font-semibold text-blue-800 mb-2">Medical Information</h4>
                          <p className="text-sm text-blue-700">
                            This information helps our medical team determine organ compatibility and ensure the safety of both donors and recipients. All information is kept strictly confidential.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Organ Selection */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div className="text-center mb-8">
                      <h2 className="text-2xl font-bold text-gray-800 mb-2">Organ Selection</h2>
                      <p className="text-gray-600">Choose which organs you'd like to donate</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {organOptions.map((organ) => (
                        <div
                          key={organ.id}
                          onClick={() => handleOrganChange(organ.id)}
                          className={`p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 text-center ${
                            formData.organs.includes(organ.id)
                              ? 'border-red-500 bg-red-50 shadow-lg transform scale-105'
                              : 'border-gray-200 bg-white hover:border-red-300 hover:bg-red-50'
                          }`}
                        >
                          <div className="text-3xl mb-2">{organ.icon}</div>
                          <div className="font-semibold text-gray-800">{organ.name}</div>
                          {formData.organs.includes(organ.id) && (
                            <div className="text-red-500 mt-2">✓ Selected</div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                      <div className="flex items-start space-x-3">
                        <div className="text-2xl">💚</div>
                        <div>
                          <h4 className="font-semibold text-green-800 mb-2">Your Impact</h4>
                          <p className="text-sm text-green-700">
                            By donating {formData.organs.length} organ{formData.organs.length !== 1 ? 's' : ''}, you could potentially save up to {formData.organs.length * 2} lives and improve the quality of life for many more people.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          name="agreeTerms"
                          checked={formData.agreeTerms}
                          onChange={handleInputChange}
                          className="mt-1 w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                          required
                        />
                        <label className="text-sm text-gray-700">
                          I agree to the <a href="#" className="text-red-600 hover:underline">Terms and Conditions</a> of organ donation
                        </label>
                      </div>
                      <div className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          name="agreePrivacy"
                          checked={formData.agreePrivacy}
                          onChange={handleInputChange}
                          className="mt-1 w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                          required
                        />
                        <label className="text-sm text-gray-700">
                          I have read and agree to the <a href="#" className="text-red-600 hover:underline">Privacy Policy</a>
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={prevStep}
                    className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                      currentStep === 1
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                    disabled={currentStep === 1}
                  >
                    Previous
                  </button>
                  
                  {currentStep < 3 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-full hover:from-red-700 hover:to-red-800 transform hover:scale-105 transition-all duration-300"
                    >
                      Next Step
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting || !formData.agreeTerms || !formData.agreePrivacy}
                      className={`px-8 py-3 font-semibold rounded-full transition-all duration-300 ${
                        isSubmitting || !formData.agreeTerms || !formData.agreePrivacy
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 transform hover:scale-105'
                      }`}
                    >
                      {isSubmitting ? 'Registering...' : 'Complete Registration'}
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
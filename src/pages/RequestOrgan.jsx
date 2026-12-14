import { useState } from 'react';

export default function RequestOrgan() {
  const [formData, setFormData] = useState({
    patientFirstName: '',
    patientLastName: '',
    patientEmail: '',
    patientPhone: '',
    patientDateOfBirth: '',
    patientBloodType: '',
    organNeeded: '',
    urgencyLevel: '',
    medicalCondition: '',
    currentHospital: '',
    attendingDoctor: '',
    guardianName: '',
    guardianPhone: '',
    agreeTerms: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const organOptions = [
    { id: 'heart', name: 'Heart', icon: '🫀' },
    { id: 'kidney', name: 'Kidney', icon: '🫘' },
    { id: 'liver', name: 'Liver', icon: '🫁' },
    { id: 'lung', name: 'Lung', icon: '🫁' },
    { id: 'pancreas', name: 'Pancreas', icon: '🫄' },
    { id: 'cornea', name: 'Cornea', icon: '👁️' }
  ];

  const urgencyLevels = [
    { id: 'critical', name: 'Critical (1-7 days)', color: 'bg-red-50 border-red-200 text-red-600' },
    { id: 'urgent', name: 'Urgent (1-4 weeks)', color: 'bg-orange-50 border-orange-200 text-orange-600' },
    { id: 'routine', name: 'Routine (3+ months)', color: 'bg-green-50 border-green-200 text-green-600' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Request submitted successfully! Our medical team will contact you within 24 hours.');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="relative py-16 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <div className="text-5xl mb-6 animate-pulse">🚑</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Request an <span className="text-blue-300">Organ</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Get the medical help you need. Our team is here to support you.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl p-8 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Patient Information */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">Patient Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">First Name *</label>
                  <input
                    type="text"
                    name="patientFirstName"
                    value={formData.patientFirstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name *</label>
                  <input
                    type="text"
                    name="patientLastName"
                    value={formData.patientLastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    name="patientEmail"
                    value={formData.patientEmail}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
                  <input
                    type="tel"
                    name="patientPhone"
                    value={formData.patientPhone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Birth *</label>
                  <input
                    type="date"
                    name="patientDateOfBirth"
                    value={formData.patientDateOfBirth}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Blood Type *</label>
                  <select
                    name="patientBloodType"
                    value={formData.patientBloodType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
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
            </div>

            {/* Medical Information */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">Medical Information</h2>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-4">Organ Needed *</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {organOptions.map((organ) => (
                    <div
                      key={organ.id}
                      onClick={() => handleInputChange({ target: { name: 'organNeeded', value: organ.id } })}
                      className={`p-4 rounded-xl border-2 cursor-pointer text-center transition-all duration-300 ${
                        formData.organNeeded === organ.id
                          ? 'border-blue-500 bg-blue-50 shadow-lg'
                          : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                      }`}
                    >
                      <div className="text-3xl mb-2">{organ.icon}</div>
                      <div className="font-semibold text-gray-800">{organ.name}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-4">Urgency Level *</label>
                <div className="space-y-3">
                  {urgencyLevels.map((level) => (
                    <div
                      key={level.id}
                      onClick={() => handleInputChange({ target: { name: 'urgencyLevel', value: level.id } })}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                        formData.urgencyLevel === level.id
                          ? `${level.color} border-2 shadow-lg`
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <div className="font-semibold">{level.name}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Current Hospital *</label>
                  <input
                    type="text"
                    name="currentHospital"
                    value={formData.currentHospital}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Attending Doctor *</label>
                  <input
                    type="text"
                    name="attendingDoctor"
                    value={formData.attendingDoctor}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Medical Condition *</label>
                <textarea
                  name="medicalCondition"
                  value={formData.medicalCondition}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Describe the medical condition requiring organ transplant..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                ></textarea>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800 border-b pb-4">Emergency Contact</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Guardian Name *</label>
                  <input
                    type="text"
                    name="guardianName"
                    value={formData.guardianName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Guardian Phone *</label>
                  <input
                    type="tel"
                    name="guardianPhone"
                    value={formData.guardianPhone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Terms */}
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleInputChange}
                  className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  required
                />
                <label className="text-sm text-gray-700">
                  I agree to the <a href="#" className="text-blue-600 hover:underline">Terms and Conditions</a> and authorize Swasthdaan to process this organ request.
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
                type="submit"
                disabled={isSubmitting || !formData.agreeTerms}
                className={`w-full py-4 font-semibold rounded-xl transition-all duration-300 ${
                  isSubmitting || !formData.agreeTerms
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white hover:from-blue-700 hover:to-indigo-800 transform hover:scale-105 shadow-xl'
                }`}
              >
                {isSubmitting ? 'Submitting Request...' : 'Submit Organ Request'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
import { useState, useEffect } from 'react';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const heroSlides = [
    {
      title: "Give the Gift of Life",
      subtitle: "One donation can save up to 8 lives"
    },
    {
      title: "Be Someone's Hero",
      subtitle: "Join thousands who chose to make a difference"
    },
    {
      title: "Hope Lives Here",
      subtitle: "Your decision today can transform tomorrow"
    }
  ];

  return (
    <section className="w-full bg-white overflow-hidden">
      {/* Hero Section with Background Image */}
      <div className="relative w-full min-h-screen flex items-center justify-center">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1931&q=80')`
          }}
        ></div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/80 via-red-800/70 to-red-700/60"></div>
        
        {/* Floating Hearts Animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className={`absolute text-white/10 text-4xl animate-pulse`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.7}s`,
                animationDuration: '4s'
              }}
            >
              ❤️
            </div>
          ))}
        </div>

        {/* 3D Floating Medical Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-12 h-12 bg-white/5 rounded-full animate-float" style={{animationDelay: '0s'}}>
            <div className="w-full h-full flex items-center justify-center text-white/20 text-xl">🏥</div>
          </div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-white/5 rounded-full animate-float" style={{animationDelay: '1s'}}>
            <div className="w-full h-full flex items-center justify-center text-white/20 text-2xl">🫀</div>
          </div>
          <div className="absolute bottom-32 left-20 w-14 h-14 bg-white/5 rounded-full animate-float" style={{animationDelay: '2s'}}>
            <div className="w-full h-full flex items-center justify-center text-white/20 text-xl">💉</div>
          </div>
          <div className="absolute bottom-20 right-10 w-18 h-18 bg-white/5 rounded-full animate-float" style={{animationDelay: '0.5s'}}>
            <div className="w-full h-full flex items-center justify-center text-white/20 text-2xl">🩺</div>
          </div>
        </div>



        {/* Main Content */}
        <div className={`relative z-10 flex flex-col items-center justify-center w-full max-w-7xl px-4 py-20 text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="mb-12">
            {/* Animated Icon */}
            <div className="text-8xl mb-6 animate-heartbeat">🫀</div>
            
            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              {heroSlides[currentSlide].title}
            </h1>
            
            {/* Subtitle */}
            <p className="text-xl md:text-2xl lg:text-3xl text-white/95 mb-4 max-w-4xl mx-auto font-light">
              {heroSlides[currentSlide].subtitle}
            </p>
            
            {/* Additional Description */}
            <p className="text-lg md:text-xl text-white/80 mb-12 max-w-3xl mx-auto">
              Every 10 minutes, someone is added to the organ transplant waiting list. Your decision to donate can save up to 8 lives and enhance many more.
            </p>
          </div>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <button className="group relative px-10 py-5 bg-white text-red-600 font-bold text-xl rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 overflow-hidden btn-hover-lift">
              <span className="relative z-10 flex items-center gap-2">
                <span>💝</span>
                Become A Donor
              </span>
              <div className="absolute inset-0 bg-red-50 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
            </button>
            <button className="group relative px-10 py-5 border-3 border-white text-white font-bold text-xl rounded-full hover:bg-white hover:text-red-600 transform hover:scale-105 transition-all duration-300 btn-hover-lift">
              <span className="flex items-center gap-2">
                <span>🏥</span>
                Request Organ
              </span>
            </button>
          </div>

          {/* Slide Indicators */}
          <div className="flex space-x-3">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                className={`w-4 h-4 rounded-full transition-all duration-300 border-2 border-white ${
                  index === currentSlide ? 'bg-white' : 'bg-transparent hover:bg-white/50'
                }`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Organ Types Section */}
      <div className="py-20 bg-gradient-to-b from-white to-red-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">Organs That Save Lives</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Each organ donation can help multiple people. Learn about the different types of life-saving transplants.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { organ: "Heart", icon: "❤️", desc: "Pumps life through your body", color: "from-red-400 to-red-600" },
              { organ: "Kidneys", icon: "🫘", desc: "Filter toxins from blood", color: "from-red-500 to-red-700" },
              { organ: "Liver", icon: "🫁", desc: "Processes nutrients & toxins", color: "from-red-600 to-red-800" },
              { organ: "Lungs", icon: "🫁", desc: "Provide oxygen to the body", color: "from-red-700 to-red-900" }
            ].map((item, index) => (
              <div key={index} className={`group relative bg-gradient-to-br ${item.color} rounded-2xl p-8 text-white transform hover:scale-105 transition-all duration-300 hover:shadow-2xl`}>
                <div className="text-6xl mb-4 group-hover:animate-pulse">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-2">{item.organ}</h3>
                <p className="text-white/90">{item.desc}</p>
                <div className="absolute inset-0 bg-white/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How We Work - New Design */}
      <div className="py-20 bg-gradient-to-b from-white to-red-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Content */}
            <div>
              <div className="mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
                  How <span className="text-red-600">we work</span>
                </h2>
                <div className="w-16 h-1 bg-red-600 mb-6"></div>
              </div>
              
              <div className="space-y-8">
                {[
                  {
                    icon: "🎯",
                    title: "Accredit Causes",
                    desc: "We carefully verify and accredit organ donation causes to ensure transparency and trust in every donation process."
                  },
                  {
                    icon: "🤝",
                    title: "Focused Support",
                    desc: "Our dedicated team provides personalized support to donors and recipients throughout their entire journey."
                  },
                  {
                    icon: "📊",
                    title: "Data Driven",
                    desc: "We use advanced data analytics to optimize organ matching and improve success rates for transplant operations."
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 group">
                    <div className="flex-shrink-0 w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-red-600 transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Right Side - Image */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Medical professionals in modern hospital"
                  className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjUwMCIgdmlld0JveD0iMCAwIDgwMCA1MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI4MDAiIGhlaWdodD0iNTAwIiBmaWxsPSIjRkVGMkYyIi8+CjxyZWN0IHg9IjM1MCIgeT0iMjAwIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgcng9IjEwIiBmaWxsPSIjREM0NjQ2Ii8+Cjx0ZXh0IHg9IjQwMCIgeT0iMzUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjREM0NjQ2IiBmb250LXNpemU9IjE4IiBmb250LWZhbWlseT0iQXJpYWwiPkhvdyBXZSBXb3JrPC90ZXh0Pgo8L3N2Zz4=';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-900/20 to-transparent"></div>
                
                {/* Floating Elements */}
                <div className="absolute top-6 right-6 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-2xl animate-float">
                  ❤️
                </div>
                <div className="absolute bottom-6 left-6 w-12 h-12 bg-red-600/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-xl animate-pulse">
                  🏥
                </div>
              </div>
              
              {/* Background Decoration */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-red-100 rounded-full -z-10 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-red-200 rounded-full -z-10 animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Stories of Hope Section */}
      <div className="py-20 bg-gradient-to-b from-red-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">Stories of Hope & Transformation</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Real stories from our community - donors, recipients, and families who have experienced the miracle of organ donation.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Testimonial Cards */}
            {[
              {
                name: "Sarah Johnson",
                role: "Heart Recipient",
                image: "https://images.unsplash.com/photo-1494790108755-2616c9a0d5c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                quote: "Three years ago, I was told I had weeks to live. Today, I'm running marathons thanks to my donor's incredible gift.",
                icon: "❤️",
                detail: "Heart transplant recipient"
              },
              {
                name: "Michael Chen",
                role: "Donor Family",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                quote: "When we lost our son, we found comfort knowing his organs saved four lives. His legacy continues.",
                icon: "🌟",
                detail: "4 lives saved through donation"
              },
              {
                name: "Dr. Amanda Rodriguez",
                role: "Transplant Surgeon",
                image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                quote: "Every successful transplant reminds me why I chose this field. We're not just saving lives, we're restoring hope.",
                icon: "🏥",
                detail: "500+ successful transplants"
              }
            ].map((person, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 card-3d">
                <div className="flex flex-col items-center text-center mb-6">
                  <img 
                    src={person.image}
                    alt={person.name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-red-100 mb-4"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(person.name)}&background=dc2626&color=ffffff&size=80`;
                    }}
                  />
                  <h3 className="text-xl font-bold text-gray-800">{person.name}</h3>
                  <p className="text-red-600 font-medium">{person.role}</p>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6 italic">
                  "{person.quote}"
                </p>
                <div className="flex items-center justify-center text-red-500">
                  <span className="text-2xl mr-2">{person.icon}</span>
                  <span className="font-medium text-sm">{person.detail}</span>
                </div>
              </div>
            ))}
          </div>
          
          {/* Image Gallery */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {[
              {
                image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                title: "Expert Medical Team",
                subtitle: "World-class surgeons"
              },
              {
                image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                title: "Compassionate Care",
                subtitle: "Supporting families"
              },
              {
                image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                title: "Easy Registration",
                subtitle: "Simple process"
              },
              {
                image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                title: "Advanced Technology",
                subtitle: "State-of-the-art facilities"
              }
            ].map((item, index) => (
              <div key={index} className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
                <img 
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/400x300/dc2626/ffffff?text=${encodeURIComponent(item.title)}`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="font-semibold text-sm">{item.title}</p>
                    <p className="text-xs">{item.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-2 rounded-full text-sm font-semibold tracking-wide uppercase shadow-lg">
                Our Story
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">Swasthdaan</span>?
            </h2>
          </div>
          
          {/* 2x2 Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* First Section - Text Left, Image Right */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Saving Lives Together</h3>
                <p className="text-gray-600 leading-relaxed">
                  Every 10 minutes, someone is added to the organ transplant waiting list. At Swasthdaan, we connect generous donors with patients in need, creating miracles through the gift of life. Our advanced matching system ensures organs reach the right recipients at the right time.
                </p>
                <div className="pt-4">
                  <button className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
            
            <div className="relative overflow-hidden rounded-3xl shadow-xl group">
              <img 
                src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Advanced medical technology and organ preservation"
                className="w-full h-[350px] object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-red-900/30 to-transparent"></div>
              <div className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-xl animate-pulse">
                🫀
              </div>
            </div>
            
            {/* Second Section - Image Left, Text Right */}
            <div className="relative overflow-hidden rounded-3xl shadow-xl group">
              <img 
                src="https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Family support and counseling services"
                className="w-full h-[350px] object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-900/30 to-transparent"></div>
              <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-xl animate-bounce">
                🤝
              </div>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Compassionate Care</h3>
                <p className="text-gray-600 leading-relaxed">
                  We understand that organ donation is an emotional journey for families. Our dedicated support team provides 24/7 counseling, guidance, and assistance throughout the entire process. From registration to recovery, we're here to support both donor families and recipients with compassion and expertise.
                </p>
                <div className="pt-4">
                  <button className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Medical Partners Section */}
      <div className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">Our Medical Partners</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">We collaborate with leading hospitals and medical institutions worldwide to ensure the highest standards of care.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
            {[
              "Mayo Clinic",
              "Johns Hopkins",
              "Cleveland Clinic",
              "Mass General",
              "UCSF Medical",
              "Mount Sinai"
            ].map((partner, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl text-red-600">🏥</span>
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm">{partner}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Emergency Contact Banner */}
      <div className="py-16 bg-gradient-to-r from-red-600 to-red-700">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-4 mb-6 md:mb-0">
                <div className="text-5xl animate-pulse">🚨</div>
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-2">Book an Ambulance</h3>
                  <p className="text-white/90">Emergency medical transportation services available 24/7</p>
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">1-800-LIFEGIFT</div>
                <div className="text-white/80">Available around the clock</div>
                <button className="mt-4 px-6 py-2 bg-white text-red-600 font-semibold rounded-full hover:bg-red-50 transition-colors duration-300">
                  Call Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Objectives Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">Our Objectives</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              LifeGift Foundation is a multi-disciplinary philanthropic institution tackling multiple social issues pertaining to the community including but not limited to healthcare, organ donation awareness, patient support and other major health disciplines.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "ORGAN AWARENESS",
                image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                description: "Educating communities about the importance of organ donation and transplantation"
              },
              {
                title: "PATIENT SUPPORT",
                image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                description: "Providing comprehensive support to patients and families throughout their journey"
              },
              {
                title: "HEALTHCARE ACCESS",
                image: "https://images.unsplash.com/photo-1638202993928-7267aad84c31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                description: "Ensuring equitable access to quality healthcare and transplant services"
              },
              {
                title: "MEDICAL RESEARCH",
                image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                description: "Advancing medical research in organ transplantation and regenerative medicine"
              },
              {
                title: "COMMUNITY OUTREACH",
                image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                description: "Building strong community partnerships to expand our reach and impact"
              },
              {
                title: "DONOR COORDINATION",
                image: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                description: "Streamlining donor-recipient matching through advanced coordination systems"
              }
            ].map((objective, index) => (
              <div key={index} className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 card-3d">
                <div className="relative h-80">
                  <img 
                    src={objective.image}
                    alt={objective.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/400x320/dc2626/ffffff?text=${encodeURIComponent(objective.title)}`;
                    }}
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-red-900/90 via-red-800/60 to-transparent"></div>
                  
                  {/* Animated Overlay */}
                  <div className="absolute inset-0 bg-red-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <h3 className="text-2xl font-bold text-white mb-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      {objective.title}
                    </h3>
                    <p className="text-white/90 leading-relaxed transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                      {objective.description}
                    </p>
                  </div>
                  
                  {/* Floating Icon */}
                  <div className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transform rotate-0 group-hover:rotate-12 transition-transform duration-500">
                    <span className="text-2xl">❤️</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


    </section>
  );
}

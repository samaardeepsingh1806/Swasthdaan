import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import backgroundImage from '../assets/photo_2025-08-05_21-29-12.jpg';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('mission');
  const [counters, setCounters] = useState({ lives: 0, donors: 0, hospitals: 0, cities: 0 });
  const [isCounterVisible, setIsCounterVisible] = useState(false);
  const counterRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isCounterVisible) {
          setIsCounterVisible(true);
          animateCounters();
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [isCounterVisible]);

  const animateCounters = () => {
    const targets = { lives: 15000, donors: 50000, hospitals: 200, cities: 100 };
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setCounters({
        lives: Math.floor(targets.lives * progress),
        donors: Math.floor(targets.donors * progress),
        hospitals: Math.floor(targets.hospitals * progress),
        cities: Math.floor(targets.cities * progress)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounters(targets);
      }
    }, stepTime);
  };

  const handleBecomeDonor = () => {
    navigate('/donor-registration');
  };

  const handleContact = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  const tabContent = {
    mission: {
      title: "Our Mission",
      content: "At Swasthdaan, we are dedicated to creating a world where no life is lost due to the unavailability of organs. Our mission is to connect generous donors with patients in need, facilitating life-saving transplants through advanced technology and compassionate care.",
      icon: "🎯",
      color: "from-red-500 to-red-600"
    },
    vision: {
      title: "Our Vision",
      content: "We envision a future where organ donation is universally embraced, where waiting lists are eliminated, and where every person in need of a transplant receives the gift of life.",
      icon: "👁️",
      color: "from-orange-500 to-red-500"
    },
    values: {
      title: "Our Values",
      content: "Compassion drives our every action, transparency guides our operations, and excellence defines our standards. We believe in the dignity of every human life.",
      icon: "❤️",
      color: "from-red-600 to-orange-500"
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50">
      {/* Enhanced Hero Section */}
            <div 
        className="relative py-24 md:py-32 bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
                <div className="absolute inset-0 bg-gradient-to-br from-red-900/50 via-red-800/40 to-black/60"></div>
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-24 h-24 bg-white/10 rounded-full animate-float"></div>
          <div className="absolute top-20 right-20 w-20 h-20 bg-orange-300/20 rounded-full animate-bounce"></div>
          <div className="absolute bottom-16 left-16 w-16 h-16 bg-red-300/30 rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-20 h-20 bg-white/5 rounded-full animate-float"></div>
          

        </div>
        
        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 text-center z-10">
          <div className={`transform transition-all duration-1500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>

            
            {/* Title Section */}
            <div className="mb-8">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
                About{' '}
                <span className="bg-gradient-to-r from-orange-300 via-yellow-300 to-orange-400 bg-clip-text text-transparent">
                  Swasthdaan
                </span>
              </h1>
              
              <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-red-400 mx-auto rounded-full mb-6"></div>
            </div>
            
            {/* Description */}
            <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-10 leading-relaxed">
              Bridging hearts, saving lives through compassionate organ donation and cutting-edge medical technology
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={handleBecomeDonor}
                className="group px-8 py-4 bg-white text-red-600 font-bold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 hover:bg-orange-50 min-w-[200px]"
              >
                <span className="flex items-center justify-center gap-2">
                  <span>Become a Hero</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </button>
              <button 
                onClick={() => document.getElementById('our-story')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 border-2 border-white/80 text-white font-bold rounded-full hover:bg-white hover:text-red-600 transition-all duration-300 min-w-[200px]"
              >
                Our Story
              </button>
            </div>
          </div>
        </div>
        

      </div>

      {/* Interactive Mission, Vision, Values Section */}
      <div className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23dc2626' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="text-center mb-16">
            <div className="inline-block mb-6">
              <span className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-full text-sm font-bold tracking-wider uppercase shadow-lg">
                Who We Are
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Our Foundation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built on principles that drive meaningful change in healthcare
            </p>
          </div>
          
          {/* Interactive Tabs */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap justify-center mb-12 gap-4">
              {Object.keys(tabContent).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                    activeTab === tab
                      ? `bg-gradient-to-r ${tabContent[tab].color} text-white shadow-xl`
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-xl">{tabContent[tab].icon}</span>
                    <span className="capitalize">{tab}</span>
                  </span>
                </button>
              ))}
            </div>
            
            {/* Tab Content */}
            <div className="bg-white rounded-3xl shadow-2xl p-12 border border-gray-100">
              <div className="text-center">
                <div className="text-6xl mb-6">{tabContent[activeTab].icon}</div>
                <h3 className="text-3xl font-bold text-gray-800 mb-6">
                  {tabContent[activeTab].title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
                  {tabContent[activeTab].content}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Our Story Section */}
      <div id="our-story" className="py-24 bg-gradient-to-br from-red-50 via-orange-50 to-red-50 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-32 h-32 bg-red-200/20 rounded-full animate-float"></div>
          <div className="absolute bottom-32 right-32 w-24 h-24 bg-orange-200/30 rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 right-20 w-20 h-20 bg-red-300/20 rounded-full animate-pulse"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="text-center mb-20">
            <div className="inline-block mb-6">
              <span className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-full text-sm font-bold tracking-wider uppercase shadow-lg">
                Our Journey
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Our Story</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From humble beginnings to transforming lives across the nation
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                year: "2010",
                title: "The Beginning",
                description: "Started as a small initiative to raise awareness about organ donation in local communities with just 5 dedicated volunteers.",
                icon: "🌱",
                stats: "5 Volunteers"
              },
              {
                year: "2015",
                title: "Growing Impact",
                description: "Expanded operations nationwide, facilitating our first 1000 successful organ transplants and partnering with 50 hospitals.",
                icon: "🌿",
                stats: "1K+ Lives Saved"
              },
              {
                year: "2020",
                title: "Digital Revolution",
                description: "Launched our digital platform, making organ donation registration accessible to millions across India.",
                icon: "💻",
                stats: "Digital Platform"
              },
              {
                year: "2025",
                title: "Leading the Way",
                description: "Today, we're India's most trusted organ donation platform, saving thousands of lives annually.",
                icon: "🌳",
                stats: "15K+ Lives Saved"
              }
            ].map((milestone, index) => (
              <div key={index} className="group text-center p-8 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">{milestone.icon}</div>
                <div className="inline-block px-4 py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-full text-lg font-bold mb-4">
                  {milestone.year}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{milestone.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{milestone.description}</p>
                <div className="text-sm font-semibold text-red-600 bg-red-50 px-3 py-1 rounded-full inline-block">
                  {milestone.stats}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Our Leadership Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Dedicated professionals committed to saving lives through organ donation
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Rajesh Kumar",
                role: "Chief Medical Officer",
                image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                description: "Leading transplant surgeon with 20+ years of experience"
              },
              {
                name: "Priya Sharma",
                role: "Director of Operations",
                image: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                description: "Expert in healthcare management and donor coordination"
              },
              {
                name: "Dr. Amit Patel",
                role: "Head of Research",
                image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                description: "Pioneering research in organ preservation and transplantation"
              }
            ].map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-48 h-48 mx-auto rounded-full object-cover border-4 border-red-100 group-hover:border-red-300 transition-colors duration-300"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=dc2626&color=ffffff&size=192`;
                    }}
                  />
                  <div className="absolute inset-0 rounded-full bg-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                <p className="text-red-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Redesigned Animated Impact Statistics */}
      <div ref={counterRef} className="py-20 bg-red-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block mb-4">
              <span className="bg-red-100 text-red-800 px-6 py-2 rounded-full text-sm font-bold tracking-wider uppercase">
                Our Impact
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Making a Difference</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
              Every number represents a life changed. Here's the difference we're making together.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                label: "Lives Saved", 
                value: counters.lives, 
                icon: ( <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg> ), 
                suffix: "+"
              },
              { 
                label: "Registered Donors", 
                value: counters.donors, 
                icon: ( <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg> ), 
                suffix: "+"
              },
              { 
                label: "Partner Hospitals", 
                value: counters.hospitals, 
                icon: ( <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg> ), 
                suffix: "+"
              },
              { 
                label: "Cities Covered", 
                value: counters.cities, 
                icon: ( <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.737 16.95l.263-2.953M16.263 16.95l-.263-2.953M12 22a10 10 0 110-20 10 10 0 010 20z"></path></svg> ), 
                suffix: "+"
              }
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-2xl shadow-lg transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="mx-auto mb-4 text-red-500">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {stat.value.toLocaleString()}<span className="text-gray-400">{stat.suffix}</span>
                </div>
                <div className="text-gray-500 font-medium tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="text-6xl mb-8 animate-pulse">🤝</div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Join Our Mission</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Be part of something bigger. Help us create a world where no life is lost due to organ unavailability.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleBecomeDonor}
              className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 hover:from-red-700 hover:to-red-800"
            >
              Become a Donor
            </button>
            <button 
              onClick={handleContact}
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 hover:from-orange-600 hover:to-red-600"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

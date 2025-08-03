import React from 'react';
import { Award, Users, Clock, Shield, Heart, Star } from 'lucide-react';

const AboutPage: React.FC = () => {
  const stats = [
    { icon: Users, label: 'Happy Customers', value: '5000+' },
    { icon: Clock, label: 'Years of Service', value: '10+' },
    { icon: Award, label: 'Certified Pharmacy', value: '100%' },
    { icon: Heart, label: 'Customer Satisfaction', value: '98%' }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Licensed & Certified',
      description: 'Fully licensed pharmacy with qualified pharmacist on duty'
    },
    {
      icon: Heart,
      title: 'Quality Assured',
      description: '100% genuine medicines from authorized distributors'
    },
    {
      icon: Clock,
      title: 'Quick Service',
      description: 'Same day delivery and emergency medicine availability'
    },
    {
      icon: Users,
      title: 'Expert Care',
      description: 'Professional consultation and personalized healthcare advice'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#051356] to-[#249CF3] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About H+X Drug House</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Your trusted healthcare partner in Vellangallur, committed to providing quality medicines 
              and exceptional pharmaceutical care to our community.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-[#5CEAD2] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-[#051356]" />
                </div>
                <div className="text-3xl font-bold text-[#051356] mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#051356] mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  H+X Drug House has been serving the healthcare needs of Vellangallur and surrounding 
                  areas for over a decade. Founded with a mission to provide accessible, quality healthcare 
                  to our community, we have grown to become one of the most trusted pharmacies in the region.
                </p>
                <p>
                  Under the expert guidance of our qualified pharmacist, Kiran Unnikrishnan, we ensure 
                  that every customer receives not just medicines, but comprehensive healthcare support. 
                  Our commitment to excellence has earned us the trust of thousands of families across Kerala.
                </p>
                <p>
                  We believe that healthcare should be accessible to everyone. That's why we offer 
                  competitive prices, home delivery services, and personalized care to ensure that 
                  quality healthcare is never out of reach.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Pharmacy Interior"
                className="rounded-lg shadow-lg"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-lg shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-[#5CEAD2] p-3 rounded-full">
                    <Star className="w-6 h-6 text-[#051356]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#051356]">4.9/5</div>
                    <div className="text-sm text-gray-600">Customer Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#051356] mb-4">Why Choose H+X Drug House?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We are committed to providing exceptional pharmaceutical care with a personal touch.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
                <div className="bg-[#5CEAD2] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-[#051356]" />
                </div>
                <h3 className="text-xl font-semibold text-[#051356] mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pharmacist Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#051356] mb-4">Meet Our Pharmacist</h2>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-[#5CEAD2] to-[#249CF3] rounded-lg p-8 text-center">
              <div className="bg-white w-32 h-32 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Users className="w-16 h-16 text-[#051356]" />
              </div>
              <h3 className="text-2xl font-bold text-[#051356] mb-2">Kiran Unnikrishnan</h3>
              <p className="text-[#051356] font-semibold mb-4">Registered Pharmacist</p>
              <p className="text-gray-700 max-w-2xl mx-auto">
                With over 10 years of experience in pharmaceutical care, Kiran brings expertise, 
                compassion, and dedication to every customer interaction. Licensed and certified, 
                he ensures that every prescription is filled with precision and care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-[#051356] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="text-center">
              <div className="bg-[#5CEAD2] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-[#051356]" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-200">
                To provide accessible, quality healthcare solutions to our community while maintaining 
                the highest standards of pharmaceutical care and customer service.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-[#5CEAD2] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="w-8 h-8 text-[#051356]" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-200">
                To be the most trusted pharmacy in Kerala, known for our commitment to health, 
                quality, and exceptional customer care in every interaction.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
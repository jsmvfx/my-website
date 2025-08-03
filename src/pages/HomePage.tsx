import React from 'react';
import { ArrowRight, Shield, Truck, Clock, Star, Heart, Activity, Pill } from 'lucide-react';
import { products } from '../data/products';
import { testimonials } from '../data/testimonials';
import { healthTips } from '../data/healthTips';
import ProductCard from '../components/ProductCard';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const featuredProducts = products.slice(0, 4);

  const handleWhatsApp = () => {
    window.open('https://wa.me/919995566455?text=Hello! I need assistance with medicines.', '_blank');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#051356] to-[#249CF3] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Your Health, Our Priority
              </h1>
              <p className="text-xl mb-8 text-gray-200">
                Trusted pharmacy in Vellangallur serving quality medicines and healthcare products 
                with professional care and convenience.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={() => onNavigate('shop')}
                  className="bg-[#5CEAD2] hover:bg-[#249CF3] text-[#051356] hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  Shop Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </button>
                <button
                  onClick={handleWhatsApp}
                  className="border-2 border-white hover:bg-white hover:text-[#051356] px-8 py-3 rounded-lg font-semibold transition-colors"
                >
                  WhatsApp Us
                </button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Pharmacy"
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-[#5CEAD2] p-2 rounded-full">
                    <Shield className="w-6 h-6 text-[#051356]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#051356]">100% Genuine</p>
                    <p className="text-sm text-gray-600">Medicines</p>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-[#5CEAD2] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-[#051356]" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#051356]">Free Home Delivery</h3>
              <p className="text-gray-600">Free delivery for orders above ₹500 within 10km radius</p>
            </div>
            <div className="text-center">
              <div className="bg-[#5CEAD2] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-[#051356]" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#051356]">Quick Service</h3>
              <p className="text-gray-600">Same day delivery for urgent medicines and prescriptions</p>
            </div>
            <div className="text-center">
              <div className="bg-[#5CEAD2] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-[#051356]" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#051356]">Licensed Pharmacy</h3>
              <p className="text-gray-600">Registered pharmacy with qualified pharmacist on duty</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#051356] mb-4">Featured Products</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our most popular medicines and health products, carefully selected for your wellness needs.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center">
            <button
              onClick={() => onNavigate('shop')}
              className="bg-[#249CF3] hover:bg-[#051356] text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
            >
              View All Products
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Health Tips Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#051356] mb-4">Health Tips & Advice</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Stay informed with our expert health tips and seasonal care advice for better wellness.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {healthTips.map((tip) => (
              <div key={tip.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <img
                  src={tip.image}
                  alt={tip.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center mb-2">
                    <Heart className="w-4 h-4 text-[#249CF3] mr-2" />
                    <span className="text-sm text-[#249CF3] font-medium">{tip.category}</span>
                  </div>
                  <h3 className="font-semibold text-[#051356] mb-3">{tip.title}</h3>
                  <p className="text-gray-600 text-sm">{tip.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#051356] mb-4">What Our Customers Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Read testimonials from our satisfied customers across Kerala.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-[#051356]">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </div>
                <div className="flex items-center mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-600 text-sm italic">"{testimonial.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#051356] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-[#5CEAD2] p-4 rounded-full">
              <Activity className="w-12 h-12 text-[#051356]" />
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-4">Need Medicines Urgently?</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Contact us on WhatsApp for immediate assistance. We're here to help with your healthcare needs 24/7.
          </p>
          <button
            onClick={handleWhatsApp}
            className="bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-flex items-center"
          >
            <Pill className="mr-3 w-6 h-6" />
            WhatsApp Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
import React from 'react';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/919995566455?text=Hello! I need assistance with medicines.', '_blank');
  };

  return (
    <footer className="bg-[#051356] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <img 
                src="/public/Screenshot 2025-08-03 002117.png" 
                alt="H+X Drug House" 
                className="h-10 w-auto mr-3 bg-white rounded p-1"
              />
              <div>
                <h3 className="text-xl font-bold">H+X Drug House</h3>
                <p className="text-[#5CEAD2] text-sm">Your Trusted Pharmacy</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Serving the community of Vellangallur and surrounding areas with quality medicines and healthcare products since years.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#5CEAD2]">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 mt-0.5 text-[#5CEAD2]" />
                <div>
                  <p className="text-sm">P.O Vellangallur</p>
                  <p className="text-sm">Pin - 680662, Kerala, India</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-[#5CEAD2]" />
                <a href="tel:+919995566455" className="text-sm hover:text-[#5CEAD2] transition-colors">
                  +91 99955 66455
                </a>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-[#5CEAD2]" />
                <a href="mailto:info@hxdrughouse.com" className="text-sm hover:text-[#5CEAD2] transition-colors">
                  info@hxdrughouse.com
                </a>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#5CEAD2]">Opening Hours</h4>
            <div className="space-y-2">
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-3 text-[#5CEAD2]" />
                <div className="text-sm">
                  <p className="font-medium">Monday - Saturday</p>
                  <p className="text-gray-300">8:00 AM - 9:00 PM</p>
                </div>
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-3 text-[#5CEAD2]" />
                <div className="text-sm">
                  <p className="font-medium">Sunday</p>
                  <p className="text-gray-300">9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
            <button
              onClick={handleWhatsApp}
              className="mt-4 bg-[#25D366] hover:bg-[#128C7E] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center"
            >
              <Phone className="w-4 h-4 mr-2" />
              WhatsApp Us
            </button>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#5CEAD2]">Quick Links</h4>
            <div className="space-y-2">
              <a href="#" className="block text-sm hover:text-[#5CEAD2] transition-colors">About Us</a>
              <a href="#" className="block text-sm hover:text-[#5CEAD2] transition-colors">Privacy Policy</a>
              <a href="#" className="block text-sm hover:text-[#5CEAD2] transition-colors">Terms & Conditions</a>
              <a href="#" className="block text-sm hover:text-[#5CEAD2] transition-colors">Return Policy</a>
              <a href="#" className="block text-sm hover:text-[#5CEAD2] transition-colors">FAQ</a>
            </div>
            
            {/* Social Media */}
            <div className="mt-6">
              <h5 className="text-sm font-semibold mb-3 text-[#5CEAD2]">Follow Us</h5>
              <div className="flex space-x-3">
                <a href="#" className="text-gray-300 hover:text-[#5CEAD2] transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-300 hover:text-[#5CEAD2] transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-300 hover:text-[#5CEAD2] transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-300">
              © 2024 H+X Drug House. All rights reserved. | Pharmacist: Kiran Unnikrishnan
            </p>
            <p className="text-sm text-gray-300 mt-2 md:mt-0">
              Licensed Pharmacy | Reg. No: KL/PH/2024/001234
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
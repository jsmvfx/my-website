import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Hello! I'm ${formData.name}.\n\nSubject: ${formData.subject}\n\nMessage: ${formData.message}\n\nContact: ${formData.phone}\nEmail: ${formData.email}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/919995566455?text=${encodedMessage}`, '_blank');
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/919995566455?text=Hello! I need assistance with medicines.', '_blank');
  };

  const handleCall = () => {
    window.open('tel:+919995566455', '_self');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#051356] to-[#249CF3] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Get in touch with H+X Drug House for all your healthcare needs. We're here to help!
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-[#051356] mb-8">Get In Touch</h2>
            
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="bg-[#5CEAD2] p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-[#051356]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#051356] mb-2">Visit Our Store</h3>
                  <p className="text-gray-600">
                    H+X Drug House<br />
                    P.O Vellangallur<br />
                    Pin - 680662<br />
                    Kerala, India
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="bg-[#5CEAD2] p-3 rounded-full">
                  <Phone className="w-6 h-6 text-[#051356]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#051356] mb-2">Call Us</h3>
                  <p className="text-gray-600 mb-2">+91 99955 66455</p>
                  <div className="flex space-x-3">
                    <button
                      onClick={handleCall}
                      className="bg-[#249CF3] hover:bg-[#051356] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Call Now
                    </button>
                    <button
                      onClick={handleWhatsApp}
                      className="bg-[#25D366] hover:bg-[#128C7E] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      WhatsApp
                    </button>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="bg-[#5CEAD2] p-3 rounded-full">
                  <Mail className="w-6 h-6 text-[#051356]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#051356] mb-2">Email Us</h3>
                  <p className="text-gray-600">info@hxdrughouse.com</p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start space-x-4">
                <div className="bg-[#5CEAD2] p-3 rounded-full">
                  <Clock className="w-6 h-6 text-[#051356]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#051356] mb-2">Opening Hours</h3>
                  <div className="text-gray-600 space-y-1">
                    <p><strong>Monday - Saturday:</strong> 8:00 AM - 9:00 PM</p>
                    <p><strong>Sunday:</strong> 9:00 AM - 6:00 PM</p>
                    <p className="text-sm text-[#249CF3] mt-2">
                      Emergency medicines available 24/7 via WhatsApp
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="mt-8">
              <h3 className="font-semibold text-[#051356] mb-4">Find Us</h3>
              <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <MapPin className="w-12 h-12 mx-auto mb-2" />
                  <p>Interactive Map</p>
                  <p className="text-sm">P.O Vellangallur, Pin - 680662</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-[#051356] mb-6">Send Us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#249CF3] focus:border-transparent"
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#249CF3] focus:border-transparent"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#249CF3] focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#249CF3] focus:border-transparent"
                  >
                    <option value="">Select a subject</option>
                    <option value="Medicine Inquiry">Medicine Inquiry</option>
                    <option value="Prescription Upload">Prescription Upload</option>
                    <option value="Home Delivery">Home Delivery</option>
                    <option value="General Query">General Query</option>
                    <option value="Complaint">Complaint</option>
                    <option value="Feedback">Feedback</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#249CF3] focus:border-transparent"
                    placeholder="Please describe your inquiry or message..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#249CF3] hover:bg-[#051356] text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send via WhatsApp
                </button>
              </form>

              <div className="mt-6 p-4 bg-[#5CEAD2] bg-opacity-20 rounded-lg">
                <h4 className="font-semibold text-[#051356] mb-2">Quick Response</h4>
                <p className="text-sm text-gray-600">
                  For urgent medicine requirements, please call or WhatsApp us directly. 
                  We typically respond to messages within 30 minutes during business hours.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mt-16 bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="text-center">
            <h3 className="text-xl font-bold text-red-800 mb-2">Emergency Medicine Requirements?</h3>
            <p className="text-red-700 mb-4">
              For urgent medicine needs outside business hours, contact us immediately
            </p>
            <button
              onClick={handleWhatsApp}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Emergency WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
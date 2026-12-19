import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const ContactUsPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - Tribal Heritage Travel Coach</title>
        <meta name="description" content="Get in touch to plan your tribal heritage journey. We're here to answer questions and create your perfect cultural experience." />
      </Helmet>
      <div className="min-h-screen bg-primary-bg-color">
        <Navigation />
        <div className="pt-24 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Primary Travel Coach Profile */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gray-50 p-8 md:p-12 rounded-xl shadow-lg mb-12 text-center"
            >
              <img
                src="https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/0dfd961115f87c42c2524d2b0a53c103.jpg"
                alt="Man in blue jacket with tribal elder in traditional dress"
                className="w-48 h-48 object-cover rounded-full mx-auto mb-6 shadow-md border-4 border-white"
              />
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Meet Your <span className="text-electric-orange">Travel Coach</span>
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto">
                Hello! I'm your dedicated guide to the rich tapestry of tribal cultures across Northeast India.
                With years of immersive experience living and traveling alongside indigenous communities,
                I've cultivated a deep understanding and appreciation for their unique traditions,
                stories, and ways of life. My passion is to connect you with authentic experiences,
                ensuring every journey is not just a trip, but a transformative cultural exchange.
                Let's explore together!
              </p>
            </motion.div>

            {/* Associate Partner Profile 1 - Nayan Saikia */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="bg-gray-50 p-8 md:p-12 rounded-xl shadow-lg mb-12 text-center"
            >
              <img
                src="https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/7409c84478852df42c37ed4e21767352.jpg"
                alt="Nayan Saikia in olive jacket standing in front of golden temple stupas"
                className="w-48 h-48 object-cover rounded-full mx-auto mb-6 shadow-md border-4 border-white"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Nayan Saikia
              </h3>
              <p className="text-electric-orange font-medium mb-4 uppercase tracking-wide text-sm">
                Associate Partner
              </p>
              <p className="text-gray-700 text-lg leading-relaxed max-w-2xl mx-auto">
                Professional Guide and years of experience on tribes and culture of Northeast India.
              </p>
            </motion.div>

            {/* Associate Partner Profile 2 - Punyo Pussang */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-gray-50 p-8 md:p-12 rounded-xl shadow-lg mb-12 text-center"
            >
              <img
                src="https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/b429f6aa0d741d06225912a06dc52d6d.jpg"
                alt="Punyo Pussang in khaki jacket holding traditional artifact in mountainous village"
                className="w-48 h-48 object-cover rounded-full mx-auto mb-6 shadow-md border-4 border-white"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Punyo Pussang
              </h3>
              <p className="text-electric-orange font-medium mb-4 uppercase tracking-wide text-sm">
                Travel Coach for Arunachal Pradesh
              </p>
              <p className="text-gray-700 text-lg leading-relaxed max-w-2xl mx-auto">
                Your dedicated guide to the hidden gems and indigenous traditions of Arunachal Pradesh.
              </p>
            </motion.div>

            {/* Associate Partner Profile 3 - Tonie */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="bg-gray-50 p-8 md:p-12 rounded-xl shadow-lg mb-12 text-center"
            >
              <img
                src="https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/ad6e70120a871c2ecb25fd2d0fe6b4e2.jpg"
                alt="Tonie in dark blue quilted jacket standing in front of a wall with animal skulls and bamboo"
                className="w-48 h-48 object-cover rounded-full mx-auto mb-6 shadow-md border-4 border-white"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Tonie
              </h3>
              <p className="text-electric-orange font-medium mb-4 uppercase tracking-wide text-sm">
                Travel Coach for Nagaland
              </p>
              <p className="text-gray-700 text-lg leading-relaxed max-w-2xl mx-auto">
                Discover the vibrant culture and breathtaking landscapes of Nagaland with Tonie, your expert local guide.
              </p>
            </motion.div>

            {/* Associate Partner Profile 4 - James */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="bg-gray-50 p-8 md:p-12 rounded-xl shadow-lg mb-16 text-center"
            >
              <img
                src="https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/ec174825df45071b7eaf0db81f0ee0da.jpg"
                alt="James in black HEAD HUNTERS t-shirt smiling in a lush green bamboo forest"
                className="w-48 h-48 object-cover rounded-full mx-auto mb-6 shadow-md border-4 border-white"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                James
              </h3>
              <p className="text-electric-orange font-medium mb-4 uppercase tracking-wide text-sm">
                Travel Coach for Meghalaya
              </p>
              <p className="text-gray-700 text-lg leading-relaxed max-w-2xl mx-auto">
                Explore the mystical landscapes and living root bridges of Meghalaya with James, your knowledgeable local guide.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
                Get In <span className="text-bright-cyan">Touch</span>
              </h1>
              <p className="text-gray-700 text-lg">Let's plan your tribal heritage adventure together</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-100 border border-cyan-500/20 rounded-lg text-gray-900 focus:outline-none focus:border-coral transition-colors"
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-100 border border-cyan-500/20 rounded-lg text-gray-900 focus:outline-none focus:border-coral transition-colors"
                      placeholder="john@example.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-100 border border-cyan-500/20 rounded-lg text-gray-900 focus:outline-none focus:border-coral transition-colors"
                      placeholder="+1 234 567 8900"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">Your Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="5"
                      className="w-full px-4 py-3 bg-gray-100 border border-cyan-500/20 rounded-lg text-gray-900 focus:outline-none focus:border-coral transition-colors resize-none"
                      placeholder="Tell us about your ideal tribal heritage experience..."
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-coral to-deep-magenta hover:shadow-lg hover:shadow-coral/50 transition-all"
                  >
                    <Send size={20} className="mr-2" />
                    Send Message
                  </Button>
                </form>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Information</h2>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-full bg-electric-orange/20 flex items-center justify-center flex-shrink-0">
                        <MapPin size={24} className="text-electric-orange" />
                      </div>
                      <div>
                        <p className="text-gray-900 font-semibold mb-1">Our Office</p>
                        <p className="text-gray-700">Tangla, Jhalukbari, pujakhola. WARD NO 2.</p>
                        <p className="text-gray-700">Sahapara. Dist - Udalguri (BTAD)</p>
                        <p className="text-gray-700">784521 ASSAM.</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-full bg-bright-cyan/20 flex items-center justify-center flex-shrink-0">
                        <Phone size={24} className="text-bright-cyan" />
                      </div>
                      <div>
                        <p className="text-gray-900 font-semibold mb-1">Call Us</p>
                        <a href="tel:+919678508101" className="text-gray-700 hover:text-bright-cyan transition-colors">+91 9678508101</a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-full bg-neon-green/20 flex items-center justify-center flex-shrink-0">
                        <Mail size={24} className="text-neon-green" />
                      </div>
                      <div>
                        <p className="text-gray-900 font-semibold mb-1">Email Us</p>
                        <a href="mailto:headcase.j@gmail.com" className="text-gray-700 hover:text-neon-green transition-colors">headcase.j@gmail.com</a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-100 border border-electric-purple/20 rounded-2xl p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Office Hours</h3>
                  <div className="space-y-2 text-gray-700">
                    <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p>Saturday: 10:00 AM - 4:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-deep-magenta/5 to-electric-purple/5 border border-bright-pink/30 rounded-2xl p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Quick Response Guarantee</h3>
                  <p className="text-gray-700 text-sm">
                    We respond to all inquiries within 24 hours. For urgent requests, please call us directly.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default ContactUsPage;
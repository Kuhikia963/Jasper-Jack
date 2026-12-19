import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Camera, Compass, Bike, Sparkles, Users, Map } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const ServicesPage = () => {
  const services = [
    {
      icon: Camera,
      title: 'Photography Trails',
      description: 'Guided expeditions to document tribal life with expert mentorship',
      features: ['Professional guides', 'Cultural workshops', 'Portfolio building'],
      color: 'electric-orange'
    },
    {
      icon: Compass,
      title: 'Tribal Expeditions',
      description: 'Multi-day journeys to remote villages and sacred sites',
      features: ['Village homestays', 'Elder interactions', 'Ritual participation'],
      color: 'bright-cyan'
    },
    {
      icon: Bike,
      title: 'Motorbike Tours',
      description: 'Epic rides through mountain passes and tribal territories',
      features: ['Royal Enfield bikes', 'Support vehicles', 'Camping gear'],
      color: 'deep-magenta'
    },
    {
      icon: Sparkles,
      title: 'Festival Journeys',
      description: 'Experience major tribal festivals with local community hosts',
      features: ['Festival access', 'Cultural guides', 'Traditional meals'],
      color: 'neon-green'
    },
    {
      icon: Users,
      title: 'Custom Group Tours',
      description: 'Tailored itineraries for families and special interest groups',
      features: ['Flexible schedules', 'Private guides', 'Custom activities'],
      color: 'bright-pink'
    },
    {
      icon: Map,
      title: 'Cultural Workshops',
      description: 'Hands-on learning of traditional crafts and skills',
      features: ['Weaving classes', 'Cooking sessions', 'Music lessons'],
      color: 'bright-yellow'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Services - Tribal Heritage Travel Coach</title>
        <meta name="description" content="Comprehensive travel services for authentic tribal heritage experiences including photography trails, expeditions, and cultural workshops." />
      </Helmet>
      <div className="min-h-screen bg-primary-bg-color">
        <Navigation />
        <div className="pt-24 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
                Our <span className="text-coral">Services</span>
              </h1>
              <p className="text-gray-700 text-lg max-w-2xl mx-auto">
                Comprehensive offerings designed to provide authentic and meaningful tribal heritage experiences
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white border border-bright-cyan/20 rounded-2xl p-8 hover:border-coral transition-all"
                  >
                    <div className={`w-16 h-16 rounded-full bg-${service.color}/20 flex items-center justify-center mb-6`}>
                      <Icon size={32} className={`text-${service.color}`} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-700 mb-6">{service.description}</p>

                    {service.title === 'Photography Trails' && (
                      <div className="grid grid-cols-3 gap-2 mb-6">
                        <div className="rounded-lg overflow-hidden h-20 bg-gray-200">
                          <img className="w-full h-full object-cover" alt="Konyak warrior with traditional facial tattoos and headgear with horns" src="https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/80f6db6294e3b99023f427864b4e4a89.jpg" />
                        </div>
                        <div className="rounded-lg overflow-hidden h-20 bg-gray-200">
                          <img className="w-full h-full object-cover" alt="Apatani woman in traditional red dress with distinctive ear ornaments and a wide smile" src="https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/2ba5c2ad7d80b0b3d8b83618ad5f3e2b.jpg" />
                        </div>
                        <div className="rounded-lg overflow-hidden h-20 bg-gray-200">
                          <img className="w-full h-full object-cover" alt="Black and white portrait focusing on the aged hands and cultural details of a tribal elder" src="https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/112fb879d0ab6f5aa7ad163f4c196872.jpg" />
                        </div>
                      </div>
                    )}

                    <ul className="space-y-2">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center space-x-2 text-sm text-gray-700">
                          <div className="w-1.5 h-1.5 rounded-full bg-neon-green" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default ServicesPage;
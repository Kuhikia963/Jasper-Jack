import React from 'react';
import { motion } from 'framer-motion';
import { Bike, MapPin } from 'lucide-react';

const MotorbikeTours = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-purple-900/20 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-electric-orange/20 border border-electric-orange px-4 py-2 rounded-full mb-4">
            <Bike size={20} className="text-electric-orange" />
            <span className="text-electric-orange font-semibold">Motorbike Adventures</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ride Through <span className="text-bright-cyan">Majestic Landscapes</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Epic motorcycle journeys connecting tribal heartlands
          </p>
        </motion.div>

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative w-full max-w-5xl h-[500px] rounded-2xl overflow-hidden group shadow-2xl border border-white/10"
          >
            <img 
              src="https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/5da70449f89d968f6dd778be3812dfdd.png"
              alt="Collage of motorcycle riders, group gatherings, scenic lake views, and bikers posing with motorcycles in nature"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
              <div className="max-w-3xl">
                <h3 className="text-4xl font-bold text-white mb-3 drop-shadow-lg">Northeast Circuit</h3>
                <p className="text-gray-200 text-lg mb-4 drop-shadow-md">12-day adventure through Arunachal, Nagaland & Assam</p>
                <div className="inline-flex items-center space-x-2 text-neon-green bg-black/40 px-4 py-2 rounded-full backdrop-blur-md border border-neon-green/20">
                  <MapPin size={20} />
                  <span className="font-semibold">2,500+ km</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MotorbikeTours;
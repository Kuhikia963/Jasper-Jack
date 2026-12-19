import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const FestivalJourneys = () => {
  const festivals = [
    {
      name: 'Laoni Festival',
      tribe: 'Chakhesang',
      image: 'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/d934ccd2cac1e023ff11af774c5cff9f.jpg',
      month: 'February'
    },
    {
      name: 'Aoling Festival',
      tribe: 'Konyak',
      image: 'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/abc814d77febcb92cc45ff3e3fa663f5.jpg',
      month: 'April'
    },
    {
      name: 'Moatsu Festival',
      tribe: 'Ao',
      image: 'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/d17dfaf73c1ed87446fe1a1cfb8a439b.jpg',
      month: 'May'
    },
    {
      name: 'Hornbill Festival',
      tribe: 'Multiple Tribes',
      image: 'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/af4a75207793494ed4fbcbe4199c2394.jpg',
      month: 'December'
    }
  ];

  return (
    <section className="py-20 bg-[#E6F4FF]"> {/* Changed background color */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-bright-pink/20 border border-bright-pink px-4 py-2 rounded-full mb-4">
            <Sparkles size={20} className="text-bright-pink" />
            <span className="text-bright-pink font-semibold">Festival Journeys</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"> {/* Changed text color */}
            Celebrate <span className="text-neon-green">Living Culture</span>
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto"> {/* Changed text color */}
            Experience vibrant tribal festivals and ancient ceremonies
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {festivals.map((festival, index) => (
            <motion.div
              key={festival.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, rotate: 2 }}
              className="relative group cursor-pointer"
            >
              <div className="relative h-96 rounded-2xl overflow-hidden bg-white border-2 border-transparent group-hover:border-bright-pink transition-all shadow-lg"> {/* Changed background and added shadow */}
                <img 
                  src={festival.image}
                  alt={`${festival.name} celebration`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-50" /> {/* Adjusted opacity for better visibility on light background */}
                
                <div className="absolute top-4 right-4 bg-bright-yellow text-gray-900 px-3 py-1 rounded-full text-sm font-bold"> {/* Ensured dark text on bright yellow */}
                  {festival.month}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className={`text-2xl font-bold mb-1 
                    ${festival.name === 'Laoni Festival' ? 'text-green-600' : 
                      (festival.name === 'Aoling Festival' || festival.name === 'Moatsu Festival' || festival.name === 'Hornbill Festival') ? 'text-lime-500' : 'text-gray-900'}`
                  }>
                    {festival.name}
                  </h3>
                  <p className="text-gray-700 text-sm">{festival.tribe}</p> {/* Changed text color to dark */}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FestivalJourneys;
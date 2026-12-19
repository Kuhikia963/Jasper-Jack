import React from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';

const PhotographyTrails = () => {
  const tribes = [
    {
      name: 'Konyak',
      image: 'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/4cae4045af78bffdc292ce03e42dc2df.jpg', // Updated image URL for Konyak
      description: 'Former headhunters with rich warrior traditions'
    },
    {
      name: 'Apatani',
      image: 'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/2a3bd90ce1124ea0ec9c2bdfb747526f.jpg',
      description: 'Known for unique nose plugs and facial tattoos'
    },
    {
      name: 'Nyishi',
      image: 'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/3dd7f9e5225d8f3fcfa42b800c7a49b1.jpg', // Updated image URL for Nyishi
      description: 'Largest tribe with distinctive hornbill headgear'
    },
    {
      name: 'Monpa',
      image: 'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/cdd0678fb935fe3499662bda2ca50af7.jpg', // Updated image URL for Monpa
      description: 'Buddhist tribe with vibrant mask dances'
    },
    {
      name: 'Khasi',
      image: 'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/10022a5e1dc57ba8a3953b511bcb8a3f.jpg', // Updated image URL for Khasi
      description: 'Matrilineal society with living root bridges'
    },
    {
      name: 'Mishing',
      image: 'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/a05dbd8cb22aa399f0ee8d19cf4f72f5.jpg', // Updated image URL for Mishing
      description: 'River dwellers with rich fishing traditions'
    }
  ];

  return (
    <section className="py-20 bg-[#E6F4FF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-electric-purple/20 border border-electric-purple px-4 py-2 rounded-full mb-4">
            <Camera size={20} className="text-electric-purple" />
            <span className="text-electric-purple font-semibold">Photography Trails</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Capture <span className="text-electric-orange">Living Traditions</span>
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Document authentic tribal life through guided photography expeditions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tribes.map((tribe, index) => (
            <motion.div
              key={tribe.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-2xl bg-white border border-cyan-500/20 hover:border-coral transition-all shadow-lg hover:shadow-coral/50"
            >
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={tribe.image}
                  alt={`${tribe.name} tribe member`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent opacity-50" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold mb-2 text-neon-green">
                  {tribe.name} Tribe
                </h3>
                <p className="text-sm text-neon-green">{tribe.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotographyTrails;
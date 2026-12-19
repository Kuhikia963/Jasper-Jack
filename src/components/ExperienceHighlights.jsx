import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Heart } from 'lucide-react';

const ExperienceHighlights = () => {
  const highlights = [
    {
      icon: Award,
      title: 'Expert Local Guides',
      description: 'Native guides with deep cultural knowledge and community connections',
      color: 'electric-orange'
    },
    {
      icon: Users,
      title: 'Small Group Tours',
      description: 'Intimate experiences limited to 8 travelers for authentic interactions',
      color: 'bright-cyan'
    },
    {
      icon: Heart,
      title: 'Community Impact',
      description: '30% of profits support tribal education and heritage preservation',
      color: 'neon-green'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-purple-900/20 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-coral">Our Journeys</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="relative group"
              >
                <div className="bg-slate-800/50 border border-bright-cyan/20 rounded-2xl p-8 hover:border-coral transition-all h-full">
                  <div className={`w-16 h-16 rounded-full bg-${highlight.color}/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon size={32} className={`text-${highlight.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{highlight.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{highlight.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceHighlights;
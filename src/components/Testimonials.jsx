import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      location: 'United Kingdom',
      text: 'The photography trail was life-changing. Meeting the Konyak elders and documenting their stories was an honor I will treasure forever.',
      rating: 5
    },
    {
      name: 'David Chen',
      location: 'Singapore',
      text: 'The motorbike expedition through Arunachal was epic! Our guide\'s knowledge of tribal customs made every village visit meaningful.',
      rating: 5
    },
    {
      name: 'Emma Rodriguez',
      location: 'Spain',
      text: 'Experiencing the Hornbill Festival with local hosts gave me insights no tourist package could offer. Truly authentic!',
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Traveler <span className="text-deep-magenta">Stories</span>
          </h2>
          <p className="text-gray-400 text-lg">What our guests say about their journeys</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-800/50 border border-electric-purple/20 rounded-2xl p-8 hover:border-electric-purple transition-colors"
            >
              <Quote size={40} className="text-coral mb-4" />
              <p className="text-gray-300 mb-6 leading-relaxed">{testimonial.text}</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-semibold">{testimonial.name}</p>
                  <p className="text-gray-500 text-sm">{testimonial.location}</p>
                </div>
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-bright-yellow">★</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
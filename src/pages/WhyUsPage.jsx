import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Award, Heart, Shield, Users, Sparkles, Star, User } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const WhyUsPage = () => {
  const reasons = [
    {
      icon: Award,
      title: 'Expert Local Guides',
      description: 'Our guides are native community members with generations of cultural knowledge and authentic connections.',
      color: 'electric-orange'
    },
    {
      icon: Heart,
      title: 'Frames That Tell Untold Stories',
      description: 'Photograph five to six tribes, thoughtfully arranged to create powerful drama, emotion, authenticity, and visually striking storytelling moments.',
      color: 'coral'
    },
    {
      icon: Users,
      title: 'Ride Beyond the Ordinary',
      description: 'Curated motorbike journeys through tribal cultures, stunning landscapes, local food, and hidden routes',
      color: 'deep-magenta'
    },
    {
      icon: Sparkles,
      title: 'Celebrate the Unseen',
      description: 'Travel to hidden, non-commercial festivals, experiencing pristine traditions, authentic rituals, local communities, and culture untouched by mass tourism.',
      color: 'neon-green'
    }
  ];

  const reviews = [
    {
      name: "Rahul Sharma",
      location: "Mumbai, India",
      rating: 5,
      comment: "Absolutely incredible experience! The guides were so knowledgeable about the Naga tribes. Every detail was taken care of perfectly."
    },
    {
      name: "James Anderson",
      location: "London, UK",
      rating: 5,
      comment: "A once in a lifetime journey. The Hornbill festival was vibrant and well organized. I've never seen such authentic culture preservation."
    },
    {
      name: "Priya Patel",
      location: "Gujarat, India",
      rating: 4,
      comment: "Great trip, very authentic. The roads were a bit rough in some parts, but it was definitely part of the adventure. Highly recommended."
    },
    {
      name: "Sarah Williams",
      location: "Manchester, UK",
      rating: 4,
      comment: "Fascinating culture. Accommodation was basic but clean, exactly as described for a tribal homestay. Would recommend for adventurous travelers."
    },
    {
      name: "Amit Singh",
      location: "Delhi, India",
      rating: 4,
      comment: "Loved the photography trail. The lighting and subjects were amazing. Wish we had just a little more time in Ziro valley to explore freely."
    },
    {
      name: "Oliver Brown",
      location: "Bristol, UK",
      rating: 3,
      comment: "Beautiful landscapes and friendly people, but the travel times between villages were much longer than I expected. Prepare for long drives."
    },
    {
      name: "Sneha Gupta",
      location: "Bangalore, India",
      rating: 3,
      comment: "Good experience overall and unique culture, but the food options were quite limited for vegetarians in the more remote border areas."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Why Choose Us - Tribal Heritage Travel Coach</title>
        <meta name="description" content="Discover why travelers choose our ethical, authentic, and transformative tribal heritage experiences in Northeast India." />
      </Helmet>
      <div className="min-h-screen bg-slate-50">
        <Navigation />
        <div className="pt-24 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
                Why Choose <span className="text-electric-purple">Us</span>
              </h1>
              <p className="text-gray-700 text-lg max-w-2xl mx-auto">
                We're committed to ethical, authentic, and transformative tribal heritage experiences
              </p>
            </motion.div>

            {/* Client Reviews Section */}
            <div className="pt-8 mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Client Reviews</h2>
                <p className="text-gray-600 text-lg">Hear from travelers who have journeyed with us</p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reviews.map((review, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center space-x-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={18}
                          className={`${
                            i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-gray-700 mb-6 italic leading-relaxed">"{review.comment}"</p>
                    <div className="flex items-center space-x-3 border-t border-gray-100 pt-4">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{review.name}</p>
                        <p className="text-gray-500 text-xs">{review.location}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {reasons.map((reason, index) => {
                const Icon = reason.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white border border-electric-purple/20 rounded-2xl p-8 hover:border-bright-pink transition-all shadow-sm hover:shadow-md"
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`w-16 h-16 rounded-full bg-${reason.color}/20 flex items-center justify-center flex-shrink-0`}>
                        <Icon size={32} className={`text-${reason.color}`} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">{reason.title}</h3>
                        <p className="text-gray-700 leading-relaxed">{reason.description}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-r from-electric-orange/5 to-deep-magenta/5 border border-coral/30 rounded-2xl p-12 text-center mb-20"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Promise</h2>
              <p className="text-gray-700 text-lg max-w-3xl mx-auto leading-relaxed">
                Every journey is crafted with deep respect for tribal autonomy, cultural sensitivity, and environmental stewardship.
                We believe in travel that enriches both visitors and host communities, creating lasting positive impact while preserving
                the authentic heritage and traditions of Northeast India's indigenous peoples.
              </p>
            </motion.div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default WhyUsPage;
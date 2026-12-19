import React from 'react';
import { motion } from 'framer-motion';
import { Umbrella } from 'lucide-react'; // Changed icon from Palmtree to Umbrella

const FloatingTripInfoButton = () => {
  const jotformLink = "https://form.jotform.com/260201173841446";

  return (
    <motion.a
      href={jotformLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 left-8 z-50 group cursor-pointer" // Changed to <a> tag
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Open Trip Information Form"
    >
      <div className="relative">
        <motion.div
          className="absolute inset-0 bg-bright-yellow rounded-full"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.7, 0, 0.7]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1 // Offset pulse slightly from the call button
          }}
        />
        <div className="relative bg-bright-yellow w-16 h-16 rounded-full flex items-center justify-center shadow-lg shadow-bright-yellow/50">
          <Umbrella size={28} className="text-gray-900" /> {/* Updated icon */}
        </div>
      </div>
    </motion.a>
  );
};

export default FloatingTripInfoButton;
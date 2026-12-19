import React from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
// The useToast import is no longer needed as the toast notification is being replaced by a direct link
// import { useToast } from '@/components/ui/use-toast'; 

const FloatingCallButton = () => {
  // The useToast hook is no longer needed
  // const { toast } = useToast();

  const handleCall = () => {
    // Open the Google Calendar scheduling link in a new tab
    window.open('https://calendar.app.google/huRm4peq3a7nYKe99', '_blank');
  };

  return (
    <motion.button
      onClick={handleCall}
      className="fixed bottom-8 right-8 z-50 group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <div className="relative">
        <motion.div
          className="absolute inset-0 bg-bright-yellow rounded-full" // Changed pulsating effect background to bright yellow
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.7, 0, 0.7]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <div className="relative bg-bright-yellow w-16 h-16 rounded-full flex items-center justify-center shadow-lg shadow-bright-yellow/50"> {/* Changed background to bright yellow and shadow */}
          <Phone size={28} className="text-gray-900" fill="currentColor" /> {/* Changed text color to gray-900 for contrast */}
        </div>
      </div>
    </motion.button>
  );
};

export default FloatingCallButton;
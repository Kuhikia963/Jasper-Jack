import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Shuffle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const INITIAL_IMAGES = [
  {
    url: "https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/2a841ef36051634a2a20bda64189f70a.jpg",
    alt: "Tribal warriors in traditional attire"
  },
  {
    url: "https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/263da477bebb978ff9a8afbf745c7e73.jpg",
    alt: "Elephants in lush green forest"
  },
  {
    url: "https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/0a64958254e27b5157d8949210f21b29.jpg",
    alt: "Tribal children drinking water"
  },
  {
    url: "https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/9d6d7717c0f661a870108b258a2d1494.jpg",
    alt: "Tribal community gathering around fire"
  },
  {
    url: "https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/34ebf9da16f6844f7550df1830bb38a6.jpg",
    alt: "Tribal women in traditional attire at a cultural festival"
  }
];

const HeroSection = () => {
  const [images, setImages] = useState(INITIAL_IMAGES);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [images.length]);

  const handleShuffle = useCallback(() => {
    setImages(prev => {
      const newImages = [...prev];
      for (let i = newImages.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newImages[i], newImages[j]] = [newImages[j], newImages[i]];
      }
      return newImages;
    });
    setCurrentIndex(0);
  }, []);

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-slate-900">
      {/* Background Carousel */}
      <div className="absolute inset-0 bg-slate-900">
        <AnimatePresence mode="popLayout">
          <motion.img 
            key={images[currentIndex].url}
            src={images[currentIndex].url}
            alt={images[currentIndex].alt}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        {/* Overlay gradient to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/40 to-slate-900/90 pointer-events-none" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center min-h-[calc(100vh-64px)] pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8 w-full"
        >
          <h1 className="text-5xl md:text-7xl font-bold drop-shadow-lg">
            <span className="bg-gradient-to-r from-electric-orange via-bright-pink to-bright-cyan bg-clip-text text-transparent">
              Discover Tribal Heritage
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto drop-shadow-md font-medium">
            "See them before they are gone - Tribal Trails"
          </p>

          <Dialog>
            <DialogTrigger asChild>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center space-x-3 bg-bright-yellow px-8 py-4 rounded-full text-gray-900 font-semibold text-lg shadow-lg shadow-bright-yellow/50 hover:shadow-xl hover:shadow-bright-yellow/70 transition-all cursor-pointer"
              >
                <Play size={24} fill="currentColor" />
                <span>Watch Heritage Story</span>
              </motion.button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[900px] p-0 bg-black border-slate-800 overflow-hidden">
              <div className="aspect-video w-full relative">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/wo8Hla3noLE?autoplay=1"
                  title="Tribal Heritage Story"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            </DialogContent>
          </Dialog>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-4xl mx-auto">
            {[
              { number: '15+', label: 'Tribes' },
              { number: '100+', label: 'Adventures' },
              { number: '500+', label: 'Travelers' },
              { number: '50+', label: 'Festivals' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * index }}
                className="bg-slate-900/60 backdrop-blur-md border border-cyan-500/30 rounded-lg p-4 shadow-lg hover:border-cyan-500/60 transition-colors"
              >
                <div className="text-3xl font-bold text-neon-green">{stat.number}</div>
                <div className="text-gray-200 text-sm font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Carousel Controls */}
          <div className="flex flex-col items-center space-y-4 pt-4">
            <div className="flex items-center space-x-2 bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={cn(
                    "h-2.5 rounded-full transition-all duration-300",
                    index === currentIndex 
                      ? "w-8 bg-bright-cyan shadow-[0_0_8px_rgba(34,211,238,0.6)]" 
                      : "w-2.5 bg-white/40 hover:bg-white/70"
                  )}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
              
              <div className="w-px h-4 bg-white/20 mx-2" />
              
              <button
                onClick={handleShuffle}
                className="text-white/70 hover:text-bright-cyan transition-colors p-1"
                title="Shuffle Images"
              >
                <Shuffle size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
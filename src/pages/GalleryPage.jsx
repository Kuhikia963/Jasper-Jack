import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const GalleryPage = () => {
  const images = [
    'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/f01790f1c5abdac021f91aeb389cecce.jpg',
    'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/67150002a5889a62c559d2e7bad57f32.jpg',
    'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/c772bd5d7e63842858eb3a79a8267bc5.jpg',
    'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/a8a90be8a9b41d4c7b6926655cfeb3d3.jpg',
    'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/26e79b3f32b7057ec3c96af400385188.jpg',
    'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/ecc7acaccca209aaea41bd036bf97ec4.jpg',
    'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/eed0855576a481c2e0dcaa7e3ec6cba2.jpg',
    'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/f235182b199c45b5b1e7c5965f43445e.jpg',
    'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/2f031fb7ad58b072fd67edb74eab39f5.jpg',
    'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/2bc928177321aabe1438f39c46534df9.jpg',
    'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/4ca98936981148292e0ebad6bef9212f.jpg',
    'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/4046c518363db5fa83bf1eeb7b6fe823.jpg'
  ];

  return (
    <>
      <Helmet>
        <title>Gallery - Tribal Heritage Travel Coach</title>
        <meta name="description" content="Explore stunning photography of Northeast India's tribal communities, festivals, and cultural heritage." />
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
                Photo <span className="text-electric-orange">Gallery</span>
              </h1>
              <p className="text-gray-700 text-lg">Captured moments from our tribal heritage journeys</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {images.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative h-80 rounded-xl overflow-hidden cursor-pointer group"
                >
                  <img 
                    src={image}
                    alt={`Tribal heritage photograph ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default GalleryPage;
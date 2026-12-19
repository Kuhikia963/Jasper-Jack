import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const StateSection = ({ name, description, highlights, imageAlt, imageUrl, reversed, buttonLink, compact }) => {
  return (
    <div className={`flex flex-col ${reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 py-20`}>
      <motion.div 
        initial={{ opacity: 0, x: reversed ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full lg:w-1/2"
      >
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-cyan-500/20 group">
          <div className="aspect-[4/3] w-full">
            {/* The image is now set as a background to maintain the gradient overlay effectively */}
            <div 
              className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
              style={{ 
                backgroundImage: `url(${imageUrl})`,
                // Ensure proper sizing and positioning for background image
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
              role="img"
              aria-label={imageAlt}
            />
          </div>
          {/* Gradient overlay is properly layered on top */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <div className="flex items-center space-x-2 text-bright-cyan mb-2">
              <MapPin size={20} />
              <span className="font-semibold tracking-wider uppercase">{name}</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: reversed ? -50 : 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="w-full lg:w-1/2 space-y-6"
      >
        <h2 className={`${compact ? 'text-3xl' : 'text-4xl'} font-bold text-white mb-4`}>
          Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-orange to-bright-yellow">{name}</span>
        </h2>
        {/* Adjusted text size for description to text-sm when compact is true */}
        <p className={`${compact ? 'text-sm' : 'text-lg'} text-gray-300 leading-relaxed`}>
          {description}
        </p>
        
        <div>
          {/* Adjusted text size for highlights heading to text-base when compact is true */}
          <h3 className={`${compact ? 'text-base' : 'text-xl'} font-semibold text-bright-cyan mb-3`}>Key Experiences</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {highlights.map((item, idx) => (
              // Adjusted text size for highlight items to text-sm when compact is true
              <li key={idx} className={`${compact ? 'text-sm' : 'text-base'} flex items-center space-x-2 text-gray-400`}>
                <div className="w-2 h-2 rounded-full bg-electric-orange" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {buttonLink ? (
          <Button asChild className="mt-6 bg-transparent border border-bright-cyan text-bright-cyan hover:bg-bright-cyan hover:text-slate-900 transition-all">
            <a href={buttonLink} target="_blank" rel="noopener noreferrer">
              View Itineraries <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        ) : (
          <Button onClick={() => alert("🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀")} className="mt-6 bg-transparent border border-bright-cyan text-bright-cyan hover:bg-bright-cyan hover:text-slate-900 transition-all">
            View Itineraries <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </motion.div>
    </div>
  );
};

const TribalExpeditionsPage = () => {
  const states = [
    {
      name: "Arunachal Pradesh",
      description: "Known as the Land of Dawn-Lit Mountains, Arunachal is home to 26 major tribes and over 100 sub-tribes. From the Buddhist Monpas in Tawang to the Apatanis in Ziro Valley, experience a cultural tapestry unlike anywhere else.",
      highlights: ["Ziro Festival of Music", "Apatani Face Tattoos", "Tawang Monastery", "Namdapha National Park"],
      imageAlt: "Elderly tribal woman in traditional magenta clothing with embroidered patterns and beaded necklaces",
      imageUrl: "https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/790b1c25a745c0072779619a1482c8c9.jpg",
      buttonLink: "https://drive.google.com/file/d/12udnGfQLxRAQl0l4CVYtvXN66PDvoiMz/view?usp=drivesdk" 
    },
    {
      name: "Nagaland",
      description: "The Land of Festivals, Nagaland is famous for its warrior history and the spectacular Hornbill Festival. Encounter the Konyak headhunters, witness the vibrant shawls of the Ao tribe, and immerse yourselves in community morungs.",
      highlights: ["Hornbill Festival", "Konyak Headhunters", "Dzukou Valley Trek", "Traditional Weaving"],
      imageAlt: "Woman in traditional blue attire with colorful beaded necklaces and traditional jewelry smiling against a textured stone wall background",
      imageUrl: "https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/19542e455ff5621733e66fd92e77952f.jpg",
      buttonLink: "https://drive.google.com/file/d/13LAxk7_5-BFxpncmgUOAaGD42F2XTdpO/view?usp=drivesdk",
      compact: true 
    },
    {
      name: "Meghalaya",
      description: "The Abode of Clouds offers a unique matrilineal society among the Khasis and Garos. Walk on living root bridges, explore the cleanest village in Asia, and witness the Shad Suk Mynsiem dance festival.",
      highlights: ["Living Root Bridges", "Mawlynnong Village", "Dawki River", "Nongkrem Dance Festival"],
      imageAlt: "Double decker living root bridge in the rainforest of Meghalaya",
      imageUrl: "https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/39cba3600fd1b48dd0ac72b55089cb25.jpg",
      buttonLink: "https://drive.google.com/file/d/13tJO0K6RrVrDtvNewnzVzNN8OWsc-k2F/view?usp=drivesdk",
      compact: true 
    },
    {
      name: "Manipur",
      description: "The Jewel of India, Manipur boasts a rich history of classical dance, martial arts, and the floating Loktak Lake. Explore the traditions of the Meitei people and the hill tribes that coexist in this verdant valley.",
      highlights: ["Loktak Floating Lake", "Raas Leela Dance", "Kangla Fort", "Ima Keithel Market"],
      imageAlt: "Bright orange Crocosmia flowers with dew drops, lush green leaves, and misty green hills under a cloudy sky",
      imageUrl: "https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/f2f32c48bdb3509d389938dd999f5a4a.jpg", 
      buttonLink: null,
      compact: true 
    },
    {
      name: "Mizoram",
      description: "The Land of the Hill People, Mizoram is characterized by its dramatic landscape and the hospitable Mizo community. Experience the rhythmic Cheraw (Bamboo Dance) and the serene Blue Mountain.",
      highlights: ["Cheraw Bamboo Dance", "Phawngpui Blue Mountain", "Chapchar Kut Festival", "Traditional Handloom"],
      imageAlt: "Mizoram landscape with vibrant green rice fields, small house, lush vegetation, and hillside town",
      imageUrl: "https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/4846a5e3a3170181647dac6d30503059.jpg",
      buttonLink: null,
      compact: true 
    },
    {
      name: "Tripura",
      description: "A melting pot of culture, Tripura houses the magnificent Ujjayanta Palace and the rock carvings of Unakoti. Discover the Reang and Tripuri tribes known for their unique Hojagiri dance and bamboo craftsmanship.",
      highlights: ["Unakoti Rock Carvings", "Ujjayanta Palace", "Neermahal Water Palace", "Hojagiri Dance"],
      imageAlt: "Two men in colorful traditional clothing working with large blue fishing nets", 
      imageUrl: "https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/97c8428771d5e526be79063f9027fd41.jpg",
      buttonLink: null,
      compact: true 
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-bright-cyan selection:text-slate-900">
      <Helmet>
        <title>Tribal Expeditions - Explore Northeast India</title>
        <meta name="description" content="Detailed expeditions to Arunachal Pradesh, Nagaland, Meghalaya, Manipur, Mizoram, and Tripura to witness indigenous tribal heritage." />
      </Helmet>
      
      <Navigation />
      
      <main className="pt-24 pb-12">
        {/* Hero Header */}
        <section className="relative px-4 sm:px-6 lg:px-8 mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Expeditions Across the <br />
              <span className="bg-gradient-to-r from-electric-orange via-bright-pink to-bright-cyan bg-clip-text text-transparent">
                Seven Sisters
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
              Embark on a journey through the distinct landscapes and cultures of Northeast India. 
              Each state offers a unique window into tribal antiquity and modern indigenous life.
            </p>
          </motion.div>
        </section>

        {/* State Sections */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {states.map((state, index) => {
            const isNagaland = state.name === "Nagaland";
            const isMeghalaya = state.name === "Meghalaya";
            const isManipur = state.name === "Manipur";
            const isMizoram = state.name === "Mizoram";
            const isTripura = state.name === "Tripura"; // Identify Tripura

            // Default: true for odd indices (image right, text left), false for even (image left, text right)
            let reversed = index % 2 !== 0; 

            if (isNagaland || isMeghalaya || isManipur || isMizoram) {
              reversed = false; // These states always have image on left, text on right
            } else if (isTripura) {
              // To shift Tripura text content to the right, we ensure reversed is false,
              // which positions the image on the left and text on the right.
              reversed = false; 
            }

            return (
              <StateSection 
                key={state.name} 
                {...state} 
                reversed={reversed} 
              />
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TribalExpeditionsPage;
import React from 'react';
import { motion } from 'framer-motion';
import { MapPinned, ArrowRight } from 'lucide-react'; // Import ArrowRight icon
import { Button } from '@/components/ui/button'; // Import Button component

const TribalExpeditions = () => {
  const expeditions = [
    {
      name: 'Astounding Arunachal',
      image: 'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/c0de5e280208f229855f99186afbc4ca.jpg',
      description: 'Explore the remote tribes of Arunachal Pradesh, including Apatani and Nyishi communities.',
      duration: '10 Days',
      itineraryLink: null // No link for this one
    },
    {
      name: 'Uncontested Nagaland',
      image: 'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/ae8e36cb584397b3c3ef500464405177.jpg',
      description: 'Journey through Nagaland to meet Konyak, Ao, and Angami tribes, and witness their unique traditions.',
      duration: '8 Days',
      itineraryLink: null // No link for this one
    },
    {
      name: 'Majestic Meghalaya',
      image: 'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/39cba3600fd1b48dd0ac72b55089cb25.jpg',
      description: 'Discover the Khasi and Garo tribes amidst the lush landscapes and living root bridges of Meghalaya.',
      duration: '7 Days',
      itineraryLink: null // Removed Google Drive link for Meghalaya
    },
    {
      name: 'Awesome Assam',
      image: 'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/eed0855576a481c2e0dcaa7e3ec6cba2.jpg',
      description: 'Experience the Mishing and Bodo tribes residing along the mighty Brahmaputra River in Assam.',
      duration: '6 Days',
      itineraryLink: null // No link for this one
    },
    {
      name: 'Mythical Manipur', // Updated text to "Mythical Manipur"
      image: 'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/19dace60659864b86a2afbfaac1dc9be.jpg', // Loktak Lake image URL
      description: 'Immerse yourself in the rich culture of Meitei, Kuki, and Naga tribes, known for their classical dance and martial arts.',
      duration: '7 Days',
      itineraryLink: null 
    },
    {
      name: 'Mystical Mizoram',
      image: 'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/7c8b9c9246f75eb8c1ff967ecd70c8b7.jpg', 
      description: 'Explore the rolling hills of Mizoram and meet the Mizo people, known for their close-knit community life and bamboo dances.',
      duration: '6 Days',
      itineraryLink: null // No link for this one
    },
    {
      name: 'Pristine Tripura',
      image: 'https://horizons-cdn.hostinger.com/caee6b3a-149e-405f-a934-94d24ecc5a9d/96f3bcd839763928fabf99d04e72ba73.jpg',
      description: 'Discover the heritage of Tripuri tribes, their unique handloom traditions, and ancient royal history.',
      duration: '5 Days',
      itineraryLink: null // No link for this one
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
          <div className="inline-flex items-center space-x-2 bg-cyan-600/10 border border-cyan-600 px-4 py-2 rounded-full mb-4">
            <MapPinned size={20} className="text-cyan-700" />
            <span className="text-cyan-700 font-semibold">Tribal Expeditions</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Journey into <span className="text-cyan-700">Indigenous Worlds</span>
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Deep cultural immersion tours to the heart of Northeast India's tribal lands
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {expeditions.map((expedition, index) => (
            <motion.div
              key={expedition.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-2xl bg-white border border-cyan-600/20 hover:border-green-600/50 transition-all shadow-lg hover:shadow-green-600/50"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={expedition.image}
                  alt={expedition.name === 'Mythical Manipur' 
                    ? 'Loktak Lake with traditional wooden boats, local people, lush green reeds and vegetation, serene landscape with water and distant buildings' 
                    : expedition.name === 'Mystical Mizoram'
                    ? 'Small red and white house in green fields with rolling hills and cloudy sky in Mizoram'
                    : expedition.name
                  } 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent opacity-50" />
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{expedition.name}</h3>
                <p className="text-gray-700 text-sm mb-4">{expedition.description}</p>
                <div className="flex items-center text-green-700 font-medium mb-4">
                  <MapPinned size={16} className="mr-2" />
                  <span>{expedition.duration}</span>
                </div>
                {expedition.itineraryLink && (
                  <Button
                    asChild
                    className="w-full bg-deep-magenta text-white hover:bg-deep-magenta/90 transition-colors"
                  >
                    <a href={expedition.itineraryLink} target="_blank" rel="noopener noreferrer">
                      View Itinerary <ArrowRight size={16} className="ml-2" />
                    </a>
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TribalExpeditions;
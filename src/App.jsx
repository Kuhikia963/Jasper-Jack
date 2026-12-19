import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import HomePage from '@/pages/HomePage';
import GalleryPage from '@/pages/GalleryPage';
import ServicesPage from '@/pages/ServicesPage';
import WhyUsPage from '@/pages/WhyUsPage';
import ContactUsPage from '@/pages/ContactUsPage';
import TribalExpeditionsPage from '@/pages/TribalExpeditionsPage';
import { Toaster } from '@/components/ui/toaster';
import FloatingCallButton from '@/components/FloatingCallButton';
import FloatingTripInfoButton from '@/components/FloatingTripInfoButton';

function App() {
  return (
    <Router>
      <Helmet>
        <title>Tribal Heritage Travel Coach - Explore Northeast India</title>
        <meta name="description" content="Experience authentic tribal heritage through photography trails, expeditions, motorbike tours, and festival journeys across Northeast India's indigenous communities." />
      </Helmet>
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tribal-expeditions" element={<TribalExpeditionsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/why-us" element={<WhyUsPage />} />
        <Route path="/contact" element={<ContactUsPage />} />
      </Routes>

      {/* Global Floating Buttons */}
      <FloatingCallButton />
      <FloatingTripInfoButton />
      
      <Toaster />
    </Router>
  );
}

export default App;
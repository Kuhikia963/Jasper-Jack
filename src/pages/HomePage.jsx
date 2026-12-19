import React from 'react';
import { Helmet } from 'react-helmet';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import PhotographyTrails from '@/components/PhotographyTrails';
import TribalExpeditions from '@/components/TribalExpeditions';
import MotorbikeTours from '@/components/MotorbikeTours';
import FestivalJourneys from '@/components/FestivalJourneys';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Home - Tribal Heritage Travel Coach</title>
        <meta name="description" content="Discover authentic tribal experiences in Northeast India through photography trails, expeditions, and cultural journeys." />
      </Helmet>
      <div className="min-h-screen bg-primary-bg-color text-gray-900">
        <Navigation />
        <HeroSection />
        <PhotographyTrails />
        <TribalExpeditions />
        <MotorbikeTours />
        <FestivalJourneys />
        <Testimonials />
        <Footer />
      </div>
    </>
  );
};

export default HomePage;
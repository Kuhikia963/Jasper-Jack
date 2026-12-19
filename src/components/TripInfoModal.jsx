import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Calendar, MapPin, Backpack, Camera } from 'lucide-react';

const InfoSection = ({ icon: Icon, title, items }) => (
  <div className="mb-6">
    <div className="flex items-center gap-2 mb-3">
      <div className="p-2 bg-bright-yellow/10 rounded-lg">
        <Icon className="w-5 h-5 text-electric-orange" />
      </div>
      <h3 className="font-bold text-gray-900">{title}</h3>
    </div>
    <ul className="space-y-2">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-bright-cyan flex-shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const TripInfoModal = ({ isOpen, onClose }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-hidden flex flex-col bg-white">
        <DialogHeader className="pb-4 border-b">
          <DialogTitle className="text-2xl font-bold text-gray-900">
            Northeast India <span className="text-electric-orange">Travel Guide</span>
          </DialogTitle>
          <DialogDescription>
            Essential information for your tribal heritage journey
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 overflow-y-auto pr-2 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InfoSection 
              icon={Calendar}
              title="Best Time to Visit"
              items={[
                "Oct - Apr: Best weather for general travel",
                "Dec: Hornbill Festival (Nagaland)",
                "Sep: Ziro Festival of Music (Arunachal)",
                "Nov: Wangala Festival (Meghalaya)",
                "Apr: Aoling Festival (Nagaland)"
              ]}
            />
            
            <InfoSection 
              icon={MapPin}
              title="Popular Destinations"
              items={[
                "Ziro Valley - Apatani cultural landscape",
                "Mon District - Konyak headhunters",
                "Kaziranga - One-horned rhinos",
                "Majuli - World's largest river island",
                "Cherrapunji - Living root bridges"
              ]}
            />
            
            <InfoSection 
              icon={Backpack}
              title="Travel Essentials"
              items={[
                "Inner Line Permit (ILP) required for most states",
                "Light woolens for evenings, heavy for winter",
                "Good hiking shoes are a must",
                "BSNL/Jio networks work best in remote areas",
                "Carry cash (ATMs are scarce in villages)"
              ]}
            />

            <InfoSection 
              icon={Camera}
              title="Photography Tips"
              items={[
                "Always ask permission before clicking portraits",
                "Carry extra batteries (electricity can be scarce)",
                "Respect sacred sites and rituals",
                "Morning light in the hills is magical",
                "Bring a wide lens for landscapes"
              ]}
            />
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
            <h4 className="font-semibold text-gray-900 mb-2">Need a Custom Itinerary?</h4>
            <p className="text-sm text-gray-600">
              Every tribe has a unique story. We specialize in crafting bespoke journeys that take you deep into the heart of these cultures.
              Use the call button to speak with our experts directly.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TripInfoModal;
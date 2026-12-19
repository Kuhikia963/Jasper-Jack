import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <span className="text-2xl font-bold bg-gradient-to-r from-electric-orange via-deep-magenta to-bright-cyan bg-clip-text text-transparent">
              Tribal Heritage
            </span>
            <p className="text-gray-400 mt-4 text-sm">
              Authentic cultural experiences with Northeast India's indigenous tribes
            </p>
          </div>

          <div>
            <span className="text-white font-semibold mb-4 block">Quick Links</span>
            <div className="space-y-2">
              {[
                { name: 'Home', path: '/' },
                { name: 'Tribal Expeditions', path: '/tribal-expeditions' },
                { name: 'Gallery', path: '/gallery' },
                { name: 'Services', path: '/services' },
                { name: 'Why Us', path: '/why-us' },
                { name: 'Contact Us', path: '/contact' }
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="block text-gray-400 hover:text-coral transition-colors text-sm"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <span className="text-white font-semibold mb-4 block">Contact Info</span>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2 text-gray-400">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Guwahati, Assam, India</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <Phone size={16} />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <Mail size={16} />
                <span>hello@tribalheritage.com</span>
              </div>
            </div>
          </div>

          <div>
            <span className="text-white font-semibold mb-4 block">Follow Us</span>
            <div className="flex space-x-4">
              {[
                { Icon: Facebook, color: 'bright-cyan' },
                { Icon: Instagram, color: 'bright-pink' },
                { Icon: Twitter, color: 'electric-orange' }
              ].map(({ Icon, color }, index) => (
                <button
                  key={index}
                  className={`w-10 h-10 rounded-full bg-slate-800 hover:bg-${color}/20 flex items-center justify-center transition-colors group`}
                >
                  <Icon size={20} className={`text-gray-400 group-hover:text-${color} transition-colors`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © 2025 Tribal Heritage Travel Coach. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
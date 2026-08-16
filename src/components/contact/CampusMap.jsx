// src/components/contact/CampusMap.jsx
import React, { useState } from 'react';
import { 
  MapPin, Phone, Mail, Clock, Maximize2, Minimize2, 
  Navigation, ExternalLink, Building, Compass 
} from 'lucide-react';
import { campusAddress, mainOffice } from '../../data/contactData';

export default function CampusMap() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    document.body.style.overflow = !isFullscreen ? 'hidden' : '';
  };

  const openInGoogleMaps = () => {
    // ============================================
    // CHANGED: Mariam Shewito Campus → Fasil Campus, University of Gondar
    // ============================================
    const query = encodeURIComponent(`Fasil Campus, University of Gondar, Gondar, Ethiopia`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  // ============================================
  // CHANGED: Updated address in location details
  // ============================================
  const locationDetails = [
    { icon: MapPin, label: 'Address', value: `Fasil Campus, University of Gondar, Gondar` },
    { icon: Phone, label: 'Phone', value: mainOffice.phone, link: `tel:${mainOffice.phone}` },
    { icon: Mail, label: 'Email', value: mainOffice.email, link: `mailto:${mainOffice.email}` },
    { icon: Clock, label: 'Hours', value: '8:00 AM - 5:00 PM', sub: 'Mon - Fri' },
  ];

  return (
    <div className={`bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden transition-all duration-300 ${
      isFullscreen ? 'fixed inset-4 z-50 shadow-2xl' : 'hover:shadow-xl'
    }`}>
      {/* Map Container */}
      <div className="relative w-full h-[280px] md:h-[320px] bg-gray-100">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.168450539102!2d37.4593!3d12.6074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDM2JzI2LjYiTiAzN8KwMjcnMzMuNSJF!5e0!3m2!1sen!2set!4v1647100000000!5m2!1sen!2set"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          title="Campus Map"
          className="w-full h-full"
        />

        {/* Controls */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            onClick={toggleFullscreen}
            className="bg-white/95 backdrop-blur-sm p-2 rounded-lg shadow-md hover:shadow-lg transition hover:scale-105"
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? <Minimize2 size={18} className="text-[#0F4C81]" /> : <Maximize2 size={18} className="text-[#0F4C81]" />}
          </button>
        </div>

        {/* Map Badge */}
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md flex items-center gap-2">
          <Compass size={14} className="text-[#0F4C81]" />
          <span className="text-xs font-medium text-gray-700">Satellite</span>
        </div>

        {/* ============================================
            CHANGED: Updated Address Overlay
            ============================================ */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent p-4">
          <div className="flex items-center gap-3 text-white">
            <div className="w-10 h-10 rounded-lg bg-[#0F4C81]/90 backdrop-blur flex items-center justify-center flex-shrink-0">
              <Building size={18} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-sm">Institute of Technology</h4>
              {/* CHANGED: Mariam Shewito Campus → Fasil Campus, University of Gondar */}
              <p className="text-white/80 text-xs truncate">Fasil Campus, University of Gondar, Gondar</p>
            </div>
            <button
              onClick={openInGoogleMaps}
              className="bg-white/20 hover:bg-white/30 backdrop-blur px-3 py-1.5 rounded-lg text-white text-xs font-medium transition flex items-center gap-1.5 flex-shrink-0"
            >
              <Navigation size={14} /> <span className="hidden sm:inline">Directions</span>
            </button>
          </div>
        </div>
      </div>

      {/* Info Footer */}
      <div className="px-4 py-3 border-t border-gray-100">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {locationDetails.map(({ icon: Icon, label, value, link, sub }, index) => (
            <div key={index} className="flex items-start gap-2">
              <Icon size={14} className="text-[#0F4C81] mt-0.5 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] text-gray-400 uppercase tracking-wider">{label}</p>
                {link ? (
                  <a href={link} className="text-xs font-medium text-gray-700 hover:text-[#0F4C81] hover:underline truncate block">
                    {value}
                  </a>
                ) : (
                  <>
                    <p className="text-xs font-medium text-gray-800 truncate">{value}</p>
                    {sub && <p className="text-[10px] text-gray-400">{sub}</p>}
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
          {/* CHANGED: Updated city name */}
          <span className="text-xs text-gray-400 flex items-center gap-1">
            <MapPin size={12} className="text-[#0F4C81]" /> Gondar, Ethiopia
          </span>
          <button
            onClick={openInGoogleMaps}
            className="text-xs font-medium text-[#0F4C81] hover:underline flex items-center gap-1 transition"
          >
            View in Maps <ExternalLink size={12} />
          </button>
        </div>
      </div>

      {/* Fullscreen Backdrop */}
      {isFullscreen && (
        <div className="fixed inset-0 bg-black/20 z-40" onClick={toggleFullscreen} />
      )}
    </div>
  );
}
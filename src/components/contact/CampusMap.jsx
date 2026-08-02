import React, { useState, useRef, useEffect } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Maximize2,
  Minimize2,
  Navigation,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Info,
  Star,
  Building,
  Compass,
  Share2,
  Copy,
  Check
} from 'lucide-react';
import { campusAddress, mainOffice } from '../../data/contactData';

export default function CampusMap() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const mapRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Simulate map loading
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    if (!isFullscreen) {
      // Scroll to map when entering fullscreen
      setTimeout(() => {
        containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  };

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const copyAddress = async () => {
    const address = `${campusAddress.street}, ${campusAddress.city}, ${campusAddress.country}`;
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = address;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const openInGoogleMaps = () => {
    const query = encodeURIComponent(`${campusAddress.street}, ${campusAddress.city}, ${campusAddress.country}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  const quickActions = [
    {
      icon: Navigation,
      label: 'Directions',
      onClick: openInGoogleMaps,
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Copy,
      label: copied ? 'Copied!' : 'Copy Address',
      onClick: copyAddress,
      color: 'from-green-500 to-green-600',
      isCopied: copied
    },
    {
      icon: Share2,
      label: 'Share',
      onClick: () => {
        if (navigator.share) {
          navigator.share({
            title: 'Institute of Technology - Campus Location',
            text: `${campusAddress.street}, ${campusAddress.city}, ${campusAddress.country}`,
            url: window.location.href
          }).catch(() => {});
        } else {
          copyAddress();
        }
      },
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const locationDetails = [
    {
      icon: MapPin,
      label: 'Address',
      value: `${campusAddress.street}, ${campusAddress.city}`,
      fullValue: `${campusAddress.street}, ${campusAddress.city}, ${campusAddress.country}`
    },
    {
      icon: Phone,
      label: 'Phone',
      value: mainOffice.phone,
      link: `tel:${mainOffice.phone}`
    },
    {
      icon: Mail,
      label: 'Email',
      value: mainOffice.email,
      link: `mailto:${mainOffice.email}`
    },
    {
      icon: Clock,
      label: 'Office Hours',
      value: '8:00 AM - 5:00 PM',
      subValue: 'Monday - Friday'
    }
  ];

  return (
    <div 
      ref={containerRef}
      className={`bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-500 ${
        isFullscreen ? 'fixed inset-4 z-50 shadow-2xl' : 'hover:shadow-2xl'
      }`}
    >
      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-gray-100 z-10 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 border-4 border-[#003366] border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-500 text-sm font-medium">Loading Map...</p>
          </div>
        </div>
      )}

      {/* Map Container */}
      <div className="relative w-full bg-gray-100" style={{ height: isExpanded ? '500px' : '320px' }}>
        <iframe
          ref={mapRef}
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.168450539102!2d37.4593!3d12.6074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDM2JzI2LjYiTiAzN8KwMjcnMzMuNSJF!5e0!3m2!1sen!2set!4v1647100000000!5m2!1sen!2set"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Institute of Technology Campus Map"
          className={`transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
          onLoad={() => setIsLoading(false)}
        />

        {/* Map Controls - Top Right */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button
            onClick={toggleExpanded}
            className="bg-white/95 backdrop-blur-sm p-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
            aria-label={isExpanded ? 'Collapse map' : 'Expand map'}
          >
            {isExpanded ? (
              <ChevronUp size={18} className="text-[#003366] group-hover:scale-110 transition" />
            ) : (
              <ChevronDown size={18} className="text-[#003366] group-hover:scale-110 transition" />
            )}
          </button>
          <button
            onClick={toggleFullscreen}
            className="bg-white/95 backdrop-blur-sm p-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            {isFullscreen ? (
              <Minimize2 size={18} className="text-[#003366] group-hover:scale-110 transition" />
            ) : (
              <Maximize2 size={18} className="text-[#003366] group-hover:scale-110 transition" />
            )}
          </button>
        </div>

        {/* Map Type Badge */}
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg flex items-center gap-2">
          <Compass size={14} className="text-[#003366]" />
          <span className="text-xs font-medium text-gray-700">Satellite View</span>
        </div>

        {/* Address Card Overlay - Bottom */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent p-6">
          <div className="flex items-start gap-4 text-white">
            <div className="w-12 h-12 rounded-xl bg-[#003366]/90 backdrop-blur-sm flex items-center justify-center flex-shrink-0 border border-white/20">
              <Building size={22} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-white text-sm md:text-base">
                Institute of Technology
              </h4>
              <p className="text-white/80 text-xs md:text-sm truncate">
                {campusAddress.street}, {campusAddress.city}
              </p>
              <p className="text-white/60 text-xs">
                P.O. Box: {campusAddress.postalCode} • {campusAddress.country}
              </p>
            </div>
            <button
              onClick={openInGoogleMaps}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-xl text-white text-sm font-medium transition-all duration-300 flex items-center gap-2 flex-shrink-0 hover:scale-105"
            >
              <Navigation size={16} />
              <span className="hidden sm:inline">Directions</span>
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Info Panel */}
      <div className={`transition-all duration-300 overflow-hidden ${isExpanded ? 'max-h-[500px]' : 'max-h-0'}`}>
        <div className="p-6 border-t border-gray-100 bg-gray-50/50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Location Details */}
            <div>
              <h5 className="text-sm font-semibold text-[#003366] mb-4 flex items-center gap-2">
                <Info size={16} />
                Location Details
              </h5>
              <div className="space-y-3">
                {locationDetails.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="flex items-start gap-3 p-2 rounded-xl hover:bg-white transition-colors duration-200">
                      <div className="w-8 h-8 rounded-lg bg-[#003366]/10 flex items-center justify-center flex-shrink-0">
                        <Icon size={15} className="text-[#003366]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-500">{item.label}</p>
                        {item.link ? (
                          <a 
                            href={item.link} 
                            className="text-sm font-medium text-[#003366] hover:underline truncate block"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <>
                            <p className="text-sm font-medium text-gray-800">{item.value}</p>
                            {item.subValue && (
                              <p className="text-xs text-gray-500">{item.subValue}</p>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h5 className="text-sm font-semibold text-[#003366] mb-4 flex items-center gap-2">
                <Star size={16} />
                Quick Actions
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {quickActions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={index}
                      onClick={action.onClick}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl bg-gradient-to-br ${action.color} text-white hover:shadow-xl transition-all duration-300 hover:scale-105 group`}
                    >
                      {action.isCopied ? (
                        <Check size={20} className="mb-1" />
                      ) : (
                        <Icon size={20} className="mb-1 group-hover:scale-110 transition" />
                      )}
                      <span className="text-xs font-medium">
                        {action.isCopied ? 'Copied!' : action.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Additional Info */}
              <div className="mt-4 p-4 bg-white rounded-xl border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center flex-shrink-0">
                    <Clock size={15} className="text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Campus Access</p>
                    <p className="text-sm font-medium text-gray-800">Open to visitors</p>
                    <p className="text-xs text-gray-500 mt-1">
                      ID required for entry • Visitor parking available
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer with quick info */}
      <div className="flex items-center justify-between px-6 py-3 border-t border-gray-100 bg-white">
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <MapPin size={12} className="text-[#003366]" />
            {campusAddress.city}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} className="text-[#003366]" />
            Open Now
          </span>
        </div>
        <button
          onClick={openInGoogleMaps}
          className="text-xs font-medium text-[#003366] hover:text-[#002244] transition flex items-center gap-1"
        >
          View in Google Maps
          <ExternalLink size={12} />
        </button>
      </div>

      {/* Fullscreen backdrop */}
      {isFullscreen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40"
          onClick={() => setIsFullscreen(false)}
        />
      )}
    </div>
  );
}
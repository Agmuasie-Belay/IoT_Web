import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Building,
  ChevronRight,
  Calendar,
  Users,
  Globe,
  ExternalLink,
  Copy,
  Check,
  Sparkles,
  Heart,
  Award,
  Send,
  MessageCircle
} from 'lucide-react';
import { mainOffice } from '../../data/contactData';

export default function MainOfficeInfo() {
  const [copiedField, setCopiedField] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }).catch(() => {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    });
  };

  const contactMethods = [
    {
      icon: MapPin,
      label: 'Visit Us',
      value: mainOffice.address,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50 group-hover:bg-blue-100',
      iconColor: 'text-blue-600',
      action: 'Copy Address',
      copyValue: mainOffice.address
    },
    {
      icon: Phone,
      label: 'Call Us',
      value: mainOffice.phone,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50 group-hover:bg-green-100',
      iconColor: 'text-green-600',
      action: 'Call Now',
      link: `tel:${mainOffice.phone}`
    },
    {
      icon: Mail,
      label: 'Email Us',
      value: mainOffice.email,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50 group-hover:bg-purple-100',
      iconColor: 'text-purple-600',
      action: 'Send Email',
      link: `mailto:${mainOffice.email}`
    },
    {
      icon: Clock,
      label: 'Office Hours',
      value: mainOffice.workingHours,
      subValue: 'Monday - Friday',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50 group-hover:bg-orange-100',
      iconColor: 'text-orange-600',
      action: 'View Schedule'
    }
  ];

  const officeFeatures = [
    {
      icon: Users,
      label: 'Staff',
      value: '40+',
      description: 'Dedicated team members'
    },
    {
      icon: Calendar,
      label: 'Established',
      value: '2005',
      description: 'Years of excellence'
    },
    {
      icon: Award,
      label: 'Accreditation',
      value: 'A+',
      description: 'Quality certified'
    }
  ];

  return (
    <div 
      className="relative bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-500 hover:shadow-2xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Decorative gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#003366]/5 via-transparent to-[#003366]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#003366] via-[#1a4a7a] to-[#003366]"></div>

      {/* Header Section */}
      <div className="p-6 md:p-8 border-b border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#003366] to-[#1a4a7a] flex items-center justify-center shadow-lg transform transition-transform duration-300 hover:scale-110">
                <Building className="text-white" size={28} />
              </div>
              <div className="absolute -top-1 -right-1 animate-pulse">
                <Sparkles className="text-yellow-400" size={14} />
              </div>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#003366] leading-tight">
                {mainOffice.name}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  Open Now
                </span>
                <span className="text-xs text-gray-400">•</span>
                <span className="text-xs text-gray-400">Main Campus</span>
              </div>
            </div>
          </div>

          {/* Quick actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleCopy(mainOffice.address, 'address')}
              className="px-4 py-2 text-sm bg-gray-50 hover:bg-gray-100 rounded-xl transition-all duration-300 flex items-center gap-2 text-gray-700 hover:text-[#003366]"
            >
              {copiedField === 'address' ? (
                <>
                  <Check size={16} className="text-green-500" />
                  <span className="text-green-500">Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={16} />
                  Copy Address
                </>
              )}
            </button>
            <button
              onClick={() => window.open('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(mainOffice.address), '_blank')}
              className="px-4 py-2 text-sm bg-[#003366] hover:bg-[#002244] text-white rounded-xl transition-all duration-300 flex items-center gap-2 shadow-md hover:shadow-lg"
            >
              <ExternalLink size={16} />
              Directions
            </button>
          </div>
        </div>

        {/* Quick stats */}
        <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-gray-50">
          {officeFeatures.map((feature, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#003366]/10 flex items-center justify-center">
                <feature.icon size={14} className="text-[#003366]" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#003366]">{feature.value}</p>
                <p className="text-xs text-gray-500">{feature.label}</p>
              </div>
              {index < officeFeatures.length - 1 && (
                <div className="w-px h-8 bg-gray-200"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Contact Methods Grid */}
      <div className="p-6 md:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[#003366]/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300"></div>
                
                <div className="relative">
                  <div className="flex items-start gap-3">
                    <div className={`p-2.5 rounded-xl ${method.bgColor} transition-colors duration-300`}>
                      <Icon size={20} className={method.iconColor} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                        {method.label}
                      </p>
                      <p className="text-sm font-semibold text-gray-800 mt-0.5 truncate">
                        {method.value}
                      </p>
                      {method.subValue && (
                        <p className="text-xs text-gray-400 mt-0.5">{method.subValue}</p>
                      )}
                    </div>
                  </div>

                  {/* Action button */}
                  <div className="mt-3 pt-3 border-t border-gray-50">
                    {method.link ? (
                      <a
                        href={method.link}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#003366] hover:text-[#002244] transition-colors duration-300 group-hover:gap-2"
                      >
                        {method.action}
                        <ChevronRight size={12} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                      </a>
                    ) : (
                      <button
                        onClick={() => {
                          if (method.label === 'Office Hours') {
                            // Show schedule modal or tooltip
                            alert(`Office Hours: ${mainOffice.workingHours}\nMonday - Friday`);
                          } else if (method.copyValue) {
                            handleCopy(method.copyValue, method.label.toLowerCase());
                          }
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#003366] hover:text-[#002244] transition-colors duration-300 group-hover:gap-2"
                      >
                        {copiedField === method.label.toLowerCase() ? (
                          <>
                            <Check size={12} className="text-green-500" />
                            Copied!
                          </>
                        ) : (
                          <>
                            {method.action}
                            <ChevronRight size={12} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer - Additional Info */}
      <div className="px-6 md:px-8 py-4 bg-gray-50/50 border-t border-gray-100">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Heart size={12} className="text-red-400" />
              Dedicated to Excellence
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1">
              <MessageCircle size={12} className="text-blue-400" />
              Response within 24h
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400">
              Need immediate assistance?
            </span>
            <button
              onClick={() => {
                const email = mainOffice.email;
                window.location.href = `mailto:${email}?subject=Urgent%20Assistance%20Request`;
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#003366] text-white text-xs rounded-lg hover:bg-[#002244] transition-all duration-300 hover:scale-105"
            >
              <Send size={12} />
              Urgent Contact
            </button>
          </div>
        </div>
      </div>

      {/* Decorative element - floating dots */}
      <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-[#003366]/5 to-transparent rounded-full blur-2xl"></div>
      <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-[#003366]/5 to-transparent rounded-full blur-2xl"></div>
    </div>
  );
}
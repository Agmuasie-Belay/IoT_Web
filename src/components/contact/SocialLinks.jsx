import React, { useState } from 'react';
import { 
  Users, 
  TrendingUp, 
  Heart, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { socialMediaLinks } from '../../data/contactData';

// Professional SVG Icons
const SocialIcon = ({ platform, className }) => {
  const icons = {
    facebook: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
    twitter: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    linkedin: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    youtube: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
    send: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
      </svg>
    )
  };

  return icons[platform] || icons.facebook;
};

// Configuration for Circles (Background + Icon Color)
const platformConfig = {
  facebook: {
    bg: 'bg-[#1877f2]',      // Official Facebook Blue
    iconColor: 'text-white', // White "f"
    hoverBg: 'hover:bg-[#0d65d9]',
    label: 'Facebook'
  },
  twitter: {
    bg: 'bg-[#000000]',      // X (Twitter) official Black
    iconColor: 'text-white',
    hoverBg: 'hover:bg-[#1a1a1a]',
    label: 'X (Twitter)'
  },
  linkedin: {
    bg: 'bg-[#0a66c2]',      // Official LinkedIn Blue
    iconColor: 'text-white',
    hoverBg: 'hover:bg-[#084a8f]',
    label: 'LinkedIn'
  },
  youtube: {
    bg: 'bg-[#ff0000]',      // Official YouTube Red
    iconColor: 'text-white',
    hoverBg: 'hover:bg-[#cc0000]',
    label: 'YouTube'
  },
  instagram: {
    bg: 'bg-gradient-to-br from-[#405de6] via-[#e1306c] to-[#f77737]', // Official gradient
    iconColor: 'text-white',
    hoverBg: 'hover:brightness-90',
    label: 'Instagram'
  },
  send: {
    bg: 'bg-[#0088cc]',      // Telegram Blue
    iconColor: 'text-white',
    hoverBg: 'hover:bg-[#006699]',
    label: 'Telegram'
  }
};

// Statistics summary component
const SocialStats = ({ links }) => {
  const totalFollowers = links.reduce((acc, link) => {
    const num = parseInt(link.followers);
    return acc + (isNaN(num) ? 0 : num);
  }, 0);

  return (
    <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-200">
      <div className="flex items-center gap-2">
        <Users size={14} className="text-[#003366]" />
        <p className="text-xs text-gray-600 font-medium">
          {totalFollowers.toLocaleString()} Followers
        </p>
      </div>
      <div className="w-px h-4 bg-gray-300"></div>
      <div className="flex items-center gap-2">
        <TrendingUp size={14} className="text-[#003366]" />
        <p className="text-xs text-gray-600 font-medium">Active Community</p>
      </div>
    </div>
  );
};

export default function SocialLinks() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 max-w-3xl mx-auto shadow-xl border border-gray-100">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6 pb-5 border-b border-gray-100">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-block px-3 py-1 bg-[#003366]/10 text-[#003366] text-xs font-semibold rounded-full">
              Connect With Us
            </span>
            <Sparkles size={14} className="text-yellow-400" />
          </div>
          <p className="text-sm text-gray-500">
            Join our community across all major platforms
          </p>
        </div>
        <button 
          onClick={() => {
            const firstLink = socialMediaLinks[0];
            if (firstLink) window.open(firstLink.url, '_blank');
          }}
          className="flex items-center gap-2 px-4 py-2 bg-[#003366] text-white text-sm font-medium rounded-xl hover:bg-[#002244] transition-all duration-300 shadow-sm hover:shadow-md"
        >
          <ExternalLink size={14} />
          View All
        </button>
      </div>

      {/* Social Links Row - Circular Style with Badge */}
      <div className="flex flex-wrap justify-center gap-6 md:gap-8 py-4">
        {socialMediaLinks.map((social) => {
          const config = platformConfig[social.icon] || platformConfig.send;
          const isHovered = hoveredId === social.id;
          const platformName = social.platform || config.label;

          // Example logic to show badge only on Telegram (Send)
          const showBadge = social.icon === 'send';

          return (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col items-center gap-3 transition-all duration-300"
              onMouseEnter={() => setHoveredId(social.id)}
              onMouseLeave={() => setHoveredId(null)}
              title={`Follow us on ${platformName}`}
            >
              {/* Circle Brand Badge */}
              <div 
                className={`
                  relative w-14 h-14 rounded-full flex items-center justify-center 
                  transition-all duration-300 ease-out
                  shadow-md group-hover:shadow-xl
                  ${config.bg} ${config.hoverBg}
                  ${isHovered ? 'scale-110 -translate-y-1' : ''}
                `}
              >
                <SocialIcon 
                  platform={social.icon}
                  className={`w-7 h-7 transition-transform duration-300 ${config.iconColor}`}
                />

                {/* Red Notification Badge (Like the Telegram screenshot) */}
                {showBadge && (
                  <div className="absolute -bottom-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md border-2 border-white shadow-sm leading-none">
                    ..12
                  </div>
                )}
              </div>

              {/* Label underneath */}
              <span className="text-xs text-gray-500 font-medium group-hover:text-[#003366] transition-colors">
                {platformName}
              </span>
            </a>
          );
        })}
      </div>

      {/* Footer Stats */}
      <SocialStats links={socialMediaLinks} />

      {/* Footer note */}
      <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-gray-400 flex items-center gap-1">
          <Heart size={12} className="text-red-400" />
          Follow us for the latest updates & announcements
        </p>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400">© {new Date().getFullYear()}</span>
          <span className="w-px h-3 bg-gray-300"></span>
          <span className="text-xs font-medium text-[#003366]">Institute of Technology</span>
        </div>
      </div>
    </div>
  );
}
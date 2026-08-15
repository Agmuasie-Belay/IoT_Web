// src/components/contact/SocialLinks.jsx
import React from 'react';
import { Heart } from 'lucide-react';
import { socialMediaLinks as defaultSocialLinks } from '../../data/contactData';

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
    instagram: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
      </svg>
    ),
  };
  return icons[platform] || icons.facebook;
};

const platformConfig = {
  facebook: { bg: 'bg-[#1877f2]', hover: 'hover:bg-[#0d65d9]', label: 'Facebook' },
  twitter: { bg: 'bg-[#000000]', hover: 'hover:bg-[#1a1a1a]', label: 'Twitter' },
  linkedin: { bg: 'bg-[#0a66c2]', hover: 'hover:bg-[#084a8f]', label: 'LinkedIn' },
  youtube: { bg: 'bg-[#ff0000]', hover: 'hover:bg-[#cc0000]', label: 'YouTube' },
  instagram: { bg: 'bg-gradient-to-br from-[#405de6] via-[#e1306c] to-[#f77737]', hover: 'hover:brightness-90', label: 'Instagram' },
};

export default function SocialLinks({ department, customLinks }) {
  const socialLinks = customLinks || department?.contact?.social || {};
  
  const platforms = [
    { id: 'facebook', icon: 'facebook', url: socialLinks.facebook || defaultSocialLinks.find(s => s.icon === 'facebook')?.url, label: 'Facebook' },
    { id: 'twitter', icon: 'twitter', url: socialLinks.twitter || defaultSocialLinks.find(s => s.icon === 'twitter')?.url, label: 'Twitter' },
    { id: 'linkedin', icon: 'linkedin', url: socialLinks.linkedin || defaultSocialLinks.find(s => s.icon === 'linkedin')?.url, label: 'LinkedIn' },
    { id: 'youtube', icon: 'youtube', url: socialLinks.youtube || defaultSocialLinks.find(s => s.icon === 'youtube')?.url, label: 'YouTube' },
    { id: 'instagram', icon: 'instagram', url: socialLinks.instagram || defaultSocialLinks.find(s => s.icon === 'instagram')?.url, label: 'Instagram' },
  ];

  const activePlatforms = platforms.filter(p => p.url && p.url !== '#');

  if (activePlatforms.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-6 md:p-8">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
        <div>
          <h3 className="font-bold text-gray-900 text-lg">Follow Us</h3>
          <p className="text-sm text-gray-500">Join our community</p>
        </div>
        <span className="text-sm font-medium text-[#0F4C81]">
          {defaultSocialLinks.reduce((acc, link) => acc + parseInt(link.followers || 0), 0).toLocaleString()} followers
        </span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 md:gap-4">
        {activePlatforms.map((platform) => {
          const config = platformConfig[platform.id] || platformConfig.facebook;
          return (
            <a 
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-2 transition-all duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:ring-offset-2 rounded-lg p-1"
              aria-label={`Follow us on ${platform.label}`}
            >
              <div className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm group-hover:shadow-lg ${config.bg} ${config.hover} group-hover:scale-110`}>
                <SocialIcon platform={platform.icon} className="w-6 h-6 md:w-7 md:h-7 text-white" />
              </div>
              <span className="text-[10px] md:text-xs text-gray-500 group-hover:text-[#0F4C81] transition-colors font-medium">
                {platform.label}
              </span>
            </a>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-center gap-2 text-xs text-gray-400">
        <Heart size={12} className="text-red-400" />
        <span>Stay connected with us</span>
      </div>
    </div>
  );
}
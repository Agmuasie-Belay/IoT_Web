import React from 'react';
import { Home, ChevronRight } from 'lucide-react';

/**
 * HeroBanner - Full width hero section with breadcrumb navigation
 * @param {string} title - Main heading text
 * @param {string} subtitle - Optional subtitle text
 * @param {string} backgroundImage - Optional background image URL
 * @param {string[]} breadcrumb - Array of breadcrumb items
 */
export default function HeroBanner({ title, subtitle, backgroundImage, breadcrumb }) {
  return (
    <div 
      className="relative w-full text-white py-16 md:py-20 lg:py-24 bg-cover bg-center bg-blend-overlay"
      style={{ 
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none',
        backgroundColor: backgroundImage ? 'rgba(0, 51, 102, 0.85)' : '#003366'
      }}
    >
      {/* Gradient overlay for better text readability */}
      {backgroundImage && (
        <div className="absolute inset-0 bg-gradient-to-r from-[#003366]/90 to-[#003366]/70" />
      )}
      
      <div className="relative px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-3xl">
          {/* Breadcrumb - Top */}
          {breadcrumb && breadcrumb.length > 0 && (
            <nav className="flex items-center flex-wrap gap-1 text-xs sm:text-sm text-blue-200 mb-4" aria-label="Breadcrumb">
              {breadcrumb.map((item, index) => (
                <React.Fragment key={index}>
                  {index === 0 && <Home size={14} className="inline mr-1 flex-shrink-0" />}
                  <span className={index === breadcrumb.length - 1 ? 'text-white font-medium' : ''}>
                    {item}
                  </span>
                  {index < breadcrumb.length - 1 && <ChevronRight size={14} className="inline mx-1 flex-shrink-0" />}
                </React.Fragment>
              ))}
            </nav>
          )}

          {/* Title - H1: 40px Bold, 48px line-height */}
          {/* <h1 className="text-3xl sm:text-4xl md:text-[40px] font-bold leading-[1.2] tracking-[-0.02em]">
            {title}
          </h1> */}
          <h1 className="text-xl sm:text-3xl md:text-[40px] font-bold leading-[1.2] tracking-[-0.02em] whitespace-nowrap">
            {title}
          </h1>
          
          {/* Subtitle - Body: 18px Regular, 28px line-height */}
          {subtitle && (
            <p className="mt-4 text-base sm:text-lg md:text-[18px] text-blue-100 leading-[1.75] max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
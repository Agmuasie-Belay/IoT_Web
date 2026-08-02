import React from 'react';
import { Home, ChevronRight } from 'lucide-react';

export default function HeroBanner({ title, subtitle, backgroundImage, breadcrumb }) {
  return (
    <div 
      className="relative bg-[#003366] text-white py-20 bg-cover bg-center bg-blend-overlay"
      style={{ 
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none',
        backgroundColor: backgroundImage ? 'rgba(0, 51, 102, 0.85)' : '#003366'
      }}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">{title}</h1>
          {subtitle && <p className="text-xl text-blue-100 mb-6">{subtitle}</p>}
          {breadcrumb && (
            <nav className="flex items-center space-x-2 text-sm text-blue-200">
              {breadcrumb.map((item, index) => (
                <React.Fragment key={index}>
                  {index === 0 && <Home size={16} className="inline mr-1" />}
                  <span className={index === breadcrumb.length - 1 ? 'text-white font-medium' : ''}>
                    {item}
                  </span>
                  {index < breadcrumb.length - 1 && <ChevronRight size={14} className="inline" />}
                </React.Fragment>
              ))}
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
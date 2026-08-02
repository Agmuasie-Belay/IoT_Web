import React from 'react';

export default function SectionTitle({ title, subtitle, centered, icon }) {
  return (
    <div className={`${centered ? 'text-center' : ''} mb-8`}>
      {icon && <div className="text-[#003366] mb-2">{icon}</div>}
      <h2 className="text-3xl font-bold text-[#003366] mb-3">{title}</h2>
      {subtitle && (
        <p className="text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
}
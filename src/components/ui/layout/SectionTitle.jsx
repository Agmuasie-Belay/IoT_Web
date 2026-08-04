import React from 'react';

export default function SectionTitle({ title, subtitle, centered = false, icon }) {
  return (
    <div className={`${centered ? 'text-center' : 'text-left'} mb-8 md:mb-10`}>
      {icon && <div className="text-[#0F4C81] mb-3 flex justify-center">{icon}</div>}
      <h2 className="text-2xl sm:text-[28px] md:text-[30px] font-bold text-[#0F4C81] leading-[1.27] tracking-[-0.01em]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base md:text-[18px] text-gray-600 leading-[1.75] max-w-3xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
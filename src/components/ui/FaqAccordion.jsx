import React, { useState } from 'react';

export default function FaqAccordion({ title = "Frequently Asked Questions", items = [] }) {
  const [openIndex, setOpenIndex] = useState(null);

  if (!items || items.length === 0) return null;

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm space-y-6">
      <div className="border-b border-gray-100 pb-3">
        <h3 className="font-serif text-xl font-bold text-gray-900">{title}</h3>
        <p className="text-xs text-gray-500 mt-1">Click a question to view details.</p>
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="border border-gray-200 rounded-md overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full text-left p-4 text-xs font-semibold text-gray-900 flex justify-between items-center bg-gray-50/50 hover:bg-gray-100 transition-colors"
              >
                <span>{item.q}</span>
                <span className="text-amber-800 font-bold ml-2 text-sm">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && (
                <div className="p-4 text-xs text-gray-600 leading-relaxed border-t border-gray-100 bg-white">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
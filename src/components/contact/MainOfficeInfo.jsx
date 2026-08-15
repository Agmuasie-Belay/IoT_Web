// src/components/contact/MainOfficeInfo.jsx
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Building, Copy, Check } from 'lucide-react';
import { mainOffice } from '../../data/contactData';

export default function MainOfficeInfo() {
  const [copied, setCopied] = useState(null);

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(field);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  const methods = [
    { icon: MapPin, label: 'Address', value: mainOffice.address, color: 'text-blue-600', bg: 'bg-blue-50' },
    { icon: Phone, label: 'Phone', value: mainOffice.phone, color: 'text-green-600', bg: 'bg-green-50' },
    { icon: Mail, label: 'Email', value: mainOffice.email, color: 'text-purple-600', bg: 'bg-purple-50' },
    { icon: Clock, label: 'Hours', value: mainOffice.workingHours, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 overflow-hidden">
      <div className="h-1 bg-gradient-to-r from-[#0F4C81] via-[#1A6BA8] to-[#FDB813]" />
      <div className="p-4 md:p-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#0F4C81] to-[#1A6BA8] flex items-center justify-center">
            <Building className="text-white" size={18} />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">{mainOffice.name}</h3>
            <p className="text-xs text-gray-500">Institute of Technology</p>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {methods.map(({ icon: Icon, label, value, color, bg }) => (
            <div key={label} className="bg-white rounded-xl border-2 border-gray-100 p-3 hover:shadow-md transition">
              <div className="flex items-start gap-2">
                <div className={`p-1.5 rounded-lg ${bg} flex-shrink-0`}>
                  <Icon size={15} className={color} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">{label}</p>
                  <p className="text-xs font-medium text-gray-800 mt-0.5 break-words">{value}</p>
                </div>
              </div>
              <button 
                onClick={() => handleCopy(value, label)}
                className="mt-2 w-full flex items-center justify-center gap-1.5 text-[10px] text-gray-400 hover:text-[#0F4C81] transition border-t border-gray-50 pt-2"
              >
                {copied === label ? (
                  <><Check size={12} className="text-green-500" /><span className="text-green-500">Copied!</span></>
                ) : (
                  <><Copy size={12} /> Copy {label}</>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-1 text-[10px] text-gray-400">
        <span>Need assistance? Contact us during working hours.</span>
        <a href={`mailto:${mainOffice.email}`} className="text-[#0F4C81] hover:underline font-medium">Send Email</a>
      </div>
    </div>
  );
}
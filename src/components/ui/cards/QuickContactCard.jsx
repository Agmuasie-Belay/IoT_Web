import React from 'react';
import { Mail, Phone, GraduationCap, Building, Clipboard, Users, Beaker, Handshake } from 'lucide-react';

const iconMap = {
  'graduation-cap': GraduationCap,
  'building': Building,
  'clipboard': Clipboard,
  'users': Users,
  'flask': Beaker,
  'handshake': Handshake
};

const colorMap = {
  blue: 'border-blue-500 bg-blue-50 text-blue-600',
  indigo: 'border-indigo-500 bg-indigo-50 text-indigo-600',
  purple: 'border-purple-500 bg-purple-50 text-purple-600',
  green: 'border-green-500 bg-green-50 text-green-600',
  red: 'border-red-500 bg-red-50 text-red-600',
  teal: 'border-teal-500 bg-teal-50 text-teal-600'
};

export default function QuickContactCard({ card }) {
  const Icon = iconMap[card.icon] || Building;
  const colors = colorMap[card.color] || colorMap.blue;
  const [borderColor, bgColor, textColor] = colors.split(' ');

  return (
    <div className={`bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border-l-4 ${borderColor} p-4 sm:p-5 group hover:-translate-y-1`}>
      <div className="flex items-start gap-3 sm:gap-4">
        <div className={`p-2 sm:p-3 rounded-lg ${bgColor} group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
          <Icon className={`${textColor} w-5 h-5 sm:w-6 sm:h-6`} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base sm:text-[24px] font-semibold text-[#17324D] leading-[1.36] group-hover:text-[#0F4C81] transition-colors">
            {card.title}
          </h3>
          <p className="text-sm sm:text-[18px] text-gray-600 leading-[1.75] mt-1 line-clamp-2">{card.description}</p>
          <div className="mt-3 space-y-1.5 text-sm sm:text-[18px]">
            <div className="flex items-center gap-2 truncate">
              <Mail size={16} className="text-gray-400 flex-shrink-0" />
              <a href={`mailto:${card.email}`} className="text-blue-600 hover:text-[#0F4C81] hover:underline truncate transition-colors">{card.email}</a>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} className="text-gray-400 flex-shrink-0" />
              <span className="text-gray-700 truncate">{card.phone}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
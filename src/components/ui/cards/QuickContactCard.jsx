import React from 'react';
import { 
  Mail, 
  Phone, 
  GraduationCap, 
  Building, 
  Clipboard, 
  Users, 
  Beaker,  // Use Beaker instead of Flask
  Handshake 
} from 'lucide-react';

const iconMap = {
  'graduation-cap': GraduationCap,
  'building': Building,
  'clipboard': Clipboard,
  'users': Users,
  'flask': Beaker,  // Map flask to Beaker
  'handshake': Handshake
};

const colorMap = {
  blue: { border: 'border-blue-500', bg: 'bg-blue-50', hover: 'hover:border-blue-600' },
  indigo: { border: 'border-indigo-500', bg: 'bg-indigo-50', hover: 'hover:border-indigo-600' },
  purple: { border: 'border-purple-500', bg: 'bg-purple-50', hover: 'hover:border-purple-600' },
  green: { border: 'border-green-500', bg: 'bg-green-50', hover: 'hover:border-green-600' },
  red: { border: 'border-red-500', bg: 'bg-red-50', hover: 'hover:border-red-600' },
  teal: { border: 'border-teal-500', bg: 'bg-teal-50', hover: 'hover:border-teal-600' }
};

export default function QuickContactCard({ card }) {
  const IconComponent = iconMap[card.icon] || Building;
  const colors = colorMap[card.color] || colorMap.blue;

  return (
    <div className={`bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border-l-4 ${colors.border} ${colors.hover} p-6 group`}>
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-lg ${colors.bg} group-hover:scale-110 transition-transform duration-300`}>
          <IconComponent className="text-[#003366]" size={24} />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-lg text-[#003366] mb-1 group-hover:text-[#002244] transition duration-200">
            {card.title}
          </h3>
          <p className="text-sm text-gray-600 mb-3">{card.description}</p>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <Mail size={16} className="text-gray-400 flex-shrink-0" />
              <a 
                href={`mailto:${card.email}`} 
                className="text-blue-600 hover:text-[#003366] hover:underline transition duration-200"
              >
                {card.email}
              </a>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Phone size={16} className="text-gray-400 flex-shrink-0" />
              <span className="text-gray-700">{card.phone}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
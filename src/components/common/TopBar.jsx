import { Link } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-white text-gray-700 text-sm py-2 border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <div className="font-bold text-[#003366] text-base">
          University of Gondar
        </div>
        <div className="flex gap-6">
          <Link 
            to="#" 
            className="flex items-center gap-1 text-gray-600 hover:text-[#003366] transition-colors duration-200"
          >
            <MapPin size={15} />
            Maps and Directory
          </Link>
          <Link 
            to="/contact" 
            className="flex items-center gap-1 text-gray-600 hover:text-[#003366] transition-colors duration-200"
          >
            <Phone size={15} />
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
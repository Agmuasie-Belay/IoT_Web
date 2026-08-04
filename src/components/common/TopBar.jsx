import { Link } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-gray-100 text-gray-700 text-sm py-2">
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        <div className="font-bold text-[#103366] text-base text-[12px]">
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
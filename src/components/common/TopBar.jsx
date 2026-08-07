import { Link } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function TopBar() {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="hidden md:block border-b border-gray-200 bg-gray-50"
    >
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Left */}
        <Link
          to="/"
          className="text-xs font-semibold uppercase tracking-wider text-[#103366] transition-colors hover:text-[#0b2346]"
        >
          University of Gondar
        </Link>

        {/* Right */}
        <nav
          aria-label="Utility Navigation"
          className="flex items-center text-sm"
        >
          <Link
            to="#"
            className="group flex items-center gap-1.5 text-gray-600 transition-colors duration-200 hover:text-[#103366]"
          >
            <MapPin
              aria-hidden="true"
              size={15}
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
            />
            Maps & Directory
          </Link>

          <span className="mx-4 text-gray-300">|</span>

          <Link
            to="/contact"
            className="group flex items-center gap-1.5 text-gray-600 transition-colors duration-200 hover:text-[#103366]"
          >
            <Phone
              aria-hidden="true"
              size={15}
              className="transition-transform duration-200 group-hover:rotate-6"
            />
            Contact
          </Link>
        </nav>
      </div>
    </motion.div>
  );
}
import { NavLink } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export default function MegaMenu({ item, onNavigate }) {
  const hasChildren = item.children?.length > 0;

  const baseClasses =
  "group relative flex items-center gap-1.5 px-4 text-[15px] font-semibold tracking-wide transition-all duration-300";
  return (
    <div className="relative">
      {item.path ? (
        <NavLink
          to={item.path}
          onClick={onNavigate}
          className={({ isActive }) =>
            `${baseClasses} ${isActive ? "text-blue-900" : "text-slate-700 hover:text-blue-800"}`
          }
        >
          {({ isActive }) => (
            <>
              <motion.span whileHover={{ y: 0 }} transition={{ duration: 0.18 }}>
                {item.title}
              </motion.span>

              <motion.span
                initial={false}
                animate={{ scaleX: isActive ? 1 : 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.25 }}
                className="absolute bottom-0 left-4 right-4 h-[2px] origin-left bg-blue-900"
              />
            </>
          )}
        </NavLink>
      ) : (
        <motion.button
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.18 }}
          type="button"
          onClick={onNavigate}
          className={`${baseClasses} text-slate-700 hover:text-blue-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2`}
        >
          <span>{item.title}</span>

          {hasChildren && (
            <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.25 }}>
              <ChevronDown size={16} className="text-slate-500" />
            </motion.div>
          )}

          <motion.span
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-0 left-4 right-4 h-[2px] bg-blue-900 origin-left"
          />
        </motion.button>
      )}
    </div>
  );
}
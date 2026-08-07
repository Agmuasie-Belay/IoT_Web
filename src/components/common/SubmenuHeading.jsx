import { motion } from "framer-motion";

export default function SubmenuHeading({
  badge,
  title,
  highlight,
  description,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9 }}
      className="relative z-10 max-w-7xl mx-auto px-6 py-16 w-full"
    >

      {badge && (
        <span className="inline-flex rounded-full border border-blue-900/20 bg-blue-900/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-blue-900 backdrop-blur-md">
          {badge}
        </span>
      )}


      <h1 className="mt-8 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-blue-900">

        {title}

        {highlight && (
          <span className="block relative w-fit text-blue-900">
            {highlight}

            <span className="absolute left-0 -bottom-3 h-1 w-full rounded-full bg-yellow-400"></span>
          </span>
        )}

      </h1>


      {description && (
        <p className="mt-8 max-w-3xl text-lg md:text-xl leading-9 text-slate-600">
          {description}
        </p>
      )}

    </motion.div>
  );
}
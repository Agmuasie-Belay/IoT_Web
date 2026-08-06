import { directors } from "../../data/directors";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 60,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

export default function PastDirectors() {
  return (
    <main className="bg-slate-50 overflow-hidden">
      {/* Hero Section */}

      <motion.section
        className="max-w-5xl mx-auto px-6 pt-24 pb-16 text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="inline-block mb-5 text-sm font-semibold tracking-[0.25em] uppercase text-blue-600">
          About The Institute
        </span>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
          Past Directors
        </h1>

        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed text-slate-600">
          The Institute of Technology has been guided by visionary leaders whose
          commitment has shaped engineering education, research, innovation, and
          community engagement at the University of Gondar.
        </p>
      </motion.section>

      {/* Timeline */}

      <section className="relative max-w-6xl mx-auto px-6 pb-24">
        {/* Timeline Line */}

        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-blue-100" />

        <motion.div
          className="space-y-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {directors.map((director, index) => (
            <motion.article
              key={director.period}
              variants={cardVariants}
              className={`relative flex flex-col md:flex-row items-center gap-10 ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline Dot */}

              <motion.div
                whileHover={{ scale: 1.3 }}
                className="absolute left-8 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-blue-600 border-4 border-white shadow-lg z-10"
              />

              {/* Image */}

              <motion.div
                whileHover={{ scale: 1.03 }}
                className="w-full md:w-1/2 overflow-hidden rounded-3xl shadow-xl bg-white"
              >
                <img
                  src={director.image}
                  alt={director.name}
                  className="w-full h-[350px] object-cover transition duration-500 hover:scale-105"
                />
              </motion.div>

              {/* Content */}

              <div className="w-full md:w-1/2">
                <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-lg border border-slate-100">
                  <span className="inline-flex px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold">
                    {director.period}
                  </span>

                  <h2 className="mt-5 text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
                    {director.name}
                  </h2>

                  <p className="mt-4 text-base md:text-lg leading-relaxed text-slate-600">
                    {director.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>
    </main>
  );
}

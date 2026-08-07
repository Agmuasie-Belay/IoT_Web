import { directors } from "../../data/directors";
import { motion } from "framer-motion";

/* -------------------------------------------------------------------------- */
/*                               ANIMATIONS                                   */
/* -------------------------------------------------------------------------- */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.96,
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const heroVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* -------------------------------------------------------------------------- */
/*                           PREMIUM ROAD DESIGN                              */
/* -------------------------------------------------------------------------- */

function TimelineRoad() {
  const roadPath = `
    M300 0
    C520 220 520 420 300 620
    C80 820 80 1020 300 1220
    C520 1420 520 1620 300 1820
    C80 2020 80 2220 300 2420
  `;

  return (
    <div className="absolute inset-0 hidden md:block pointer-events-none">
      <svg
        className="absolute left-1/2 -translate-x-1/2 h-full w-[420px]"
        viewBox="0 0 600 2500"
        preserveAspectRatio="none"
      >
        {/* Outer glow */}

        <path
          d={roadPath}
          fill="none"
          stroke="rgba(59,130,246,0.12)"
          strokeWidth="70"
          strokeLinecap="round"
        />

        {/* Road surface */}

        <path
          d={roadPath}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="42"
          strokeLinecap="round"
        />

        {/* Inner road */}

        <path
          d={roadPath}
          fill="none"
          stroke="#94A3B8"
          strokeWidth="32"
          strokeLinecap="round"
        />

        {/* Center lane */}

        <path
          d={roadPath}
          fill="none"
          stroke="rgba(255,255,255,0.9)"
          strokeWidth="4"
          strokeDasharray="18 24"
          strokeLinecap="round"
        />
      </svg>

      {/* Moving light */}

    
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               HERO SECTION                                 */
/* -------------------------------------------------------------------------- */

function HeroSection() {
  return (
    <motion.section
      variants={heroVariants}
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-5xl px-6 pt-24 pb-20 text-center"
    >
      <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-blue-700">
        About The Institute
      </span>

      <h1 className="mt-8 text-5xl font-black tracking-tight text-slate-900 md:text-7xl">
        Past Directors
      </h1>

      <div className="mx-auto mt-8 h-1 w-24 rounded-full bg-gradient-to-r from-blue-400 via-blue-600 to-indigo-600" />

      <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-600 md:text-xl">
        The Institute of Technology has been guided by visionary leaders whose
        commitment has shaped engineering education, research, innovation, and
        community engagement at the University of Gondar.
      </p>
    </motion.section>
  );
}
/* -------------------------------------------------------------------------- */
/*                            DIRECTOR TIMELINE                               */
/* -------------------------------------------------------------------------- */

function DirectorCard({ director, index }) {
  return (
    <motion.article
      variants={cardVariants}
      className={`relative grid grid-cols-2 items-center gap-20 ${
        index % 2 !== 0 ? "direction-rtl" : ""
      }`}
    >
      {/* Timeline Node */}

      <motion.div
        whileHover={{
          scale: 1.25,
        }}
        transition={{
          duration: 0.35,
        }}
        className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="relative flex h-14 w-14 items-center justify-center rounded-full border-[6px] border-white bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 shadow-[0_15px_40px_rgba(37,99,235,0.35)]">
          <div className="absolute inset-0 rounded-full bg-blue-400 opacity-30 blur-xl" />

          <div className="relative h-3 w-3 rounded-full bg-white" />
        </div>
      </motion.div>

      {/* Image Side */}

      <motion.div
        whileHover={{
          y: -8,
        }}
        transition={{
          duration: 0.35,
        }}
        className={`${index % 2 !== 0 ? "col-start-2" : "col-start-1"}`}
      >
        <div className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_25px_70px_rgba(15,23,42,0.12)]">
          <img
            src={director.image}
            alt={director.name}
            className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-110"
          />
        </div>
      </motion.div>

      {/* Content Side */}

      <motion.div
        whileHover={{
          y: -6,
        }}
        transition={{
          duration: 0.35,
        }}
        className={`${index % 2 !== 0 ? "col-start-1 row-start-1" : "col-start-2"}`}
      >
        <div className="rounded-[2rem] border border-white/60 bg-white/80 p-10 shadow-[0_25px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl">
          <span className="inline-flex rounded-full bg-blue-50 px-5 py-2 text-sm font-semibold text-blue-700">
            {director.period}
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900">
            {director.name}
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            {director.description}
          </p>

          <div className="mt-8 flex items-center gap-3 text-sm font-medium text-slate-400">
            <span className="h-px w-12 bg-slate-300" />
            Institute Leadership Legacy
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

/* -------------------------------------------------------------------------- */
/*                            DESKTOP TIMELINE                                */
/* -------------------------------------------------------------------------- */

function DesktopTimeline() {
  return (
    <section className="relative mx-auto hidden max-w-7xl overflow-hidden px-6 pb-32 md:block">
      {/* Road */}

      <TimelineRoad />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.15,
        }}
        className="relative z-10 space-y-36"
      >
        {directors.map((director, index) => (
          <DirectorCard
            key={director.period}
            director={director}
            index={index}
          />
        ))}
      </motion.div>
    </section>
  );
}
/* -------------------------------------------------------------------------- */
/*                            MOBILE TIMELINE                                 */
/* -------------------------------------------------------------------------- */

function MobileTimeline() {
  return (
    <section className="relative mx-auto max-w-xl px-6 pb-24 md:hidden">
      {/* Vertical Line */}

      <div className="absolute left-[42px] top-0 h-full w-[2px] bg-gradient-to-b from-blue-200 via-blue-500 to-blue-200" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.1,
        }}
        className="space-y-16"
      >
        {directors.map((director, index) => (
          <motion.article
            key={director.period}
            variants={cardVariants}
            className="relative pl-14"
          >
            {/* Node */}

            <div className="absolute left-[24px] top-8 h-8 w-8 -translate-x-1/2 rounded-full border-4 border-white bg-gradient-to-br from-blue-500 to-indigo-700 shadow-lg" />

            {/* Card */}

            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <img
                src={director.image}
                alt={director.name}
                className="h-[320px] w-full object-cover"
              />

              <div className="p-7">
                <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                  {director.period}
                </span>

                <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
                  {director.name}
                </h2>

                <p className="mt-4 text-base leading-7 text-slate-600">
                  {director.description}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                            FINAL COMPONENT                                 */
/* -------------------------------------------------------------------------- */

export default function PastDirectors() {
  return (
    <main className="overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white">
      <HeroSection />

      <DesktopTimeline />

      <MobileTimeline />
    </main>
  );
}

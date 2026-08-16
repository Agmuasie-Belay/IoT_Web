import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";

export default function DepartmentHero({ department }) {
  return (
    <section className="relative min-h-[620px] overflow-hidden bg-blue-500">
      {/* =====================================================
          BACKGROUND IMAGE
      ===================================================== */}

      <motion.img
        src={department.heroImage}
        alt={department.name}
        initial={{
          opacity: 0,
          scale: 1.08,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 1.4,
          ease: "easeOut",
        }}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* =====================================================
          IMAGE GRADIENT
      ===================================================== */}

      {/* Main dark blue gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/85 to-blue-950/30" />

      {/* Bottom gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-transparent to-blue-950/30" />

      {/* Subtle cyan atmospheric glow */}
      <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />

      {/* =====================================================
          SUBTLE DECORATIVE ELEMENTS
      ===================================================== */}

      <motion.div
        animate={{
          y: [0, -12, 0],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[12%] top-[18%] hidden h-32 w-32 rounded-3xl border border-cyan-300/20 lg:block"
      />

      <motion.div
        animate={{
          y: [0, 10, 0],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-[15%] right-[20%] hidden h-20 w-20 rounded-full border border-white/10 lg:block"
      />

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div className="relative z-10 mx-auto flex min-h-[620px] max-w-7xl items-center px-6 sm:px-8 lg:px-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
          className="max-w-4xl text-white"
        >
          {/* =================================================
              BADGE
          ================================================= */}

          <motion.div
            variants={{
              hidden: {
                opacity: 0,
                y: 20,
              },
              visible: {
                opacity: 1,
                y: 0,
              },
            }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
            }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold tracking-wide text-cyan-300 ring-1 ring-white/10 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
              University of Gondor Institute of Technology
            </span>
          </motion.div>

          {/* =================================================
              HEADING
          ================================================= */}

          <motion.h1
            variants={{
              hidden: {
                opacity: 0,
                y: 30,
              },
              visible: {
                opacity: 1,
                y: 0,
              },
            }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            {department.name}
          </motion.h1>

          {/* Accent */}
          <motion.div
            variants={{
              hidden: {
                opacity: 0,
                width: 0,
              },
              visible: {
                opacity: 1,
                width: "auto",
              },
            }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
            className="mt-6 flex items-center gap-2"
          >
            <div className="h-1 w-16 rounded-full bg-cyan-400" />
            <div className="h-1 w-5 rounded-full bg-white/70" />
          </motion.div>

          {/* =================================================
              DESCRIPTION
          ================================================= */}

          <motion.p
            variants={{
              hidden: {
                opacity: 0,
                y: 20,
              },
              visible: {
                opacity: 1,
                y: 0,
              },
            }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
            className="mt-7 max-w-2xl text-lg leading-8 text-blue-50/90 sm:text-xl"
          >
            {department.description}
          </motion.p>

          {/* =================================================
              DEPARTMENT BADGE
          ================================================= */}

          <motion.div
            variants={{
              hidden: {
                opacity: 0,
                y: 15,
              },
              visible: {
                opacity: 1,
                y: 0,
              },
            }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
            }}
            className="mt-6"
          >
            <span className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-1.5 text-sm font-semibold text-cyan-300 backdrop-blur-sm">
              {department.badge}
            </span>
          </motion.div>

          {/* =================================================
              BUTTONS
          ================================================= */}

          <motion.div
            variants={{
              hidden: {
                opacity: 0,
                y: 20,
              },
              visible: {
                opacity: 1,
                y: 0,
              },
            }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
            className="mt-9 flex flex-wrap gap-4"
          >
            {/* Programs */}

            <a
              href="#programs"
              className="group inline-flex items-center gap-3 rounded-xl bg-cyan-400 px-6 py-3.5 font-semibold text-blue-950 shadow-lg shadow-cyan-400/20 transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-xl"
            >
              <BookOpen size={18} />
              Explore Programs
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            {/* About */}

            <a
              href="#about"
              className="group inline-flex items-center gap-3 rounded-xl border border-white/30 bg-white/5 px-6 py-3.5 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-blue-950"
            >
              About Department
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* =====================================================
          BOTTOM FADE
      ===================================================== */}

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/10 to-transparent" />
    </section>
  );
}

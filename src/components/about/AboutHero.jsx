import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import bgImage from "../../assets/img/campus/iot-campus.jpg";

const stats = [
  {
    value: "8+",
    label: "Academic Departments",
  },
  {
    value: "40+",
    label: "Programs",
  },
  {
    value: "300+",
    label: "Academic Staff",
  },
  {
    value: "12K+",
    label: "Students",
  },
];

export default function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden bg-blue-950 text-white">

      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src={bgImage}
          alt="University of Gondar Institute of Technology campus"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Image Overlay */}
  
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/70 to-blue-900/40" />



      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-28 lg:px-8 lg:py-32">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.15,
            ease: "easeOut",
          }}
          className="max-w-4xl"
        >
          <span className="inline-flex items-center rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-yellow-400">
            Institute of Technology
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Engineering Excellence
            <span className="block text-yellow-400">
              Through Innovation
            </span>
          </h1>

          <div className="mt-7 flex items-center gap-2">
            <div className="h-1 w-16 rounded-full bg-yellow-500" />
            <div className="h-1 w-5 rounded-full bg-white/60" />
          </div>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-blue-100 sm:text-xl">
            Learn about the University of Gondar Institute of
            Technology—its vision, leadership, academic excellence,
            research, innovation, and commitment to developing
            professionals who transform society through science and
            technology.
          </p>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
                delayChildren: 0.45,
              },
            },
          }}
          className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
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
                duration: 0.6,
                ease: "easeOut",
              }}
              className="group rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400/40 hover:bg-white/15 sm:p-6"
            >
              <h2 className="text-3xl font-bold text-yellow-400 sm:text-4xl">
                {stat.value}
              </h2>

              <div className="mt-3 h-1 w-8 rounded-full bg-yellow-500 transition-all duration-300 group-hover:w-12" />

              <p className="mt-3 text-sm leading-6 text-blue-100 sm:text-base">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>

      
    </section>
  );
}
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowRight,
  Users,
  Microscope,
  GraduationCap,
  Target,
  BookOpen,
  FlaskConical,
  Award,
} from "lucide-react";

import { getDepartmentBySlug } from "../data/departmentsData";

import DepartmentHero from "../components/faculty_and_research/DepartmentHero";
import DepartmentStats from "../components/faculty_and_research/DepartmentStats";
import DepartmentPrograms from "../components/faculty_and_research/DepartmentPrograms";

export default function DepartmentHome() {
  const { slug } = useParams();

  const department = getDepartmentBySlug(slug);

  /*
   * ==========================================
   * DEPARTMENT NOT FOUND
   * ==========================================
   */

  if (!department) {
    return (
      <main className="min-h-[70vh] bg-slate-50">
        <div className="mx-auto flex max-w-7xl items-center px-4 py-24 sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
              Error 404
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
              Department Not Found
            </h1>

            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">
              The department you are looking for does not exist or may
              have been moved.
            </p>

            <Link
              to="/"
              className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-[#0D47A1] px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-xl"
            >
              Return to University Home

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </main>
    );
  }

  /*
   * ==========================================
   * MOTION VARIANTS
   * ==========================================
   */

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 35,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const fadeLeft = {
    hidden: {
      opacity: 0,
      x: -50,
    },
    visible: {
      opacity: 1,
      x: 0,
    },
  };

  const fadeRight = {
    hidden: {
      opacity: 0,
      x: 50,
      scale: 0.96,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
    },
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  return (
    <main className="bg-white">

      {/* ==========================================
          HERO
      ========================================== */}

      <DepartmentHero department={department} />


      {/* ==========================================
          DEPARTMENT STATISTICS
      ========================================== */}

      <DepartmentStats stats={department.stats} />


      {/* ==========================================
          DEPARTMENT OVERVIEW
      ========================================== */}

      <section className="relative overflow-hidden bg-slate-50 py-20 lg:py-28">

        {/* Decorative Background */}

        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />

        <div className="absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-cyan-100/40 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">

          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">

            {/* =========================
                CONTENT
            ========================= */}

            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.25,
              }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
              }}
            >

              <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold tracking-wide text-[#0D47A1]">
                About the Department
              </span>

              <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">

                Welcome to{" "}

                <span className="text-[#0D47A1]">
                  {department.shortName}
                </span>

              </h2>

              <div className="mt-6 flex items-center gap-2">
                <div className="h-1 w-16 rounded-full bg-cyan-500" />

                <div className="h-1 w-5 rounded-full bg-[#0D47A1]" />
              </div>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
                {department.description}
              </p>

              <p className="mt-5 max-w-2xl leading-8 text-slate-600">
                The {department.name} is committed to excellence in
                education, research, innovation, and professional
                development. Through academic programs and research
                activities, the department prepares students to address
                complex challenges and contribute meaningfully to
                society and industry.
              </p>

              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.6,
                  delay: 0.25,
                }}
                className="mt-10"
              >

                <Link
                  to={`/departments/${department.slug}/about`}
                  className="group inline-flex items-center gap-3 rounded-xl bg-[#0D47A1] px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-xl"
                >
                  Learn More About the Department

                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

              </motion.div>

            </motion.div>


            {/* =========================
                IMAGE
            ========================= */}

            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.25,
              }}
              transition={{
                duration: 0.9,
                ease: "easeOut",
              }}
              className="relative"
            >

              {/* Decorative Frame */}

              <div className="absolute -right-5 -top-5 h-24 w-24 rounded-2xl border-2 border-cyan-400/40" />

              <div className="absolute -bottom-5 -left-5 h-24 w-24 rounded-2xl border-2 border-[#0D47A1]/20" />


              {/* Image */}

              <div className="relative overflow-hidden rounded-3xl shadow-2xl">

                <img
                  src={department.heroImage}
                  alt={department.name}
                  className="h-[450px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[500px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7">

                  <span className="inline-flex rounded-full bg-cyan-400 px-4 py-1.5 text-sm font-bold text-slate-950">
                    {department.badge}
                  </span>

                  <p className="mt-3 text-2xl font-bold text-white">
                    {department.shortName}
                  </p>

                  <p className="mt-1 text-sm text-slate-200">
                    {department.facultyName}
                  </p>

                </div>

              </div>

            </motion.div>

          </div>


          {/* ==========================================
              DEPARTMENT FOCUS AREAS
          ========================================== */}

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
          >

            {[
              {
                title: "Academic Excellence",
                icon: GraduationCap,
              },
              {
                title: "Research & Innovation",
                icon: Microscope,
              },
              {
                title: "Professional Development",
                icon: Award,
              },
              {
                title: "Community Impact",
                icon: Users,
              },
            ].map((item) => {

              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  transition={{
                    duration: 0.6,
                    ease: "easeOut",
                  }}
                  className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >

                  {/* Hover Accent */}

                  <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-cyan-500 transition-transform duration-300 group-hover:scale-x-100" />


                  {/* Icon */}

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0D47A1] text-cyan-300 shadow-lg shadow-blue-900/10 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon size={30} />
                  </div>


                  <h3 className="mt-6 text-xl font-bold leading-snug text-slate-900 transition-colors duration-300 group-hover:text-[#0D47A1]">
                    {item.title}
                  </h3>


                  <div className="mt-6 h-1 w-8 rounded-full bg-cyan-500 transition-all duration-300 group-hover:w-14" />

                </motion.div>
              );
            })}

          </motion.div>

        </div>
      </section>


      {/* ==========================================
          ACADEMIC PROGRAMS
      ========================================== */}

      <section className="relative overflow-hidden bg-white py-20 lg:py-28">

        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-50 blur-3xl" />

        <div className="absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-cyan-50 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">

          {/* Heading */}

          <motion.div
            initial={{
              opacity: 0,
              y: 35,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="mx-auto max-w-3xl text-center"
          >

            <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold tracking-wide text-[#0D47A1]">
              Academics
            </span>

            <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              Academic{" "}
              <span className="text-[#0D47A1]">
                Programs
              </span>
            </h2>

            <div className="mx-auto mt-6 flex items-center justify-center gap-2">

              <div className="h-1 w-16 rounded-full bg-cyan-500" />

              <div className="h-1 w-5 rounded-full bg-[#0D47A1]" />

            </div>

            <p className="mt-8 text-lg leading-8 text-slate-600">
              Explore the academic programs offered by the{" "}
              {department.name}, designed to develop competent
              professionals and future leaders.
            </p>

          </motion.div>


          {/* Programs */}

          <motion.div
            initial={{
              opacity: 0,
              y: 35,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: 0.8,
              delay: 0.1,
            }}
            className="mt-16"
          >

            <DepartmentPrograms
              department={department}
            />

          </motion.div>

        </div>

      </section>


      {/* ==========================================
          FACULTY & RESEARCH
      ========================================== */}

      <section className="relative overflow-hidden bg-slate-50 py-20 lg:py-28">

        <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-blue-100/40 blur-3xl" />

        <div className="absolute -right-32 top-0 h-72 w-72 rounded-full bg-cyan-100/40 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">

          <motion.div
            initial={{
              opacity: 0,
              y: 35,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.8,
            }}
            className="mx-auto max-w-3xl text-center"
          >

            <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold tracking-wide text-[#0D47A1]">
              People & Discovery
            </span>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Faculty &{" "}
              <span className="text-[#0D47A1]">
                Research
              </span>
            </h2>

            <div className="mx-auto mt-6 flex justify-center gap-2">

              <div className="h-1 w-16 rounded-full bg-cyan-500" />

              <div className="h-1 w-5 rounded-full bg-[#0D47A1]" />

            </div>

            <p className="mt-8 text-lg leading-8 text-slate-600">
              Our academic community combines teaching excellence,
              research expertise, mentorship, and innovation.
            </p>

          </motion.div>


          {/* Cards */}

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="mt-16 grid gap-8 md:grid-cols-2"
          >

            {/* Faculty */}

            <motion.div
              variants={fadeLeft}
              transition={{
                duration: 0.7,
              }}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-10"
            >

              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-cyan-500 transition-transform duration-300 group-hover:scale-x-100" />

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0D47A1] text-cyan-300 shadow-lg shadow-blue-900/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <Users size={30} />
              </div>

              <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
                Faculty
              </p>

              <h3 className="mt-3 text-3xl font-bold text-slate-900">
                Experienced Academic Community
              </h3>

              <div className="mt-4 h-1 w-10 rounded-full bg-cyan-500 transition-all duration-300 group-hover:w-16" />

              <p className="mt-6 leading-8 text-slate-600">
                The {department.name} brings together academics
                and professionals dedicated to teaching, research,
                mentorship, and innovation.
              </p>

              <div className="mt-8 flex items-baseline gap-2">

                <span className="text-5xl font-bold text-[#0D47A1]">
                  {department.stats.faculty}
                </span>

                <span className="text-slate-500">
                  Faculty Members
                </span>

              </div>

              <Link
                to={`/departments/${department.slug}/faculty`}
                className="group/link mt-8 inline-flex items-center gap-2 font-semibold text-[#0D47A1] transition-colors hover:text-cyan-600"
              >
                Meet Our Faculty

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover/link:translate-x-1"
                />
              </Link>

            </motion.div>


            {/* Research */}

            <motion.div
              variants={fadeRight}
              transition={{
                duration: 0.7,
              }}
              className="group relative overflow-hidden rounded-3xl bg-[#0D1B2A] p-8 text-white shadow-xl sm:p-10"
            >

              <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />

              <div className="relative z-10">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-300/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Microscope size={30} />
                </div>

                <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">
                  Research & Innovation
                </p>

                <h3 className="mt-3 text-3xl font-bold">
                  Creating Knowledge and Impact
                </h3>

                <div className="mt-4 h-1 w-10 rounded-full bg-cyan-400 transition-all duration-300 group-hover:w-16" />

                <p className="mt-6 leading-8 text-slate-300">
                  Research within the {department.name} contributes
                  to scientific advancement, technological innovation,
                  and solutions to real-world challenges.
                </p>

                <div className="mt-8 flex items-baseline gap-2">

                  <span className="text-5xl font-bold text-cyan-300">
                    {department.stats.researchProjects}
                  </span>

                  <span className="text-slate-400">
                    Research Projects
                  </span>

                </div>

                <Link
                  to={`/departments/${department.slug}/research`}
                  className="group/link mt-8 inline-flex items-center gap-2 font-semibold text-cyan-300 transition-colors hover:text-white"
                >
                  Explore Research

                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover/link:translate-x-1"
                  />
                </Link>

              </div>

            </motion.div>

          </motion.div>

        </div>

      </section>


      {/* ==========================================
          DEPARTMENT IDENTITY
      ========================================== */}

      <section className="relative overflow-hidden bg-white py-20 lg:py-28">

        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-blue-50 blur-3xl" />

        <div className="absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-cyan-50 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.8,
            }}
            className="group relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0D47A1] to-[#1565C0] px-8 py-12 shadow-xl md:px-12"
          >

            {/* Decorative Circle */}

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative z-10 max-w-3xl">

              <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">
                Our Community
              </p>

              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Building the Future Through{" "}
                {department.shortName}
              </h2>

              <div className="mt-5 h-1 w-12 rounded-full bg-cyan-400 transition-all duration-300 group-hover:w-20" />

              <p className="mt-6 text-lg leading-8 text-blue-100">
                With{" "}
                <strong className="text-white">
                  {department.stats.students}
                </strong>{" "}
                students,{" "}
                <strong className="text-white">
                  {department.stats.faculty}
                </strong>{" "}
                faculty members, and{" "}
                <strong className="text-white">
                  {department.stats.researchProjects}
                </strong>{" "}
                research projects, the department continues to
                advance education, research, and innovation.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <Link
                  to={`/departments/${department.slug}/about`}
                  className="group/link inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-[#0D47A1] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-50"
                >
                  About the Department

                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover/link:translate-x-1"
                  />
                </Link>

                <Link
                  to={`/departments/${department.slug}/programs`}
                  className="inline-flex items-center rounded-xl border border-white/40 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
                >
                  Explore Programs
                </Link>

              </div>

            </div>

          </motion.div>

        </div>

      </section>


      {/* ==========================================
          FINAL CTA
      ========================================== */}

      <section className="relative overflow-hidden bg-slate-50 py-20 lg:py-28">

        <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-blue-100/40 blur-3xl" />

        <div className="absolute -right-32 top-0 h-72 w-72 rounded-full bg-cyan-100/40 blur-3xl" />

        <motion.div
          initial={{
            opacity: 0,
            y: 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 0.8,
          }}
          className="relative z-10 mx-auto max-w-4xl px-6 text-center"
        >

          <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold tracking-wide text-[#0D47A1]">
            Discover More
          </span>

          <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Explore{" "}
            <span className="text-[#0D47A1]">
              {department.shortName}
            </span>
          </h2>

          <div className="mx-auto mt-6 flex justify-center gap-2">

            <div className="h-1 w-16 rounded-full bg-cyan-500" />

            <div className="h-1 w-5 rounded-full bg-[#0D47A1]" />

          </div>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-600">
            Learn more about our academic programs, research,
            faculty, and opportunities within the department.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <Link
              to={`/departments/${department.slug}/about`}
              className="group inline-flex items-center gap-3 rounded-xl bg-[#0D47A1] px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-xl"
            >
              About Us

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to={`/departments/${department.slug}/programs`}
              className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-[#0D47A1] hover:text-[#0D47A1] hover:shadow-md"
            >
              Academic Programs
            </Link>

          </div>

        </motion.div>

      </section>

    </main>
  );
}
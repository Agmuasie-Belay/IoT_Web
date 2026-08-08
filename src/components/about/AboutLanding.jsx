import { Link } from "react-router-dom";

import { motion } from "framer-motion";

import {
  ArrowRight,
  GraduationCap,
  Microscope,
  Cpu,
  Users,
  Eye,
  Target,
  Gem,
  CheckCircle,
  LucideBuilding2,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";

import heroImage from "../../assets/img/campus/iot-campus.jpg";
import directorImage from "../../assets/img/profile/director.png";

const focusAreas = [
  {
    title: "Quality Education",
    icon: GraduationCap,
  },
  {
    title: "Research Excellence",
    icon: Microscope,
  },
  {
    title: "Innovation",
    icon: Cpu,
  },
  {
    title: "Community Engagement",
    icon: Users,
  },
];

const coreValues = [
  "Academic Excellence",
  "Innovation",
  "Integrity",
  "Research Excellence",
  "Partnership",
  "Social Responsibility",
];

export default function AboutLanding() {
  return (
    <main className="bg-white">
      {/* Institute Overview */}

      <section className="relative overflow-hidden bg-slate-50 py-20 lg:py-28">
        {/* Decorative Background */}
        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />
        <div className="absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-yellow-100/50 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          {/* Main Introduction */}
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold tracking-wide text-blue-900">
                About the Institute
              </span>

              <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-blue-950 sm:text-5xl">
                Building Technology Leaders for{" "}
                <span className="text-yellow-500">
                  National and Global Impact
                </span>
              </h2>

              <div className="mt-6 flex items-center gap-2">
                <div className="h-1 w-16 rounded-full bg-yellow-500" />
                <div className="h-1 w-5 rounded-full bg-blue-900" />
              </div>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
                The Institute of Technology at the University of Gondar is a
                leading engineering institution committed to excellence in
                education, research, innovation, entrepreneurship, and community
                engagement. Through multidisciplinary collaboration and modern
                learning environments, the Institute prepares graduates capable
                of addressing complex technological challenges.
              </p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="mt-10"
              >
                <Link
                  to="/about/overview"
                  className="group inline-flex items-center gap-3 rounded-xl bg-blue-900 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-xl"
                >
                  Explore Institute Overview
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            </motion.div>

            {/* Institute Image */}
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="relative"
            >
              <div className="absolute -right-5 -top-5 h-24 w-24 rounded-2xl border-2 border-yellow-400/40" />

              <div className="absolute -bottom-5 -left-5 h-24 w-24 rounded-2xl border-2 border-blue-900/20" />

              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src={heroImage}
                  alt="Institute of Technology campus"
                  className="h-[450px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[500px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <p className="text-sm font-semibold uppercase tracking-wider text-yellow-400">
                    University of Gondar
                  </p>

                  <p className="mt-1 text-2xl font-bold text-white">
                    Institute of Technology
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Focus Areas */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.12,
                },
              },
            }}
            className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
          >
            {focusAreas.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: 35,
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
                  className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  {/* Hover Accent */}
                  <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-yellow-500 transition-transform duration-300 group-hover:scale-x-100" />

                  {/* Icon */}
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-900 text-yellow-400 shadow-lg shadow-blue-900/10 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon size={30} />
                  </div>

                  {/* Content */}
                  <h3 className="mt-6 text-xl font-bold leading-snug text-slate-900 transition-colors duration-300 group-hover:text-blue-900">
                    {item.title}
                  </h3>

                  {/* Bottom Accent */}
                  <div className="mt-6 h-1 w-8 rounded-full bg-yellow-500 transition-all duration-300 group-hover:w-14" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}

      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        {/* Decorative Background */}
        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-50 blur-3xl" />
        <div className="absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-yellow-50 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold tracking-wide text-blue-900">
              Our Direction
            </span>

            <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-blue-950 sm:text-5xl">
              Guided by Purpose, Driven by{" "}
              <span className="text-yellow-500">Excellence</span>
            </h2>

            <div className="mx-auto mt-6 flex items-center justify-center gap-2">
              <div className="h-1 w-16 rounded-full bg-yellow-500" />
              <div className="h-1 w-5 rounded-full bg-blue-900" />
            </div>

            <p className="mt-8 text-lg leading-8 text-slate-600">
              Our vision, mission, and core values provide the strategic
              foundation that guides education, research, innovation, and
              institutional development.
            </p>
          </motion.div>

          {/* Vision & Mission */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
            className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2"
          >
            {/* Vision */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -40 },
                visible: { opacity: 1, x: 0 },
              }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-10"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-yellow-500 transition-transform duration-300 group-hover:scale-x-100" />

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-900 text-yellow-400 shadow-lg shadow-blue-900/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <Eye size={30} />
              </div>

              <h3 className="mt-8 text-3xl font-bold text-blue-900">Vision</h3>

              <div className="mt-4 h-1 w-10 rounded-full bg-yellow-500 transition-all duration-300 group-hover:w-16" />

              <p className="mt-6 text-lg leading-8 text-slate-600">
                To become a leading Institute of Technology recognized
                nationally and internationally for excellence in engineering
                education, research, innovation, and technological advancement.
              </p>
            </motion.div>

            {/* Mission */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: 40 },
                visible: { opacity: 1, x: 0 },
              }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-10"
            >
              <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-yellow-500 transition-transform duration-300 group-hover:scale-x-100" />

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-900 text-yellow-400 shadow-lg shadow-blue-900/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <Target size={30} />
              </div>

              <h3 className="mt-8 text-3xl font-bold text-blue-900">Mission</h3>

              <div className="mt-4 h-1 w-10 rounded-full bg-yellow-500 transition-all duration-300 group-hover:w-16" />

              <p className="mt-6 text-lg leading-8 text-slate-600">
                To provide quality engineering education, conduct impactful
                research, foster innovation, and produce competent graduates
                capable of addressing national and global challenges.
              </p>
            </motion.div>
          </motion.div>

          {/* Core Values */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="group relative mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-blue-950 p-8 shadow-xl sm:p-10"
          >
            {/* Background Decoration */}
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-800/40 blur-3xl" />

            <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-yellow-400 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Gem size={30} />
                </div>

                <h3 className="mt-7 text-3xl font-bold text-white">
                  Core Values
                </h3>

                <div className="mt-4 h-1 w-10 rounded-full bg-yellow-500 transition-all duration-300 group-hover:w-16" />

                <p className="mt-6 text-lg leading-8 text-blue-100">
                  Our core values shape the culture, decisions, relationships,
                  and professional standards that guide the Institute and its
                  community toward excellence and meaningful impact.
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  to="/about/vision-mission"
                  className="group/link inline-flex items-center gap-3 rounded-xl bg-yellow-500 px-6 py-3.5 font-semibold text-blue-950 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-yellow-400 hover:shadow-xl"
                >
                  Explore Vision, Mission & Core Values
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover/link:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Director Section Preview */}

      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-blue-50 blur-3xl opacity-60" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-yellow-50 blur-3xl opacity-60" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold tracking-wide text-blue-900">
              Leadership & Vision
            </span>

            <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-blue-950 sm:text-5xl">
              Message from the <span className="text-yellow-500">Director</span>
            </h2>

            <div className="mt-6 flex items-center gap-2">
              <div className="h-1 w-16 rounded-full bg-yellow-500" />
              <div className="h-1 w-4 rounded-full bg-blue-900" />
            </div>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
              The Director provides strategic leadership to strengthen academic
              excellence, research, innovation, industry collaboration, and
              institutional development. Through visionary leadership, the
              Institute continues to produce competent engineers and researchers
              capable of addressing national and global challenges.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-10"
            >
              <Link
                to="/about/director"
                className="group inline-flex items-center gap-3 rounded-xl bg-blue-900 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-xl"
              >
                Read Director's Message
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* Director Image */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -right-5 -top-5 h-24 w-24 rounded-2xl border-2 border-yellow-400/40" />

            <div className="absolute -bottom-5 -left-5 h-24 w-24 rounded-2xl border-2 border-blue-900/20" />

            <div className="relative overflow-hidden rounded-3xl bg-slate-100 shadow-2xl">
              <img
                src={directorImage}
                alt="Director of the Institute of Technology"
                className="h-[450px] w-full object-cover object-top transition-transform duration-700 hover:scale-105 sm:h-[500px]"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-blue-950/80 via-blue-950/20 to-transparent px-6 pb-6 pt-20">
                <p className="text-sm font-medium uppercase tracking-wider text-yellow-400">
                  Institute of Technology
                </p>

                <p className="mt-1 text-xl font-bold text-white">
                  Office of the Director
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Director's Office */}
      <section className="py-20 border-b border-slate-200">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-500">
            Administration
          </span>

          <h2 className="mt-3 text-4xl font-bold text-blue-900">
            Director's Office
          </h2>

          <div className="w-20 h-1 bg-yellow-500 rounded-full mt-5"></div>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            The Director's Office serves as the executive leadership office of
            the Institute of Technology. It coordinates strategic planning,
            academic leadership, institutional governance, quality assurance,
            international collaboration, and administrative support for the
            Institute.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 hover:shadow-lg transition">
            <LucideBuilding2 className="text-blue-900 mb-5" size={34} />

            <h3 className="text-xl font-bold text-slate-900">
              Leadership Structure
            </h3>

            <p className="mt-4 text-slate-600 leading-7">
              Learn about the Director, Associate Directors, coordinators, and
              administrative units supporting the Institute.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 hover:shadow-lg transition">
            <Users className="text-blue-900 mb-5" size={34} />

            <h3 className="text-xl font-bold text-slate-900">
              Office Directory
            </h3>

            <p className="mt-4 text-slate-600 leading-7">
              Search office holders, departments, contact details, and
              administrative responsibilities.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 hover:shadow-lg transition">
            <Phone className="text-blue-900 mb-5" size={34} />

            <h3 className="text-xl font-bold text-slate-900">Contact Office</h3>

            <p className="mt-4 text-slate-600 leading-7">
              Reach the Director's Office regarding institutional matters,
              partnerships, official communication, and appointments.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <Link
            to="/about/directors-office"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-900 text-white font-semibold hover:bg-blue-800 transition"
          >
            Explore Director's Office
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Visit the Institute */}
      <section className="relative overflow-hidden bg-slate-50 py-20 lg:py-28">
  {/* Decorative Background */}
  <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />
  <div className="absolute -right-32 top-0 h-72 w-72 rounded-full bg-yellow-100/50 blur-3xl" />

  <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">

    {/* Content */}
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold tracking-wide text-blue-900">
        Visit
      </span>

      <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-blue-950 sm:text-5xl">
        Visit the{" "}
        <span className="text-yellow-500">Institute</span>
      </h2>

      <div className="mt-6 flex items-center gap-2">
        <div className="h-1 w-16 rounded-full bg-yellow-500" />
        <div className="h-1 w-5 rounded-full bg-blue-900" />
      </div>

      <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
        Whether you are a prospective student, researcher, industry partner,
        alumnus, or visitor, the Institute welcomes you to explore our
        modern learning environment, laboratories, research centers, and
        vibrant academic community.
      </p>

      {/* Visit Information */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
        className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2"
      >
        {/* Location */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 25 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6 }}
          className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-900 text-yellow-400 transition-transform duration-300 group-hover:scale-110">
            <MapPin size={24} />
          </div>

          <h4 className="mt-5 font-bold text-slate-900">
            Campus Location
          </h4>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Find directions, maps, and transportation information.
          </p>
        </motion.div>

        {/* Office Hours */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 25 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6 }}
          className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-900 text-yellow-400 transition-transform duration-300 group-hover:scale-110">
            <Clock size={24} />
          </div>

          <h4 className="mt-5 font-bold text-slate-900">
            Office Hours
          </h4>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            View opening hours, visitor notices, and appointment
            information.
          </p>
        </motion.div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-10"
      >
        <Link
          to="/about/visit"
          className="group inline-flex items-center gap-3 rounded-xl bg-blue-900 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-xl"
        >
          Plan Your Visit

          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </motion.div>
    </motion.div>

    {/* Visual / Map Placeholder */}
    <motion.div
      initial={{ opacity: 0, x: 50, scale: 0.96 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="relative"
    >
      <div className="absolute -right-5 -top-5 h-24 w-24 rounded-2xl border-2 border-yellow-400/40" />

      <div className="absolute -bottom-5 -left-5 h-24 w-24 rounded-2xl border-2 border-blue-900/20" />

      <div className="relative flex h-[450px] overflow-hidden rounded-3xl bg-blue-950 shadow-2xl sm:h-[500px]">

        {/* Map-style visual */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-[15%] top-[20%] h-px w-[70%] rotate-12 bg-white" />
          <div className="absolute left-[5%] top-[50%] h-px w-[90%] -rotate-6 bg-white" />
          <div className="absolute left-[25%] top-[75%] h-px w-[65%] rotate-3 bg-white" />

          <div className="absolute left-[30%] top-0 h-full w-px rotate-[20deg] bg-white" />
          <div className="absolute left-[65%] top-0 h-full w-px -rotate-[15deg] bg-white" />
        </div>

        {/* Location Marker */}
        <motion.div
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-yellow-500 shadow-2xl shadow-yellow-500/30">
            <MapPin size={38} className="text-blue-950" />
          </div>
        </motion.div>

        {/* Visual Information */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-950 via-blue-950/90 to-transparent p-8 pt-24">
          <p className="text-sm font-semibold uppercase tracking-wider text-yellow-400">
            University of Gondar
          </p>

          <h3 className="mt-2 text-2xl font-bold text-white">
            Institute of Technology
          </h3>

          <p className="mt-2 max-w-md text-sm leading-6 text-blue-100">
            Discover our campus, academic facilities, laboratories,
            research environment, and community.
          </p>
        </div>
      </div>
    </motion.div>

  </div>
</section>
    </main>
  );
}

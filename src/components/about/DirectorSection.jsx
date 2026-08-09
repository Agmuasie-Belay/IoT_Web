import { motion } from "framer-motion";
import {
  GraduationCap,
  Microscope,
  Handshake,
  Cpu,
  Mail,
  Phone,
  MapPin,
  Quote,
  ArrowUpRight,
} from "lucide-react";

import directorImage from "../../assets/img/profile/director.png";

const priorities = [
  {
    title: "Academic Excellence",
    description: "Strengthening quality engineering education through modern curricula, outcome-based learning, and continuous quality improvement.",
    icon: GraduationCap,
  },
  {
    title: "Research & Innovation",
    description: "Promoting impactful research, interdisciplinary collaboration, and technology-driven innovation.",
    icon: Microscope,
  },
  {
    title: "Industry Partnership",
    description: "Building sustainable partnerships with industries, government organizations, and international institutions.",
    icon: Handshake,
  },
  {
    title: "Digital Transformation",
    description: "Advancing digital technologies, smart learning environments, and institutional modernization.",
    icon: Cpu,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

export default function DirectorSection() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16 xl:px-12">
        {/* Section Header */}
        <motion.div variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-blue-800" />
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-800">Director's Office</span>
          </div>

          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">Scientific Director of the Institute of Technology</h1>

          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">Leadership committed to academic excellence, research, innovation, industry collaboration, and sustainable technological development.</p>
        </motion.div>

        {/* Director Profile */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} className="grid items-center gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Image */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
              <img src={directorImage} alt="Dr. Abebe Worku Mekonnen, Scientific Director of the Institute of Technology" className="aspect-[4/5] w-full object-cover object-top" />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent p-6 pt-16">
                <p className="text-sm font-medium text-blue-100">Institute of Technology</p>
                <h4 className="mt-1 text-xl font-bold text-white">Dr. Abebe Worku Mekonnen</h4>
                <p className="mt-1 text-sm text-slate-200">Scientific Director</p>
              </div>
            </div>
          </motion.div>

          {/* Biography */}
          <motion.div variants={itemVariants} className="lg:col-span-3">
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-yellow-600">Leadership Profile</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Dr. Abebe Worku Mekonnen</h2>
            </div>

            <div className="space-y-5 text-base leading-8 text-slate-600 sm:text-lg">
              <p>
                <a href="https://faculty.uog.edu.et/abebe-worku" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 font-semibold text-blue-900 transition-colors hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                  Dr. Abebe Worku Mekonnen
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>{" "}
                is a Professor of Civil Engineering and the Scientific Director of the Institute of Technology, University of Gondar. He received his PhD from the Indian Institute of Technology Bombay in 2019.
              </p>

              <p>His academic interests include engineering education, infrastructure development, geotechnical engineering, research leadership, technological innovation, and sustainable development. Throughout his academic career, he has contributed extensively to teaching, research, supervision, and institutional leadership.</p>
            </div>

            {/* Profile Tags */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800">Professor</span>
              <span className="rounded-full bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700">PhD – IIT Bombay</span>
              <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">Civil Engineering</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Director's Message */}
        <motion.section variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} className="mt-20">
          <div className="relative overflow-hidden rounded-2xl bg-blue-950 px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
            <Quote className="absolute right-6 top-6 h-24 w-24 text-blue-300/10 sm:right-10 sm:top-8 sm:h-32 sm:w-32" />

            <div className="relative max-w-4xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-yellow-400" />
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-yellow-400">Message from the Director</span>
              </div>

              <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">Welcome to the Institute of Technology</h2>

              <div className="mt-7 space-y-5 text-base leading-8 text-blue-100 sm:text-lg">
                <p>It is my pleasure to welcome you to the Institute of Technology. Our mission is to educate future engineers, innovators, and researchers capable of addressing the technological challenges of our nation and beyond.</p>

                <p>Through excellence in teaching, impactful research, industry collaboration, and community engagement, we continue building an institution that inspires innovation, entrepreneurship, and sustainable technological development.</p>
              </div>

              <div className="mt-8 border-l-2 border-yellow-400 pl-5">
                <p className="font-bold text-white">Dr. Abebe Worku Mekonnen</p>
                <p className="mt-1 text-sm font-medium text-yellow-400">Scientific Director</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Leadership Priorities */}
        <motion.section variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} className="mt-20">
          <motion.div variants={itemVariants} className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-blue-800" />
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-800">Strategic Direction</span>
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">Leadership Strategic Priorities</h2>

            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">The Director's Office is committed to strengthening education, research, innovation, and institutional partnerships.</p>
          </motion.div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {priorities.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div key={item.title} variants={itemVariants} whileHover={{ y: -5 }} transition={{ duration: 0.2 }} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-800 transition-colors duration-300 group-hover:bg-blue-800 group-hover:text-yellow-400">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Contact */}
        <motion.section variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} className="mt-20">
          <motion.div variants={itemVariants} className="mb-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-blue-800" />
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-800">Contact & Visiting</span>
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Director's Office</h2>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2">
            {/* Contact Information */}
            <motion.div variants={itemVariants} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <h3 className="text-xl font-bold text-slate-900">Office Information</h3>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-800">
                    <MapPin className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">Location</p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">Institute of Technology, University of Gondar, Gondar, Ethiopia</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-800">
                    <Mail className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">Email</p>
                    <a href="mailto:director.iot@uog.edu.et" className="mt-1 block text-sm text-slate-600 transition-colors hover:text-blue-800">director.iot@uog.edu.et</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-800">
                    <Phone className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">Telephone</p>
                    <p className="mt-1 text-sm text-slate-600">+251 XX XXX XXXX</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Office Hours */}
            <motion.div variants={itemVariants} className="rounded-2xl bg-blue-950 p-6 text-white sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-yellow-400">
                  <Phone className="h-5 w-5" />
                </div>

                <h3 className="text-xl font-bold">Office Hours</h3>
              </div>

              <div className="space-y-5">
                <div>
                  <p className="text-sm text-blue-200">Monday – Friday</p>
                  <p className="mt-1 text-lg font-semibold text-white">8:00 AM – 5:00 PM</p>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <p className="text-sm leading-7 text-blue-100">Visitors are encouraged to schedule appointments through the Director's Office prior to visiting.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </section>
  );
}
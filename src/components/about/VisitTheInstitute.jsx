import {
  MapPin,
  Plane,
  Car,
  Clock,
  Users,
  GraduationCap,
  Building2,
  Accessibility,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import campusImage from "../../assets/img/campus/iot-campus.jpg";

export default function Visit() {
  return (
    <main className="bg-white overflow-hidden">

      {/* Hero */}

      <section className="relative h-[80vh] min-h-[620px] flex items-center justify-center overflow-hidden">

        <img
          src={campusImage}
          alt="University of Gondar Institute of Technology Campus"
          className="absolute inset-0 h-full w-full object-cover scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-900/70 to-blue-900/40"></div>

        <div className="absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_at_top_right,rgba(250,204,21,0.18),transparent_45%)]"></div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10 max-w-7xl mx-auto px-6 w-full"
        >
          <div className="max-w-3xl">

            <span className="inline-flex rounded-full border border-yellow-400/30 bg-yellow-400/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-yellow-300 backdrop-blur-md">
              Visit the Institute
            </span>

            <h1 className="mt-8 text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white">
              Experience Engineering,
              <span className="block text-yellow-400">
                Innovation & Excellence
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-xl leading-9 text-blue-100">
              Discover our vibrant campus, modern laboratories, distinguished
              faculty, and innovative learning environment shaping the next
              generation of engineers and technology leaders.
            </p>

            <div className="mt-12 flex flex-wrap gap-5">

              <a
                href="#visit-info"
                className="inline-flex items-center gap-3 rounded-xl bg-yellow-400 px-7 py-4 font-semibold text-blue-900 shadow-xl transition duration-300 hover:scale-105 hover:bg-yellow-300"
              >
                Plan Your Visit
                <ArrowRight size={20} />
              </a>

              <a
                href="#directions"
                className="inline-flex items-center gap-3 rounded-xl border border-white/30 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-xl transition duration-300 hover:bg-white/20"
              >
                Campus Directions
              </a>

            </div>

          </div>
        </motion.div>

      </section>

      {/* Introduction */}

      <section className="relative py-24">

        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-blue-200/20 blur-3xl"></div>

        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-yellow-200/20 blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl mx-auto text-center"
          >

            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-500">
              Welcome
            </span>

            <h2 className="mt-4 text-5xl font-bold text-blue-900">
              Explore Our Campus
            </h2>

            <div className="w-24 h-1 bg-yellow-500 rounded-full mx-auto mt-6"></div>

            <p className="mt-8 text-lg leading-9 text-slate-600">
              Whether you are a prospective student, researcher, academic
              collaborator, development partner, industry representative, or
              visitor, the Institute of Technology warmly welcomes you to
              experience one of Ethiopia's leading engineering and technology
              institutions.
            </p>

          </motion.div>

          <div className="grid gap-8 md:grid-cols-3 mt-20">

            {[
              {
                icon: GraduationCap,
                title: "Prospective Students",
                text: "Explore our academic programs, laboratories, and student life.",
              },
              {
                icon: Users,
                title: "Academic Partners",
                text: "Collaborate in research, innovation, and international partnerships.",
              },
              {
                icon: Building2,
                title: "Industry",
                text: "Engage with talented graduates, researchers, and technology initiatives.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="rounded-3xl border border-white/30 bg-white/70 backdrop-blur-xl p-10 shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-900 text-yellow-400">
                    <Icon size={30} />
                  </div>

                  <h3 className="mt-8 text-2xl font-bold text-blue-900">
                    {item.title}
                  </h3>

                  <p className="mt-5 leading-8 text-slate-600">
                    {item.text}
                  </p>

                </motion.div>
              );
            })}

          </div>

        </div>

      </section>
            {/* Directions & Visitor Information */}

      <section id="directions" className="relative bg-slate-50 py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center max-w-3xl mx-auto">

            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-500">
              Visitor Guide
            </span>

            <h2 className="mt-4 text-5xl font-bold text-blue-900">
              Plan Your Journey
            </h2>

            <div className="w-24 h-1 bg-yellow-500 rounded-full mx-auto mt-6"></div>

            <p className="mt-8 text-lg leading-9 text-slate-600">
              Everything you need to know before visiting the Institute of
              Technology—from transportation and directions to visitor
              services and campus accessibility.
            </p>

          </div>

          <div className="grid lg:grid-cols-2 gap-10 mt-20">

            {/* Getting Here */}

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
              className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl p-10 shadow-xl"
            >

              <div className="flex items-center gap-4 mb-8">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-900 text-yellow-400">
                  <MapPin size={30} />
                </div>

                <div>

                  <h3 className="text-3xl font-bold text-blue-900">
                    Getting Here
                  </h3>

                  <p className="text-slate-500">
                    Travel information and campus location
                  </p>

                </div>

              </div>

              <p className="leading-8 text-slate-600">
                The Institute of Technology is located on the main campus of
                the University of Gondar in the historic city of Gondar,
                Ethiopia, offering convenient access for students, visitors,
                researchers, and partners.
              </p>

              <div className="mt-10 space-y-8">

                <div className="flex gap-5">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
                    <Plane size={22} />
                  </div>

                  <div>

                    <h4 className="text-xl font-semibold text-blue-900">
                      By Air
                    </h4>

                    <p className="mt-2 leading-8 text-slate-600">
                      Gondar Airport (GDQ) is approximately 20 km from the
                      campus with multiple daily flights connecting through
                      Addis Ababa Bole International Airport (ADD).
                    </p>

                  </div>

                </div>

                <div className="flex gap-5">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
                    <Car size={22} />
                  </div>

                  <div>

                    <h4 className="text-xl font-semibold text-blue-900">
                      By Road
                    </h4>

                    <p className="mt-2 leading-8 text-slate-600">
                      Gondar is connected by paved highways to Addis Ababa and
                      major Ethiopian cities, with regular public transport and
                      private travel services available.
                    </p>

                  </div>

                </div>

              </div>

              <div className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 p-8">

                <h4 className="text-xl font-bold text-blue-900">
                  Campus Address
                </h4>

                <div className="mt-5 space-y-2 text-slate-700 leading-8">

                  <p><strong>Institute of Technology</strong></p>

                  <p>University of Gondar</p>

                  <p>Fasil Campus, Atse Tewodros Road</p>

                  <p>Gondar, Amhara Region, Ethiopia</p>

                  <p><strong>Postal Code:</strong> 196</p>

                </div>

              </div>

            </motion.div>

            {/* Visitor Information */}

            <motion.div
              id="visit-info"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
              className="rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl p-10 shadow-xl"
            >

              <div className="flex items-center gap-4 mb-8">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-900 text-yellow-400">
                  <Users size={30} />
                </div>

                <div>

                  <h3 className="text-3xl font-bold text-blue-900">
                    Visitor Information
                  </h3>

                  <p className="text-slate-500">
                    Helpful information before your visit
                  </p>

                </div>

              </div>

              <div className="space-y-10">

                <div className="flex gap-5">

                  <Clock className="mt-1 text-yellow-500" size={28} />

                  <div>

                    <h4 className="text-xl font-semibold text-blue-900">
                      Office Hours
                    </h4>

                    <ul className="mt-3 space-y-2 text-slate-600 leading-8">
                      <li>Monday – Thursday: 8:00 AM – 5:00 PM</li>
                      <li>Friday: 8:00 AM – 12:00 PM</li>
                      <li>Saturday – Sunday: Closed</li>
                      <li>Public Holidays: Closed</li>
                    </ul>

                  </div>

                </div>

                <div className="flex gap-5">

                  <GraduationCap className="mt-1 text-yellow-500" size={28} />

                  <div>

                    <h4 className="text-xl font-semibold text-blue-900">
                      Campus Tours
                    </h4>

                    <p className="mt-3 leading-8 text-slate-600">
                      Guided campus visits are available by appointment for
                      prospective students, researchers, institutional
                      delegations, and international visitors. Tours include
                      laboratories, libraries, innovation facilities, and
                      learning spaces.
                    </p>

                  </div>

                </div>

                <div className="flex gap-5">

                  <Accessibility className="mt-1 text-yellow-500" size={28} />

                  <div>

                    <h4 className="text-xl font-semibold text-blue-900">
                      Accessibility
                    </h4>

                    <p className="mt-3 leading-8 text-slate-600">
                      Accessible routes are available throughout major campus
                      facilities. Visitors requiring additional assistance are
                      encouraged to contact the Institute before arrival.
                    </p>

                  </div>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </section>
            {/* Plan Your Visit */}

      <section className="relative py-24 overflow-hidden">

        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-200/20 blur-3xl"></div>

        <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-yellow-200/20 blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6">

          <div className="text-center max-w-3xl mx-auto">

            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-500">
              Opportunities
            </span>

            <h2 className="mt-4 text-5xl font-bold text-blue-900">
              Plan Your Visit
            </h2>

            <div className="w-24 h-1 bg-yellow-500 rounded-full mx-auto mt-6"></div>

            <p className="mt-8 text-lg leading-9 text-slate-600">
              Whether you are exploring academic programs, seeking research
              collaboration, or establishing industry partnerships, we look
              forward to welcoming you to our campus.
            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-3 mt-20">

            {[
              {
                icon: GraduationCap,
                title: "Prospective Students",
                description:
                  "Schedule a campus visit, explore laboratories, meet academic advisors, and discover undergraduate and postgraduate opportunities.",
                button: "Admissions Information",
                href: "/admissions",
              },
              {
                icon: Users,
                title: "Academic Visitors",
                description:
                  "Collaborate with our faculty members, visit research centers, and explore international academic partnerships and exchange opportunities.",
                button: "Research Collaboration",
                href: "/research",
              },
              {
                icon: Building2,
                title: "Industry Partners",
                description:
                  "Connect with researchers, innovation centers, technology transfer initiatives, and highly talented engineering graduates.",
                button: "Partnership Opportunities",
                href: "/partnership",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, delay: index * 0.15 }}
                  whileHover={{ y: -10 }}
                  className="group relative overflow-hidden rounded-3xl border border-white/40 bg-white/70 backdrop-blur-xl p-10 shadow-xl transition-all duration-500 hover:shadow-2xl"
                >

                  <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-br from-blue-50 to-yellow-50"></div>

                  <div className="relative">

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-900 text-yellow-400 shadow-lg transition duration-300 group-hover:scale-110">

                      <Icon size={30} />

                    </div>

                    <h3 className="mt-8 text-2xl font-bold text-blue-900">
                      {item.title}
                    </h3>

                    <p className="mt-5 leading-8 text-slate-600">
                      {item.description}
                    </p>

                    <a
                      href={item.href}
                      className="mt-10 inline-flex items-center gap-3 rounded-xl bg-blue-900 px-6 py-3 font-semibold text-white transition duration-300 hover:bg-blue-800"
                    >
                      {item.button}
                      <ArrowRight size={18} />
                    </a>

                  </div>

                </motion.article>
              );
            })}

          </div>

        </div>

      </section>

    </main>
  );
}
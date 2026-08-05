import { Award, GraduationCap, Microscope } from "lucide-react";
import { milestones } from "../../data/milestones";
import { motion } from "framer-motion";

export default function History() {
  return (
    <main className="bg-white">
      {/* Hero */}

      <section className="bg-slate-50 py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-500">
            About the Institute
          </span>

          <h1 className="mt-4 text-5xl font-bold text-blue-900">Our History</h1>

          <div className="w-24 h-1 bg-yellow-500 rounded-full mx-auto mt-6"></div>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Since its establishment, the Institute of Technology at the
            University of Gondar has remained committed to engineering
            education, scientific research, innovation, and technological
            advancement while contributing to Ethiopia's sustainable development
            and global competitiveness.
          </p>
        </div>
      </section>

      {/* Story */}

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-500">
                Our Journey
              </span>

              <h2 className="mt-3 text-4xl font-bold text-blue-900">
                A Tradition of Excellence
              </h2>

              <div className="w-20 h-1 bg-yellow-500 rounded-full mt-5"></div>

              <p className="mt-8 text-lg leading-8 text-slate-600">
                The Institute of Technology has evolved into one of Ethiopia's
                leading engineering institutions by combining academic
                excellence, impactful research, technological innovation, and
                meaningful engagement with industry and society.
              </p>

              <p className="mt-6 text-lg leading-8 text-slate-600">
                Today the Institute offers diverse engineering disciplines,
                supports multidisciplinary research, strengthens innovation
                ecosystems, and prepares graduates capable of addressing complex
                national and global challenges.
              </p>
            </div>

            <div className="rounded-3xl bg-blue-900 p-12 text-white shadow-2xl">
              <h3 className="text-3xl font-bold">Our Legacy</h3>

              <p className="mt-6 leading-8 text-blue-100">
                For decades, the Institute has produced highly skilled
                engineers, researchers, innovators, and leaders who continue to
                contribute to national development, industrial transformation,
                and scientific advancement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}

      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-200/20 blur-3xl"></div>

      <div className="absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-yellow-200/20 blur-3xl"></div>

      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-500">
              Timeline
            </span>

            <h2 className="mt-4 text-5xl font-bold text-blue-900">
              Milestones & Foundations
            </h2>

            <div className="w-24 h-1 bg-yellow-500 rounded-full mx-auto mt-6"></div>
          </div>

          <div className="relative mt-24">
            {/* Center Line */}

            <div className="absolute left-1/2 top-0 hidden h-full w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-700 via-blue-300 to-yellow-400 lg:block"></div>

            <div className="space-y-20">
              {milestones.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{
                    opacity: 0,
                    x: index % 2 === 0 ? -80 : 80,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, delay: index * 0.1 }}
                  className={`relative flex flex-col lg:flex-row items-center ${index % 2 === 0 ? "" : "lg:flex-row-reverse"}`}
                >
                  {/* IMAGE */}

                  <div className="w-full lg:w-5/12 mb-8 lg:mb-0">
                    <div className="group overflow-hidden rounded-3xl border border-white/30 bg-white/30 backdrop-blur-xl shadow-xl">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                    </div>
                  </div>

                  {/* YEAR */}

                  <div className="relative z-20 my-8 flex justify-center lg:my-0 lg:w-2/12">
                    <motion.div
                      whileHover={{
                        scale: 1.12,
                        rotate: 6,
                      }}
                      className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-blue-900 to-blue-700 text-2xl font-bold text-white shadow-2xl"
                    >
                      {item.year}
                    </motion.div>
                  </div>

                  {/* CONTENT */}

                  <div className="w-full lg:w-5/12">
                    <div className="group rounded-3xl border border-white/30 bg-white/60 backdrop-blur-xl p-8 shadow-xl transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
                      <h3 className="text-2xl font-bold text-blue-900">
                        {item.title}
                      </h3>

                      <p className="mt-4 leading-8 text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Future */}

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-500">
              Looking Ahead
            </span>

            <h2 className="mt-3 text-4xl font-bold text-blue-900">
              Building the Future
            </h2>

            <div className="w-24 h-1 bg-yellow-500 rounded-full mx-auto mt-5"></div>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Our commitment extends beyond education to research, technological
              innovation, and sustainable societal impact.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 mt-16">
            <article className="group rounded-3xl border border-slate-200 bg-white p-10 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-900 text-yellow-400">
                <GraduationCap size={30} />
              </div>

              <h3 className="mt-8 text-2xl font-bold text-blue-900">
                Engineering Education
              </h3>

              <p className="mt-5 leading-8 text-slate-600">
                Delivering internationally competitive engineering education
                that prepares graduates to become innovative professionals.
              </p>
            </article>

            <article className="group rounded-3xl border border-slate-200 bg-white p-10 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-900 text-yellow-400">
                <Microscope size={30} />
              </div>

              <h3 className="mt-8 text-2xl font-bold text-blue-900">
                Research & Innovation
              </h3>

              <p className="mt-5 leading-8 text-slate-600">
                Advancing impactful research and innovation that addresses
                national priorities through engineering and technology.
              </p>
            </article>

            <article className="group rounded-3xl border border-slate-200 bg-white p-10 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-900 text-yellow-400">
                <Award size={30} />
              </div>

              <h3 className="mt-8 text-2xl font-bold text-blue-900">
                Community Engagement
              </h3>

              <p className="mt-5 leading-8 text-slate-600">
                Applying engineering knowledge to solve real-world challenges
                while contributing to sustainable national development.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}

import { GraduationCap, Microscope, Cpu, Users, ChevronRight } from "lucide-react";
import banner from "../../assets/img/campus/iot-campus.jpg";
const focusAreas = [
  {
    title: "Quality Education",
    description:
      "Delivering world-class engineering and technology education that prepares graduates for industry and research.",
    icon: GraduationCap,
  },
  {
    title: "Research Excellence",
    description:
      "Conducting impactful research that addresses national priorities and advances scientific knowledge.",
    icon: Microscope,
  },
  {
    title: "Innovation",
    description:
      "Promoting creativity, entrepreneurship, and technology-driven solutions for societal challenges.",
    icon: Cpu,
  },
  {
    title: "Community Engagement",
    description:
      "Collaborating with industry, government, and communities to create sustainable development.",
    icon: Users,
  },
];

export default function InstituteOverview() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        {/* Breadcrumb */}

        {/* <nav className="flex items-center text-sm text-gray-500 mb-8">
          <span>Home</span>

          <ChevronRight size={16} className="mx-2" />

          <span >About</span>
          <ChevronRight size={16} className="mx-2" />

          <span className="font-medium text-blue-500">Institure Overview</span>
        </nav> */}
        <div className="max-w-3xl mb-16">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-500">
            About the Institute
          </span>

          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-blue-900">
            Building the Future Through Engineering, Innovation and Research
          </h2>

          <div className="mt-5 w-24 h-1 bg-yellow-500 rounded-full"></div>
        </div>

        {/* Overview */}

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left */}

          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-6">
              Institute Overview
            </h3>

            <p className="text-lg text-slate-600 leading-8 mb-6">
              The Institute of Technology at the University of Gondar is
              dedicated to advancing engineering education, scientific research,
              technological innovation, and community service. Through
              excellence in teaching, research, and industry collaboration, the
              Institute prepares competent professionals capable of addressing
              national and global challenges.
            </p>

            <p className="text-lg text-slate-600 leading-8 mb-8">
              As one of Ethiopia's leading technology institutions, the
              Institute continually strengthens its academic programs, research
              capacity, and innovation ecosystem while contributing to
              sustainable development and digital transformation.
            </p>

            {/* Objectives */}

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h4 className="font-semibold text-blue-900 text-lg mb-4">
                Institutional Objectives
              </h4>

              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="mt-2 h-2 w-2 rounded-full bg-yellow-500"></div>
                  <span className="text-slate-700">
                    Deliver quality engineering and technology education.
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <div className="mt-2 h-2 w-2 rounded-full bg-yellow-500"></div>
                  <span className="text-slate-700">
                    Conduct impactful research and innovation.
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <div className="mt-2 h-2 w-2 rounded-full bg-yellow-500"></div>
                  <span className="text-slate-700">
                    Produce highly competent graduates.
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <div className="mt-2 h-2 w-2 rounded-full bg-yellow-500"></div>
                  <span className="text-slate-700">
                    Strengthen partnerships with industry and society.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right */}

          <div className="relative">
            <img
              src={banner}
              alt="University of Gondar Institute of Technology"
              className="rounded-3xl shadow-2xl object-cover h-[600px] w-full"
            />

            <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
              <h4 className="text-3xl font-bold text-blue-900">Excellence</h4>

              <p className="mt-2 text-slate-600">
                Advancing engineering education through research, innovation,
                and technology-driven solutions.
              </p>
            </div>
          </div>
        </div>

        {/* Strategic Focus */}

        <div className="mt-24">
          <div className="text-center max-w-3xl mx-auto">
            <span className="uppercase tracking-[0.25em] text-yellow-500 font-semibold text-sm">
              Strategic Focus
            </span>

            <h3 className="mt-3 text-3xl md:text-4xl font-bold text-blue-900">
              What Drives the Institute
            </h3>

            <p className="mt-5 text-slate-600 text-lg">
              Our strategic priorities guide academic excellence, research,
              innovation, and societal impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-14">
            {focusAreas.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="w-16 h-16 rounded-2xl bg-blue-900 text-yellow-400 flex items-center justify-center mb-6 group-hover:scale-110 transition">
                    <Icon size={30} />
                  </div>

                  <h4 className="text-xl font-bold text-slate-900 mb-3">
                    {item.title}
                  </h4>

                  <p className="text-slate-600 leading-7">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

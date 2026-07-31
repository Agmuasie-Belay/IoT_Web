import bgImage from "../../assets/img/campus/iot-campus.jpg";
import { ChevronRight } from "lucide-react";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800 text-white">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            `url('${bgImage}')`,
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-28">

        {/* Breadcrumb */}

        {/* <nav className="flex items-center text-sm text-blue-100 mb-8">
          <span>Home</span>

          <ChevronRight size={16} className="mx-2" />

          <span className="font-medium text-yellow-300">
            About
          </span>
        </nav> */}

        {/* Heading */}

        <div className="max-w-3xl">

          <p className="uppercase tracking-[0.3em] text-yellow-400 font-semibold mb-3">
            Institute of Technology
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Engineering Excellence Through Innovation
          </h1>

          <p className="mt-6 text-lg md:text-xl text-blue-100 leading-8">
            Learn about the University of Gondar Institute of
            Technology—its vision, leadership, academic excellence,
            research, innovation, and commitment to developing
            professionals who transform society through science and
            technology.
          </p>

        </div>

        {/* Statistics */}

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">

          <div className="rounded-xl bg-white/10 backdrop-blur-md p-6 border border-white/20">
            <h2 className="text-3xl font-bold text-yellow-400">
              8+
            </h2>
            <p className="mt-2 text-blue-100">
              Academic Departments
            </p>
          </div>

          <div className="rounded-xl bg-white/10 backdrop-blur-md p-6 border border-white/20">
            <h2 className="text-3xl font-bold text-yellow-400">
              40+
            </h2>
            <p className="mt-2 text-blue-100">
              Programs
            </p>
          </div>

          <div className="rounded-xl bg-white/10 backdrop-blur-md p-6 border border-white/20">
            <h2 className="text-3xl font-bold text-yellow-400">
              300+
            </h2>
            <p className="mt-2 text-blue-100">
              Academic Staff
            </p>
          </div>

          <div className="rounded-xl bg-white/10 backdrop-blur-md p-6 border border-white/20">
            <h2 className="text-3xl font-bold text-yellow-400">
              12K+
            </h2>
            <p className="mt-2 text-blue-100">
              Students
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
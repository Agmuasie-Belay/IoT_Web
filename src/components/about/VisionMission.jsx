import {
  Eye,
  Target,
  Gem,
  CheckCircle,
} from "lucide-react";

const coreValues = [
  "Academic Excellence",
  "Innovation and Creativity",
  "Integrity and Professional Ethics",
  "Research Excellence",
  "Collaboration and Partnership",
  "Social Responsibility",
];

export default function VisionMission() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Heading */}

        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-500">
            Our Foundation
          </span>

          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-blue-900">
            Vision, Mission & Core Values
          </h2>

          <div className="mt-5 w-24 h-1 bg-yellow-500 rounded-full mx-auto"></div>

          <p className="mt-6 text-lg text-slate-600 leading-8">
            Our vision, mission, and core values define who we are,
            guide our decisions, and inspire our commitment to
            excellence in engineering education, research, and
            innovation.
          </p>

        </div>

        {/* Vision & Mission */}

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Vision */}

          <div className="group bg-white rounded-3xl p-10 shadow-sm border border-slate-200 hover:shadow-xl transition-all duration-300">

            <div className="w-16 h-16 rounded-2xl bg-blue-900 text-yellow-400 flex items-center justify-center mb-8 group-hover:scale-110 transition">

              <Eye size={30} />

            </div>

            <h3 className="text-3xl font-bold text-blue-900 mb-6">
              Vision
            </h3>

            <p className="text-lg text-slate-600 leading-8">
              To become a leading Institute of Technology recognized
              nationally and internationally for excellence in
              engineering education, research, innovation, and
              technological solutions that contribute to sustainable
              development.
            </p>

          </div>

          {/* Mission */}

          <div className="group bg-white rounded-3xl p-10 shadow-sm border border-slate-200 hover:shadow-xl transition-all duration-300">

            <div className="w-16 h-16 rounded-2xl bg-blue-900 text-yellow-400 flex items-center justify-center mb-8 group-hover:scale-110 transition">

              <Target size={30} />

            </div>

            <h3 className="text-3xl font-bold text-blue-900 mb-6">
              Mission
            </h3>

            <p className="text-lg text-slate-600 leading-8">
              To provide quality engineering and technology education,
              conduct problem-solving research, foster innovation,
              strengthen industry collaboration, and produce competent
              graduates capable of addressing national and global
              development challenges.
            </p>

          </div>

        </div>

        {/* Core Values */}

        <div className="mt-20">

          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-10 lg:p-14">

            <div className="flex items-center gap-5 mb-10">

              <div className="w-16 h-16 rounded-2xl bg-blue-900 text-yellow-400 flex items-center justify-center">

                <Gem size={30} />

              </div>

              <div>

                <h3 className="text-3xl font-bold text-blue-900">
                  Core Values
                </h3>

                <p className="text-slate-600 mt-2">
                  Principles that shape our culture, decisions,
                  and commitment to excellence.
                </p>

              </div>

            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

              {coreValues.map((value) => (
                <div
                  key={value}
                  className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5 border border-slate-200 hover:bg-blue-50 transition"
                >
                  <CheckCircle
                    size={22}
                    className="text-yellow-500 flex-shrink-0"
                  />

                  <span className="font-medium text-slate-800">
                    {value}
                  </span>
                </div>
              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
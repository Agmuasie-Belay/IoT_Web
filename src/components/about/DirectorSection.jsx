// src/components/about/DirectorSection.jsx

import {
  GraduationCap,
  Microscope,
  Handshake,
  Cpu,
  Mail,
  Phone,
  MapPin,
  Quote,
} from "lucide-react";

import directorImage from "../../assets/img/profile/director.png";

const priorities = [
  {
    title: "Academic Excellence",
    description:
      "Strengthening quality engineering education through modern curricula, outcome-based learning, and continuous quality improvement.",
    icon: GraduationCap,
  },
  {
    title: "Research & Innovation",
    description:
      "Promoting impactful research, interdisciplinary collaboration, and technology-driven innovation.",
    icon: Microscope,
  },
  {
    title: "Industry Partnership",
    description:
      "Building sustainable partnerships with industries, government organizations, and international institutions.",
    icon: Handshake,
  },
  {
    title: "Digital Transformation",
    description:
      "Advancing digital technologies, smart learning environments, and institutional modernization.",
    icon: Cpu,
  },
];

export default function DirectorSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Heading */}

        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="uppercase tracking-[0.25em] text-yellow-500 font-semibold text-sm">
            Leadership
          </span>

          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-blue-900">
            Message from the Director
          </h2>

          <div className="w-24 h-1 bg-yellow-500 rounded-full mx-auto mt-5"></div>

          <p className="mt-6 text-lg text-slate-600 leading-8">
            The Institute is committed to academic excellence,
            research, innovation, and producing graduates who make
            meaningful contributions to society.
          </p>

        </div>

        {/* Director Profile */}

        <div className="grid lg:grid-cols-5 gap-12 items-center">

          {/* Image */}

          <div className="lg:col-span-2">

            <img
              src={directorImage}
              alt="Scientific Director"
              className="rounded-3xl shadow-xl w-full object-cover"
            />

          </div>

          {/* Biography */}

          <div className="lg:col-span-3">

            <span className="text-yellow-500 uppercase font-semibold tracking-widest">
              Scientific Director
            </span>

            <h3 className="text-4xl font-bold text-blue-900 mt-3">
              Dr. Abebe Worku Mekonnen
            </h3>

            <p className="mt-6 text-slate-600 leading-8 text-lg">
              Dr. Abebe Worku Mekonnen is a Professor of Civil
              Engineering and the Scientific Director of the
              Institute of Technology, University of Gondar.
              He received his PhD from the Indian Institute
              of Technology Bombay in 2019.
            </p>

            <p className="mt-5 text-slate-600 leading-8">
              His academic interests include engineering education,
              infrastructure development, geotechnical engineering,
              research leadership, technological innovation, and
              sustainable development. Throughout his academic
              career, he has contributed extensively to teaching,
              research, supervision, and institutional leadership.
            </p>

            {/* Badges */}

            <div className="flex flex-wrap gap-3 mt-8">

              <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-900 font-medium">
                Professor
              </span>

              <span className="px-4 py-2 rounded-full bg-yellow-100 text-yellow-700 font-medium">
                PhD – IIT Bombay
              </span>

              <span className="px-4 py-2 rounded-full bg-slate-100 text-slate-700 font-medium">
                Civil Engineering
              </span>

            </div>

          </div>

        </div>

        {/* Director Message */}

        <div className="mt-20">

          <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-3xl p-10 lg:p-16 text-white relative overflow-hidden">

            <Quote
              size={90}
              className="absolute right-10 top-8 text-yellow-400 opacity-20"
            />

            <h3 className="text-3xl font-bold mb-8">
              Welcome Message
            </h3>

            <p className="text-lg leading-9 text-blue-100 max-w-4xl">
              It is my pleasure to welcome you to the Institute of
              Technology. Our mission is to educate future engineers,
              innovators, and researchers capable of addressing the
              technological challenges of our nation and beyond.
            </p>

            <p className="text-lg leading-9 text-blue-100 mt-6 max-w-4xl">
              Through excellence in teaching, impactful research,
              industry collaboration, and community engagement,
              we continue building an institution that inspires
              innovation, entrepreneurship, and sustainable
              technological development.
            </p>

            <div className="mt-8">

              <h4 className="font-bold text-xl">
                Dr. Abebe Worku Mekonnen
              </h4>

              <p className="text-yellow-400">
                Scientific Director
              </p>

            </div>

          </div>

        </div>

        {/* Leadership Priorities */}

        <div className="mt-24">

          <div className="text-center max-w-3xl mx-auto">

            <span className="uppercase tracking-[0.25em] text-yellow-500 font-semibold text-sm">
              Leadership Priorities
            </span>

            <h3 className="mt-3 text-4xl font-bold text-blue-900">
              Strategic Priorities
            </h3>

            <p className="mt-5 text-lg text-slate-600">
              The Director's Office is committed to strengthening
              education, research, innovation, and institutional
              partnerships.
            </p>

          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-14">

            {priorities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
                >
                  <div className="w-16 h-16 rounded-2xl bg-blue-900 text-yellow-400 flex items-center justify-center mb-6 group-hover:scale-110 transition">

                    <Icon size={30} />

                  </div>

                  <h4 className="text-xl font-bold text-slate-900 mb-4">
                    {item.title}
                  </h4>

                  <p className="text-slate-600 leading-7">
                    {item.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

        {/* Contact */}

        <div className="mt-24">

          <div className="grid md:grid-cols-2 gap-8">

            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-8">

              <h3 className="text-2xl font-bold text-blue-900 mb-6">
                Director's Office
              </h3>

              <div className="space-y-5">

                <div className="flex items-center gap-4">
                  <MapPin className="text-yellow-500" />
                  <span className="text-slate-700">
                    Institute of Technology,
                    University of Gondar,
                    Gondar, Ethiopia
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <Mail className="text-yellow-500" />
                  <span>director.iot@uog.edu.et</span>
                </div>

                <div className="flex items-center gap-4">
                  <Phone className="text-yellow-500" />
                  <span>+251 XX XXX XXXX</span>
                </div>

              </div>

            </div>

            <div className="rounded-3xl bg-blue-900 text-white p-8">

              <h3 className="text-2xl font-bold mb-6">
                Office Hours
              </h3>

              <div className="space-y-4 text-blue-100">

                <p>
                  Monday – Friday
                  <br />
                  <strong className="text-white">
                    8:00 AM – 5:00 PM
                  </strong>
                </p>

                <p>
                  Visitors are encouraged to schedule appointments
                  through the Director's Office prior to visiting.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Microscope, Cpu, Users, Eye, Target, Gem, CheckCircle, LucideBuilding2 , Phone, MapPin, Clock} from "lucide-react";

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

      {/* Hero */}

      {/* <section className="relative h-[520px] overflow-hidden">

        <img src={heroImage} alt="Institute of Technology" className="absolute inset-0 w-full h-full object-cover" />

        <div className="absolute inset-0 bg-blue-950/70"></div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 h-full flex items-center">

          <div className="max-w-3xl text-white">

            <span className="uppercase tracking-[0.3em] text-yellow-400 font-semibold">
              About the Institute
            </span>

            <h1 className="mt-6 text-5xl md:text-6xl font-bold leading-tight">
              Engineering the Future Through Innovation, Research and Excellence
            </h1>

            <p className="mt-8 text-xl text-blue-100 leading-9">
              Discover the Institute of Technology at the University of Gondar,
              its vision, leadership, history, and commitment to producing
              globally competitive engineers, researchers, and innovators.
            </p>

            <div className="mt-10">

              <Link
                to="/about/overview"
                className="inline-flex items-center gap-3 bg-yellow-500 hover:bg-yellow-400 text-blue-950 font-semibold px-8 py-4 rounded-xl transition"
              >
                Explore About the Institute
                <ArrowRight size={20} />
              </Link>

            </div>

          </div>

        </div>

      </section> */}

      {/* Institute Overview */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div>

              <span className="uppercase tracking-[0.25em] text-yellow-500 font-semibold text-sm">
                Institute Overview
              </span>

              <h2 className="mt-4 text-4xl font-bold text-blue-900">
                Building Technology Leaders for National and Global Impact
              </h2>

              <div className="w-24 h-1 bg-yellow-500 rounded-full mt-6"></div>

              <p className="mt-8 text-lg text-slate-600 leading-8">
                The Institute of Technology at the University of Gondar is a
                leading engineering institution committed to excellence in
                education, research, innovation, entrepreneurship, and community
                engagement. Through multidisciplinary collaboration and modern
                learning environments, the Institute prepares graduates capable
                of addressing complex technological challenges.
              </p>

              <Link
                to="/about/overview"
                className="inline-flex items-center gap-2 mt-10 text-blue-900 font-semibold hover:text-yellow-600 transition"
              >
                Explore Institute Overview
                <ArrowRight size={18} />
              </Link>

            </div>

            <div>

              <img
                src={heroImage}
                alt="Institute Overview"
                className="rounded-3xl shadow-2xl h-[500px] w-full object-cover"
              />

            </div>

          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-20">

            {focusAreas.map((item) => {

              const Icon = item.icon;

              return (

                <div key={item.title} className="group bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition">

                  <div className="w-16 h-16 rounded-2xl bg-blue-900 text-yellow-400 flex items-center justify-center mb-6 group-hover:scale-110 transition">

                    <Icon size={30} />

                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                </div>

              );

            })}

          </div>

        </div>

      </section>

  
      {/* Vision & Mission */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto">

            <span className="uppercase tracking-[0.25em] text-yellow-500 font-semibold text-sm">
              Vision & Mission
            </span>

            <h2 className="mt-4 text-4xl font-bold text-blue-900">
              Guided by Purpose, Driven by Excellence
            </h2>

            <p className="mt-6 text-lg text-slate-600 leading-8">
              Our vision, mission, and core values provide the strategic
              foundation that guides education, research, innovation, and
              institutional development.
            </p>

          </div>

          <div className="grid lg:grid-cols-2 gap-10 mt-16">

            <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-sm">

              <div className="w-16 h-16 rounded-2xl bg-blue-900 text-yellow-400 flex items-center justify-center mb-8">

                <Eye size={30} />

              </div>

              <h3 className="text-3xl font-bold text-blue-900 mb-6">
                Vision
              </h3>

              <p className="text-slate-600 leading-8">
                To become a leading Institute of Technology recognized nationally
                and internationally for excellence in engineering education,
                research, innovation, and technological advancement.
              </p>

            </div>

            <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-sm">

              <div className="w-16 h-16 rounded-2xl bg-blue-900 text-yellow-400 flex items-center justify-center mb-8">

                <Target size={30} />

              </div>

              <h3 className="text-3xl font-bold text-blue-900 mb-6">
                Mission
              </h3>

              <p className="text-slate-600 leading-8">
                To provide quality engineering education, conduct impactful
                research, foster innovation, and produce competent graduates
                capable of addressing national and global challenges.
              </p>

            </div>

          </div>

          <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-sm mt-16">

            <div className="flex items-center gap-5 mb-10">

              <div className="w-16 h-16 rounded-2xl bg-blue-900 text-yellow-400 flex items-center justify-center">

                <Gem size={30} />

              </div>

              <div>

                <h3 className="text-3xl font-bold text-blue-900">
                  Core Values
                </h3>

                <p className="text-slate-600 mt-2">
                  Principles that shape our institutional culture.
                </p>

              </div>

            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

              {coreValues.map((value) => (

                <div key={value} className="flex items-center gap-4 bg-slate-50 border border-slate-200 rounded-2xl p-5">

                  <CheckCircle size={20} className="text-yellow-500" />

                  <span className="font-medium text-slate-800">
                    {value}
                  </span>

                </div>

              ))}

            </div>

            <div className="mt-10">

              <Link
                to="/about/vision-mission"
                className="inline-flex items-center gap-2 text-blue-900 font-semibold hover:text-yellow-600 transition"
              >
                Explore Vision, Mission & Core Values
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>

        </div>

      </section>

            {/* Director Section Preview */}
      <section className="grid lg:grid-cols-2 gap-14 items-center py-20 border-b border-slate-200">
        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-500">
            Leadership
          </span>

          <h2 className="mt-3 text-4xl font-bold text-blue-900">
            Message from the Director
          </h2>

          <div className="w-20 h-1 bg-yellow-500 rounded-full mt-5"></div>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            The Director provides strategic leadership to strengthen academic
            excellence, research, innovation, industry collaboration, and
            institutional development. Through visionary leadership, the
            Institute continues to produce competent engineers and researchers
            capable of addressing national and global challenges.
          </p>

          <div className="mt-10">
            <Link
              to="/about/director"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-900 text-white font-semibold hover:bg-blue-800 transition"
            >
              Read Director's Message
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        <div className="rounded-3xl overflow-hidden shadow-xl">
          <img
            src={directorImage}
            alt="Director"
            className="w-full h-[500px] object-cover"
          />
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

            <h3 className="text-xl font-bold text-slate-900">
              Contact Office
            </h3>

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
      <section className="grid lg:grid-cols-2 gap-16 items-center py-20 border-b border-slate-200">
        <div className="rounded-3xl overflow-hidden shadow-xl">
          <img
            src={heroImage}
            alt="Institute Campus"
            className="w-full h-[480px] object-cover"
          />
        </div>

        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-500">
            Visit
          </span>

          <h2 className="mt-3 text-4xl font-bold text-blue-900">
            Visit the Institute
          </h2>

          <div className="w-20 h-1 bg-yellow-500 rounded-full mt-5"></div>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Whether you are a prospective student, researcher, industry
            partner, alumnus, or visitor, the Institute welcomes you to explore
            our modern learning environment, laboratories, research centers,
            and vibrant academic community.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 mt-10">
            <div className="rounded-2xl bg-slate-50 p-6">
              <MapPin className="text-blue-900 mb-3" size={26} />
              <h4 className="font-bold text-slate-900">Campus Location</h4>
              <p className="text-slate-600 mt-2">
                Find directions, maps, and transportation information.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-6">
              <Clock className="text-blue-900 mb-3" size={26} />
              <h4 className="font-bold text-slate-900">Office Hours</h4>
              <p className="text-slate-600 mt-2">
                View opening hours, visitor notices, and appointment
                information.
              </p>
            </div>
          </div>

          <div className="mt-10">
            <Link
              to="/about/visit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-900 text-white font-semibold hover:bg-blue-800 transition"
            >
              Plan Your Visit
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      </main>

            )}


import { useParams } from "react-router-dom";
import projectImage from "../../../assets/project.png";

export default function SeminarPresentations() {
  const { departmentSlug } = useParams();

  const seminars = [
    {
      no: 1,
      presenter: "Mr. Minyahil Tanashu",
      title:
        "Challenges about ABET accreditation and its review process",
      date: "Feb 16, 2024",
      time: "9:00 Local time",
      venue: "Robotics Lab",
    },
    {
      no: 2,
      presenter:
        "Bayi Sisay, Sara Fedlu, Selam Jemaneh, Selam Molla and with their adviser Atirsaw Awoke",
      title:
        'Prediction of Energy Production from floating Photovoltaic plant integrated within Beles hydroelectric power plant" On Friday, 24/03/2023',
      date: "24/03/2023",
      time: "9:00 Local time",
      venue: "Robotics Lab",
    },
    {
      no: 3,
      presenter: "Mr Melkamu Wolie",
      title:
        "Why Engineers Prefer to Use Python? and its Power full Application areas",
      date: "29/07/2015 E.C",
      time: "9:00 Local time",
      venue: "Robotics Lab",
    },
    {
      no: 4,
      presenter: "Mr Esubalew Walle",
      title:
        "A Comparative Study of Genetic Algorithm and Particle Swarm Optimization and their Application for Control System",
      date: "22/07/2015 E.C",
      time: "9:00 Local time",
      venue: "Robotics Lab",
    },
    {
      no: 5,
      presenter: "Mr Gerbaw Yasgat",
      title:
        "Digital Controller Implementation in Software(Technology)",
      date: "01/07/2015 E.C",
      time: "9:00 Local time",
      venue: "Robotics Lab",
    },
    {
      no: 6,
      presenter: "Dr. Mezigebu Getnet",
      title:
        'Application of the PSAT, Matlab Based Research and Educational Power System Tool',
      date: "April 14, 2022",
      time: "10:00 AM",
      venue: "Power Lab",
    },
    {
      no: 7,
      presenter: "Edimealem . G",
      title:
        "A Real-time Semi-autonomous Solar Photovoltaic Micro-grid System: An Energy Solution to Ethiopia",
      date: "9/10/2013 E.C",
      time: "9:00 Local time",
      venue: "Online",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">

      {/* =====================================================
          HERO / TOP IMAGE
      ====================================================== */}
      <section className="relative h-[300px] w-full overflow-hidden md:h-[400px]">

        {/* Seminar image */}
        <img
            src={projectImage}
            alt="Projects"
            className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Title */}
        <div className="relative z-10 flex h-full items-center justify-center px-4 text-center">
          <h1 className="text-4xl font-bold text-white md:text-5xl">
            Seminar Presentations
          </h1>
        </div>

      </section>


      {/* =====================================================
          SEMINAR CONTENT
      ====================================================== */}
      <main className="mx-auto max-w-7xl px-4 py-12">

        <div className="rounded-xl bg-white p-6 shadow-sm md:p-10">

          {/* Heading */}
          <div className="mb-8 border-b border-slate-200 pb-5">
            <h2 className="text-3xl font-bold text-slate-800">
              Seminar Presentations
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Seminars and academic presentations conducted by the department.
            </p>
          </div>


          {/* =================================================
              DESKTOP TABLE
          ================================================== */}
          <div className="hidden overflow-x-auto md:block">

            <table className="w-full border-collapse">

              {/* Table Header */}
              <thead>
                <tr className="bg-slate-800 text-left text-white">

                  <th className="w-16 border border-slate-700 px-4 py-4 text-center text-sm font-semibold">
                    No
                  </th>

                  <th className="min-w-[220px] border border-slate-700 px-4 py-4 text-sm font-semibold">
                    Name of Presenter
                  </th>

                  <th className="min-w-[350px] border border-slate-700 px-4 py-4 text-sm font-semibold">
                    Title
                  </th>

                  <th className="min-w-[150px] border border-slate-700 px-4 py-4 text-sm font-semibold">
                    Presentation Date
                  </th>

                  <th className="min-w-[140px] border border-slate-700 px-4 py-4 text-sm font-semibold">
                    Time
                  </th>

                  <th className="min-w-[140px] border border-slate-700 px-4 py-4 text-sm font-semibold">
                    Venue
                  </th>

                </tr>
              </thead>


              {/* Table Body */}
              <tbody>

                {seminars.map((seminar, index) => (
                  <tr
                    key={seminar.no}
                    className={`transition hover:bg-cyan-50 ${
                      index % 2 === 0
                        ? "bg-white"
                        : "bg-slate-50"
                    }`}
                  >

                    {/* No */}
                    <td className="border border-slate-200 px-4 py-5 text-center align-top">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cyan-700 text-sm font-bold text-white">
                        {seminar.no}
                      </span>
                    </td>


                    {/* Presenter */}
                    <td className="border border-slate-200 px-4 py-5 align-top text-sm font-medium leading-6 text-slate-700">
                      {seminar.presenter}
                    </td>


                    {/* Title */}
                    <td className="border border-slate-200 px-4 py-5 align-top text-sm leading-7 text-slate-700">
                      {seminar.title}
                    </td>


                    {/* Date */}
                    <td className="border border-slate-200 px-4 py-5 align-top text-sm leading-6 text-slate-700">
                      {seminar.date}
                    </td>


                    {/* Time */}
                    <td className="border border-slate-200 px-4 py-5 align-top text-sm leading-6 text-slate-700">
                      {seminar.time}
                    </td>


                    {/* Venue */}
                    <td className="border border-slate-200 px-4 py-5 align-top text-sm font-medium leading-6 text-cyan-700">
                      {seminar.venue}
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>


          {/* =================================================
              MOBILE VERSION
          ================================================== */}
          <div className="space-y-5 md:hidden">

            {seminars.map((seminar) => (
              <div
                key={seminar.no}
                className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
              >

                {/* Number + Presenter */}
                <div className="mb-4 flex items-start gap-3">

                  <span className="flex h-8 min-w-8 items-center justify-center rounded-full bg-cyan-700 text-sm font-bold text-white">
                    {seminar.no}
                  </span>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                      Name of Presenter
                    </p>

                    <p className="mt-1 text-sm font-semibold leading-6 text-slate-800">
                      {seminar.presenter}
                    </p>
                  </div>

                </div>


                {/* Title */}
                <div className="mb-4">

                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Title
                  </p>

                  <p className="mt-1 text-sm leading-6 text-slate-700">
                    {seminar.title}
                  </p>

                </div>


                {/* Date */}
                <div className="mb-4">

                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Presentation Date
                  </p>

                  <p className="mt-1 text-sm text-slate-700">
                    {seminar.date}
                  </p>

                </div>


                {/* Time */}
                <div className="mb-4">

                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Time
                  </p>

                  <p className="mt-1 text-sm text-slate-700">
                    {seminar.time}
                  </p>

                </div>


                {/* Venue */}
                <div>

                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Venue
                  </p>

                  <p className="mt-1 text-sm font-semibold text-cyan-700">
                    {seminar.venue}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </div>

      </main>

    </div>
  );
}
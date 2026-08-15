import { useParams } from "react-router-dom";
import projectImage from "../../../assets/project.png";

export default function Projects() {
  const { departmentSlug } = useParams();

  const projects = [
    "Design and development of Remote Health Monitoring of COVID-19 Patients using IOT by Tewodros Gera (PI), Andargachew Gobena, Atirsaw Awoke and Dawit Alemseged",

    "Design and Prototyping of a Low-cost Portable Mechanical (Rack and Pinion type) Ventilator.",

    "Rack and pinion type Mechanical ventilator using single DC motor by Dr. Tassew Tadiwos (PI), Tewodros Gera and Yosef Birhan",

    "Infrared Thermometer by Dawit Alemseged, Samuel Leykun, Atirsaw Awoke and Adugna Necho",

    "Pulse Meter Home Made Automatic Water and Soap Droplet with Hand Dryer with Existing Hand wash System by Atirsaw Awoke (PI), Andargachew G, Tewodros G, Abrham Hiskeal and Yosef Birhan",

    "Machine Learning Based COVID 19 Patient Screening System by Tadie Birhanu (PI), Temesgen Mihiretu and Atirsaw Awoke",

    "All in One handwashing Systems Hailu Dessalegn (PI) and Kassaye G",

    "PLANT DISEASES DETECTION AND AUTOMATIC MEDICINING funded by Bahir Dar University, 2018 – 2019",

    "Develop and implement Enterprise resource Planning project for Tana Mobile PLC, February 2019 – June 2019",

    "Develop and implement Human Resource Management project for Amhara Industrial Park Corporation, Bahir Dar, Ethiopia, February 2019 – June 2019",

    "Teff yield prediction using machine learning approach, August 30/2019 – 2022",

    "Design and Deployment of Driving License Information Management System by Dr. Amare Kassaw and Mr. Andargachew Gobena, Bahir Dar Institute of Technology-Bahir Dar University in Collaboration with ANRS Road and Transport Office",
  ];

  return (
    <div className="min-h-screen bg-slate-50">

      {/* =========================
          PROJECT HERO IMAGE
      ========================== */}
      <section className="relative h-[300px] w-full overflow-hidden md:h-[400px]">

        {/* Project Image */}
        <img
        src={projectImage}
        alt="Projects"
        className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Title */}
        <div className="relative z-10 flex h-full items-center justify-center">
          <h1 className="text-4xl font-bold text-white md:text-5xl">
            Projects
          </h1>
        </div>

      </section>


      {/* =========================
          PROJECT CONTENT
      ========================== */}
      <main className="mx-auto max-w-5xl px-4 py-12">

        <div className="rounded-lg bg-white p-6 shadow-sm md:p-10">

          <h2 className="mb-8 border-b border-slate-200 pb-4 text-2xl font-bold text-slate-800">
            Projects
          </h2>


          {/* Project List */}
          <ol className="space-y-6">

            {projects.map((project, index) => (
              <li
                key={index}
                className="flex gap-4 border-b border-slate-100 pb-6 last:border-0"
              >

                {/* Number */}
                <span className="flex h-8 min-w-8 items-center justify-center rounded-full bg-cyan-700 px-2 text-sm font-bold text-white">
                  {index + 1}
                </span>

                {/* Project Description */}
                <p className="pt-1 text-base leading-7 text-slate-700">
                  {project}
                </p>

              </li>
            ))}

          </ol>

        </div>

      </main>

    </div>
  );
}
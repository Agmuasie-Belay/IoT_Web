// ResearchLabsAndCenters.jsx
import React from "react";

const labs = [
  { id: 6, name: "Gondar AI & Robotics Lab", url: "/labs/1" },
  { id: 7, name: "Blue Nile Water Resources Lab", url: "/labs/2" },
  { id: 8, name: "Ethiopian Energy Systems Lab", url: "/labs/3" },
  { id: 10, name: "Health Innovation Lab", url: "/labs/5" },
  { id: 11, name: "Manufacturing & Materials Lab", url: "/labs/6" },
  { id: 12, name: "Space Science & Satellite Lab", url: "/labs/7" },
  { id: 13, name: "Telecommunication Systems Lab", url: "/labs/8" },
  { id: 14, name: "Environmental Monitoring Lab", url: "/labs/9" },
  { id: 16, name: "Biomedical Device Innovation Lab", url: "/labs/11" },
  { id: 17, name: "Architecture & Urban Design Lab", url: "/labs/12" },
];

const centers = [
  { id: 18, name: "Center for Advanced Manufacturing", url: "/centers/1" },
  { id: 19, name: "Center for Sustainable Energy Research", url: "/centers/2" },
  { id: 20, name: "Center for Water & Climate Studies", url: "/centers/3" },
  { id: 21, name: "Center for Digital Transformation", url: "/centers/4" },
  { id: 22, name: "Center for Materials Innovation", url: "/centers/5" },
  { id: 23, name: "Center for Health Technologies", url: "/centers/6" },
  { id: 24, name: "Center for Space Science & Applications", url: "/centers/7" },
  { id: 25, name: "Center for Urban & Regional Planning", url: "/centers/8" },
];

export default function ResearchLabsAndCenters() {
  return (
    <div className="mx-auto mb-8 max-w-[1000px] bg-white py-0 sm:px-0 ">
      {/* Header */}
      <header className="bg-[#006DAE] text-white px-6 py-12 border-b-4 border-yellow-400">
        <h2 className="mb-1 tracking-tight px-4 py-4 font-bold uppercase text-yellow-300 text-3xl sm:text-[2.6rem]">
          Institutes, Labs and Centers
        </h2>
        <p className="font-normal opacity-85 text-base sm:text-[1.1rem]">
          Driving innovation through interdisciplinary research and collaboration
        </p>
      </header>

      {/* Labs Section */}
      <section className="mb-8 last:mb-0 px-4 py-4">
        <h2 className="mb-3 inline-block pb-[0.1rem] font-semibold uppercase tracking-[0.5px] text-[#35292c] text-[0.95rem] sm:text-[1.1rem]">
          Labs
        </h2>
        <ul className="m-0 flex flex-col items-start list-square pl-4">
          {labs.map((item) => (
            <li key={item.id} className="w-auto m-0 p-0">
              <a
                href={item.url}
                className="group inline-flex items-baseline gap-[0.4rem] px-[0.2rem] py-2 font-medium text-slate-600 text-[0.9rem] no-underline hover:text-blue-800 hover:underline sm:py-[0.3rem] sm:text-[1.2rem]"
              >
                {item.name}
                <span className="text-[0.7rem] text-slate-600 opacity-60 transition-all duration-150 -translate-y-[1px] group-hover:translate-x-[2px] group-hover:-translate-y-[3px] group-hover:opacity-100">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Centers Section */}
      <section className="mb-8 last:mb-0 px-4 ">
        <h2 className="mb-3 inline-block pb-[0.1rem] font-semibold uppercase tracking-[0.5px] text-[#35292c] text-[0.95rem] sm:text-[1.1rem]">
          Centers
        </h2>
        <ul className="m-0 flex flex-col items-start list-square pl-4">
          {centers.map((item) => (
            <li key={item.id} className="w-auto m-0 p-0">
              <a
                href={item.url}
                className="group inline-flex items-baseline gap-[0.4rem] px-[0.2rem] py-2 font-medium text-slate-700 text-[0.9rem] no-underline hover:text-blue-800 hover:underline sm:py-[0.3rem] sm:text-[1.2rem]"
              >
                {item.name}
                <span className="inline-block text-[0.7rem] text-[#8b1e3f] opacity-60 transition-all duration-150 -translate-y-[1px] group-hover:translate-x-[2px] group-hover:-translate-y-[3px] group-hover:opacity-100">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
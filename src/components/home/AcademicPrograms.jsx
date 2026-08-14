import React from "react";
import {
  GraduationCap,
  BookOpen,
  ArrowRight,
  Building2,
  Users,
  Microscope,
} from "lucide-react";

const programs = [
  {
    id: "undergraduate",
    title: "Undergraduate Programs",
    description:
      "Engineering and Computing undergraduate degree programs focused on practical skills and foundational innovation.",
    icon: GraduationCap,
    link: "/programs/undergraduate",
  },
  {
    id: "postgraduate",
    title: "Postgraduate Programs",
    description:
      "Master's and PhD programs supporting advanced specialized research and technological leadership.",
    icon: BookOpen,
    link: "/programs/postgraduate",
  },
];

const stats = [
  { icon: Building2, value: "10", label: "Departments" },
  { icon: GraduationCap, value: "30+", label: "Programs" },
  { icon: Users, value: "6000+", label: "Students" },
  { icon: Microscope, value: "60+", label: "Laboratories" },
];

export default function AcademicPrograms() {
  return (
    <section className="py-[72px] px-6 bg-slate-50">
      <div className="max-w-[1250px] mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-semibold tracking-wider text-[#0F4C81] uppercase mb-2 block">
            Educational Excellence
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F4C81] tracking-tight">
            Academic Programs
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-[30px]">
          {programs.map((program) => {
            const Icon = program.icon;
            return (
              <div
                key={program.id}
                className="group relative bg-white p-[28px] rounded-[12px] border border-[rgba(15,76,129,0.18)] shadow-[0_4px_16px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_28px_rgba(15,76,129,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Upper Body (Icon + Text Side-by-Side) */}
                <div className="flex flex-row items-start gap-5">
                  <div className="shrink-0 p-3.5 bg-[#0F4C81]/10 rounded-xl text-[#0F4C81] group-hover:bg-[#0F4C81] group-hover:text-white transition-colors duration-300">
                    <Icon size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#0F4C81] font-bold mb-2 text-xl leading-snug">
                      {program.title}
                    </h3>
                    <p className="text-[#52708A] text-sm leading-relaxed">
                      {program.description}
                    </p>
                  </div>
                </div>

                {/* Footer Link Action */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-end">
                  <a
                    href={program.link}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C81] hover:text-[#0a355a] transition-colors"
                  >
                    <span>Explore</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </a>
                </div>
              </div>
            );
          })}

          {/* Statistics Block (Spans Across Both Grid Columns) */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 bg-blue-50 rounded-[12px] p-6 sm:p-8 border border-[rgba(15,76,129,0.18)] shadow-[0_4px_16px_rgba(0,0,0,0.04)] mt-2">
            <h3 className="text-center text-xl sm:text-2xl font-bold text-[#0F4C81] mb-6">
              Institute at a Glance
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {stats.map((stat, idx) => {
                const StatIcon = stat.icon;
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center justify-center p-4 text-center"
                  >
                    <StatIcon size={28} className="text-[#0F4C81] mb-2" />
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#0F4C81]">
                      {stat.value}
                    </span>
                    <span className="text-xs sm:text-sm text-[#52708A] font-medium mt-0.5">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
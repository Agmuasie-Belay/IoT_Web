const undergraduatePrograms = [
   {
    id: "biomedical-engineering",
    name: "Biomedical Engineering",
    description:
      "Design and development of medical devices, diagnostic tools, and therapeutic systems. Focus on the intersection of engineering principles and biological sciences.",
    durations: { regular: "5 years", extension: "6 years" },
    degrees: ["Bachelor of Science", "Minor Available"],
    accredited: true,
  },
   {
    id: "architecture",
    name: "Architecture",
    description:
      "Design and planning of buildings and urban spaces. Focus on aesthetics, functionality, and sustainability.",
    durations: { regular: "5 years", extension: "6 years" },
    degrees: ["Bachelor of Science", "Minor Available"],
    accredited: true,
  },
  {
    id: "civil-engineering",
    name: "Civil Engineering",
    description:
      "Design, construction and management of sustainable buildings and infrastructure. Covers structural analysis, geotechnical engineering, transportation systems, and water resources.",
    durations: { regular: "5 years", extension: "6 years" },
    degrees: ["Bachelor of Science", "Minor Available"],
    accredited: true,
  },
  {
    id: "electrical-engineering",
    name: "Electrical and Computer Engineering",
    description:
      "Power systems, electronics, telecommunications, control systems, and signal processing with applications in renewable energy and rural electrification.",
    durations: { regular: "5 years", extension: "6 years" },
    degrees: ["Bachelor of Science", "Minor Available"],
    accredited: false,
  },
  {
    id: "mechanical-engineering",
    name: "Mechanical Engineering",
    description:
      "Thermodynamics, fluid mechanics, materials science, manufacturing, and machine design with focus on industrial development and automation.",
    durations: { regular: "5 years", extension: "6 years" },
    degrees: ["Bachelor of Science", "Minor Available"],
    accredited: true,
  },
  {
    id: "chemical-engineering",
    name: "Chemical Engineering",
    description:
      "Process design, reaction engineering, materials processing, and environmental applications with relevance to Ethiopia's industrial sector.",
    durations: { regular: "5 years", extension: "6 years" },
    degrees: ["Bachelor of Science", "Minor Available"],
    accredited: false,
  },
  {
    id: "water-resources",
    name: "Water Resources & Environmental Engineering",
    description:
      "Solutions to environmental problems impacting water quality, sanitation, and sustainable resource management in Ethiopia and the Horn of Africa.",
    durations: { regular: "5 years", extension: "6 years" },
    degrees: ["Bachelor of Science", "Minor Available"],
    accredited: false,
  },
];

const postgraduatePrograms = [
  {
    id: "msc-civil",
    name: "MSc in Civil Engineering",
    description:
      "Advanced study in structural engineering, geotechnics, transportation, and construction management. Thesis and non-thesis tracks available.",
    durations: { regular: "2 years", extension: "3 years" },
    entry: "BSc in related field",
  },
  {
    id: "msc-electricalpower",
    name: "MSc in Electrical Power Engineering",
    description:
      "Specializations in power systems, telecommunications, control engineering, and renewable energy systems. Research-intensive program.",
    durations: { regular: "2 years", extension: "3 years" },
    entry: "BSc in related field",
  },
  {
    id: "msc-communications",
    name: "MSc in Communications Engineering",
    description:
      "Specializations in telecommunications, control engineering, and renewable energy systems. Research-intensive program.",
    durations: { regular: "2 years", extension: "3 years" },
    entry: "BSc in related field",
  },
  {
    id: "msc-mechanical",
    name: "MSc in Mechanical Engineering",
    description:
      "Advanced thermodynamics, fluid mechanics, manufacturing processes, and mechanical design. Industry-oriented and research pathways.",
    durations: { regular: "2 years", extension: "3 years" },
    entry: "BSc in related field",
  },
  {
    id: "phd",
    name: "PhD in Engineering",
    description:
      "Doctoral research across all engineering disciplines. Students work with faculty mentors on cutting-edge research with national and international impact.",
    duration: "3–4 years",
    entry: "MSc in related field",
  },
  {
    id: "pg-diploma",
    name: "Postgraduate Diploma",
    description:
      "Specialized diploma programs for professionals seeking to upgrade skills in emerging areas such as AI, renewable energy, and project management.",
    duration: "1 year",
    entry: "BSc or equivalent experience",
  },
];

const quickLinks = [
  { label: "Undergraduate Admission", href: "/admission/undergraduate" },
  { label: "Postgraduate Admission", href: "/admission/postgraduate" },
  { label: "Academic Calendar", href: "/academic-calendar" },
  { label: "Student Handbook", href: "/handbook" },
  { label: "All Programs", href: "/programs" },
];

export default function AcademicPrograms() {
  return (
    <div className="min-h-screen bg-[#F7F9FC] font-sans text-[#17324D]">
      {/* Hero Section */}
      <section className="bg-[#0F4C81] py-16 text-white border-b-4 border-[#FDB813]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#FDB813]">
            Academic Programs
          </h1>
          <p className="mt-4 text-lg md:text-xl text-blue-100 max-w-3xl leading-relaxed">
            The Institute of Technology offers comprehensive undergraduate and postgraduate programs
            designed to develop the next generation of engineers, researchers, and technology leaders
            for Ethiopia and beyond.
          </p>
        </div>
      </section>

      {/* Undergraduate Programs */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#0F4C81] mb-8 pb-3 border-b-2 border-[#FDB813]/40">
            Undergraduate Programs
          </h2>
          <div className="grid gap-6">
            {undergraduatePrograms.map((program) => (
              <div
                key={program.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 border border-[#0F4C81]/20 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <a
                      href={`/programs/${program.id}`}
                      className="text-xl font-bold text-[#0F4C81] hover:text-[#FDB813] transition-colors duration-150 inline-flex items-center gap-1 group"
                    >
                      {program.name}
                      <span className="text-[#FDB813] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150">
                        ↗
                      </span>
                    </a>
                  </div>
                  
                  <p className="mt-3 text-[#36536D] leading-relaxed">
                    {program.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[#52708A]">
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      <span>
                        Regular: <span className="font-semibold text-[#17324D]">{program.durations.regular}</span>
                      </span>
                      <span>
                        Extension: <span className="font-semibold text-[#17324D]">{program.durations.extension}</span>
                      </span>
                    </div>
                  </div>

                  {/* Degree Tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {program.degrees.map((deg, i) => (
                      <span
                        key={i}
                        className="inline-block bg-[#0F4C81]/10 text-[#0F4C81] text-xs px-3 py-1 rounded-full font-medium"
                      >
                        {deg}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Accreditation Badge */}
                {program.accredited && (
                  <div className="mt-5 pt-4 border-t border-[#0F4C81]/10 flex items-center">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C81] bg-[#FDB813]/20 px-3 py-1.5 rounded-md">
                      <svg className="w-4 h-4 fill-current text-[#0F4C81]" viewBox="0 0 20 20">
                        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                      </svg>
                      Accredited by ETA
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Postgraduate Programs */}
      <section className="py-16 bg-[#EAF1F7] border-t border-b border-[#0F4C81]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#0F4C81] mb-8 pb-3 border-b-2 border-[#FDB813]/40">
            Postgraduate Programs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {postgraduatePrograms.map((program) => (
              <div
                key={program.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 border border-[#0F4C81]/20 p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-bold text-[#0F4C81]">
                    <a
                      href={`/programs/${program.id}`}
                      className="hover:text-[#FDB813] transition-colors duration-150 inline-flex items-center gap-1 group"
                    >
                      {program.name}
                      <span className="text-[#FDB813] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150">
                        ↗
                      </span>
                    </a>
                  </h3>
                  <p className="mt-3 text-sm text-[#36536D] leading-relaxed">
                    {program.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#0F4C81]/10 text-xs text-[#52708A] space-y-1">
                  {program.durations ? (
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      <span>
                        Regular: <span className="font-semibold text-[#17324D]">{program.durations.regular}</span>
                      </span>
                      <span>
                        Extension: <span className="font-semibold text-[#17324D]">{program.durations.extension}</span>
                      </span>
                    </div>
                  ) : (
                    <div>
                      Duration: <span className="font-semibold text-[#17324D]">{program.duration}</span>
                    </div>
                  )}
                  <div>
                    Entry: <span className="font-semibold text-[#17324D]">{program.entry}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="py-12 bg-[#0F4C81]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-4">
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="bg-[#FDB813] text-[#0F4C81] font-semibold text-sm px-5 py-2.5 rounded-lg shadow-sm hover:bg-white hover:text-[#0F4C81] transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
import "../../css/academic-programs.css";

const undergraduatePrograms = [
  {
    id: "civil-engineering",
    name: "Civil Engineering",
    description:
      "Design, construction and management of sustainable buildings and infrastructure. Covers structural analysis, geotechnical engineering, transportation systems, and water resources.",
    duration: "5 years (BSc)",
    degrees: ["Bachelor of Science", "Minor Available"],
    accredited: true,
  },
  {
    id: "electrical-engineering",
    name: "Electrical Engineering",
    description:
      "Power systems, electronics, telecommunications, control systems, and signal processing with applications in renewable energy and rural electrification.",
    duration: "5 years (BSc)",
    degrees: ["Bachelor of Science", "Minor Available"],
    accredited: false,
  },
  {
    id: "mechanical-engineering",
    name: "Mechanical Engineering",
    description:
      "Thermodynamics, fluid mechanics, materials science, manufacturing, and machine design with focus on industrial development and automation.",
    duration: "5 years (BSc)",
    degrees: ["Bachelor of Science", "Minor Available"],
    accredited: true,
  },
  {
    id: "computer-science",
    name: "Computer Science",
    description:
      "Algorithms, software engineering, artificial intelligence, data science, and cybersecurity. Prepares students for technology innovation and digital transformation.",
    duration: "4 years (BSc)",
    degrees: ["Bachelor of Science", "Minor Available"],
    accredited: false,
  },
  {
    id: "chemical-engineering",
    name: "Chemical Engineering",
    description:
      "Process design, reaction engineering, materials processing, and environmental applications with relevance to Ethiopia's industrial sector.",
    duration: "5 years (BSc)",
    degrees: ["Bachelor of Science", "Minor Available"],
    accredited: false,
  },
  {
    id: "water-resources",
    name: "Water Resources & Environmental Engineering",
    description:
      "Solutions to environmental problems impacting water quality, sanitation, and sustainable resource management in Ethiopia and the Horn of Africa.",
    duration: "5 years (BSc)",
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
    duration: "2 years",
    entry: "BSc in related field",
  },
  {
    id: "msc-electrical",
    name: "MSc in Electrical Engineering",
    description:
      "Specializations in power systems, telecommunications, control engineering, and renewable energy systems. Research-intensive program.",
    duration: "2 years",
    entry: "BSc in related field",
  },
  {
    id: "msc-mechanical",
    name: "MSc in Mechanical Engineering",
    description:
      "Advanced thermodynamics, fluid mechanics, manufacturing processes, and mechanical design. Industry-oriented and research pathways.",
    duration: "2 years",
    entry: "BSc in related field",
  },
  {
    id: "msc-computer",
    name: "MSc in Computer Science",
    description:
      "Advanced algorithms, AI and machine learning, software architecture, data science, and cybersecurity. Prepares for academic and industry leadership.",
    duration: "2 years",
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
    <div className="academic-page">

      {/* Hero */}
      <section className="academic-hero">
        <div className="academic-container">
          <h1>Academic Programs</h1>
          <p>
            The Institute of Technology offers comprehensive undergraduate and postgraduate programs
            designed to develop the next generation of engineers, researchers, and technology leaders
            for Ethiopia and beyond.
          </p>
        </div>
      </section>

      {/* Undergraduate Programs */}
      <section className="academic-section">
        <div className="academic-container">
          <h2 className="academic-section-header">Undergraduate Programs</h2>
          <div className="program-list">
            {undergraduatePrograms.map((program) => (
              <div className="program-item" key={program.id}>
                <div className="program-item-body">
                  <a href={`/programs/${program.id}`} className="program-item-name">
                    {program.name} <span className="arrow">↗</span>
                  </a>
                  <p className="program-item-desc">{program.description}</p>
                  <p className="program-item-meta">Duration: <span>{program.duration}</span></p>
                  <div className="program-degrees">
                    {program.degrees.map((deg, i) => (
                      <span className="degree-tag" key={i}>{deg}</span>
                    ))}
                  </div>
                  {program.accredited && (
                    <span className="program-accredited">Accredited by the Ethiopian Ministry of Education</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Postgraduate Programs */}
      <section className="academic-section academic-section-alt">
        <div className="academic-container">
          <h2 className="academic-section-header">Postgraduate Programs</h2>
          <div className="pg-grid">
            {postgraduatePrograms.map((program) => (
              <div className="pg-card" key={program.id}>
                <h3>
                  <a href={`/programs/${program.id}`}>{program.name} ↗</a>
                </h3>
                <p>{program.description}</p>
                <p className="program-item-meta">Duration: <span>{program.duration}</span> | Entry: <span>{program.entry}</span></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="academic-quick-links">
        <div className="academic-container">
          <div className="quick-links-grid">
            {quickLinks.map((link) => (
              <a href={link.href} className="quick-link" key={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
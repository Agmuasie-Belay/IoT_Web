import "../css/student-academics.css";

const academicPrograms = [
  {
    title: "Undergraduate Programs",
    link: "/programs/undergraduate",
    description: "Bachelor of Science degrees in Civil, Electrical, Mechanical, Computer Science, Chemical, and Water Resources Engineering.",
    meta: { label1: "Programs", value1: "6 departments", label2: "Duration", value2: "4–5 years" },
  },
  {
    title: "Postgraduate Programs",
    link: "/programs/postgraduate",
    description: "Master's and PhD programs offering advanced research opportunities and specialized engineering knowledge.",
    meta: { label1: "Programs", value1: "MSc & PhD", label2: "Duration", value2: "2–4 years" },
  },
  {
    title: "Minors & Certificates",
    link: "/programs/minors",
    description: "Supplement your major with focused study in complementary engineering and technology fields.",
    meta: { label1: "Options", value1: "6 minors", label2: "Open to", value2: "All undergraduates" },
  },
];

const studentLife = [
  { icon: "🏠", title: "Housing", link: "/student-life/housing", desc: "On-campus dormitories and off-campus housing support for all students." },
  { icon: "🍽️", title: "Dining", link: "/student-life/dining", desc: "Campus cafeterias with nutritious, affordable meal plans and dietary options." },
  { icon: "🏥", title: "Health & Wellness", link: "/student-life/health", desc: "Medical clinic, counseling, and mental health services for all students." },
  { icon: "⚽", title: "Sports & Recreation", link: "/student-life/sports", desc: "Athletic facilities, intramural sports, fitness programs, and outdoor activities." },
  { icon: "🎭", title: "Clubs & Organizations", link: "/student-life/clubs", desc: "Engineering societies, cultural clubs, and student-led initiatives." },
  { icon: "🚌", title: "Transportation", link: "/student-life/transport", desc: "Campus shuttle service and transportation assistance for students." },
  { icon: "🛡️", title: "Campus Safety", link: "/student-life/safety", desc: "24/7 security, emergency response, and safety escort services." },
  { icon: "🌐", title: "International Students", link: "/student-life/international", desc: "Visa support, orientation, and cultural integration programs." },
];

const academicSupport = [
  { icon: "📚", title: "University Library", link: "/resources/library", desc: "Engineering textbooks, journals, e-resources, IEEE/ACM/ScienceDirect access, and quiet study spaces open late." },
  { icon: "💻", title: "Computing & Labs", link: "/resources/computing", desc: "24/7 computer labs, high-performance computing, MATLAB, AutoCAD, SolidWorks licenses, and specialized engineering software." },
  { icon: "🎓", title: "Tutoring & Academic Support", link: "/resources/tutoring", desc: "Free peer tutoring, faculty office hours, writing center, and study groups for core engineering courses." },
  { icon: "💼", title: "Career Development", link: "/resources/career", desc: "Resume building, interview prep, job placement, internships, and connections with industry recruiters and alumni mentors." },
  { icon: "📝", title: "Academic Advising", link: "/resources/advising", desc: "Personalized guidance for course selection, degree planning, and meeting graduation requirements from admission to graduation." },
  { icon: "♿", title: "Disability Support", link: "/resources/disability", desc: "Accommodations including extended exam time, note-taking assistance, accessible housing, and assistive technology." },
];

const calendarEvents = [
  { event: "Registration Opens", date: "Sep 1, 2026" },
  { event: "Classes Begin", date: "Sep 21, 2026" },
  { event: "Add/Drop Deadline", date: "Oct 5, 2026" },
  { event: "Midterm Exams", date: "Nov 9–20, 2026" },
  { event: "Final Exams", date: "Jan 11–22, 2027" },
  { event: "Semester Break", date: "Jan 23 – Feb 7, 2027" },
];

const deadlines = [
  { event: "Undergraduate Early", date: "Nov 1, 2026" },
  { event: "Undergraduate Regular", date: "Jan 15, 2027" },
  { event: "Postgraduate Fall", date: "Mar 1, 2027" },
  { event: "Scholarship Applications", date: "Feb 15, 2027" },
  { event: "Transfer Students", date: "Mar 15, 2027" },
  { event: "International Students", date: "Jan 31, 2027" },
];

const quickLinks = [
  { label: "All Programs", href: "/academic-programs" },
  { label: "Apply Now", href: "/admission/undergraduate" },
  { label: "Student Resources", href: "/student-resources" },
  { label: "Student Services", href: "/student-services" },
  { label: "Academic Calendar", href: "/academic-calendar" },
  { label: "Student Handbook", href: "/handbook" },
  { label: "Career Center", href: "/career" },
  { label: "Contact Us", href: "/contact" },
];

export default function StudentsAcademics() {
  return (
    <div className="sa-page">

      {/* Hero */}
      <section className="sa-hero">
        <div className="sa-container">
          <h1>Students & Academics</h1>
          <p>
            At the Institute of Technology, academic excellence and student wellbeing go hand in hand.
            Explore our programs, discover support services, and find everything you need to thrive
            as an engineering student at the University of Gondar.
          </p>
        </div>
      </section>

      {/* Academic Programs */}
      <section className="sa-section">
        <div className="sa-container">
          <h2 className="sa-section-header">Academic Programs</h2>
          <div className="sa-programs-grid">
            {academicPrograms.map((prog) => (
              <div className="sa-program-card" key={prog.link}>
                <h3><a href={prog.link}>{prog.title} ↗</a></h3>
                <p>{prog.description}</p>
                <p className="sa-program-meta">
                  {prog.meta.label1}: <span>{prog.meta.value1}</span> | {prog.meta.label2}: <span>{prog.meta.value2}</span>
                </p>
              </div>
            ))}
          </div>
          <a href="/academic-programs" className="sa-view-all">View all academic programs →</a>
        </div>
      </section>

      {/* Student Life */}
      <section className="sa-section sa-section-alt">
        <div className="sa-container">
          <h2 className="sa-section-header">Student Life</h2>
          <div className="sa-life-grid">
            {studentLife.map((item) => (
              <div className="sa-life-card" key={item.link}>
                <div className="sa-life-icon">{item.icon}</div>
                <h3><a href={item.link}>{item.title}</a></h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Support */}
      <section className="sa-section">
        <div className="sa-container">
          <h2 className="sa-section-header">Academic Support</h2>
          <div className="sa-support-list">
            {academicSupport.map((item) => (
              <div className="sa-support-item" key={item.link}>
                <div className="sa-support-icon">{item.icon}</div>
                <div className="sa-support-body">
                  <h3><a href={item.link}>{item.title} ↗</a></h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section className="sa-section sa-section-alt">
        <div className="sa-container">
          <h2 className="sa-section-header">Important Dates</h2>
          <div className="sa-calendar-grid">
            <div className="sa-calendar-column">
              <h3>Academic Calendar 2026/27</h3>
              <ul>
                {calendarEvents.map((item, i) => (
                  <li key={i}>{item.event} <span className="sa-date">{item.date}</span></li>
                ))}
              </ul>
            </div>
            <div className="sa-calendar-column">
              <h3>Application Deadlines</h3>
              <ul>
                {deadlines.map((item, i) => (
                  <li key={i}>{item.event} <span className="sa-date">{item.date}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="sa-quick-links">
        <div className="sa-container">
          <div className="sa-quick-links-grid">
            {quickLinks.map((link) => (
              <a href={link.href} className="sa-quick-link" key={link.href}>{link.label}</a>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
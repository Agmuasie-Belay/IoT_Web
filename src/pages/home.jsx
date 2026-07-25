import "../css/home.css";
import {
  CalendarDays,
  Newspaper,
  Bell,
  GraduationCap,
  BookOpen,
  Microscope,
  Users,
  Building2,
  ArrowRight,
} from "lucide-react";

const news = [
  {
    title: "Institute Launches AI and Robotics Laboratory",
    date: "July 15, 2026",
  },
  {
    title: "Applications Open for Postgraduate Programs",
    date: "July 10, 2026",
  },
  {
    title: "University of Gondar Hosts IEEE Workshop",
    date: "July 5, 2026",
  },
];

const events = [
  {
    title: "IEEE International Conference",
    date: "August 12, 2026",
  },
  {
    title: "Freshman Orientation",
    date: "September 1, 2026",
  },
  {
    title: "Research Symposium",
    date: "September 15, 2026",
  },
];

const announcements = [
  "Scholarship Applications Open",
  "Semester Registration Begins",
  "Staff Recruitment Notice",
];

export default function Home() {
  return (
    <main>
     <section className="hero">
        <div className="container hero-content">
          <h1>University of Gondar</h1>
          <h2>Institute of Technology</h2>
          <p>
            Excellence in Engineering, Technology, Innovation and Research for
            Sustainable Development.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">
              Explore Programs
            </button>
            <button className="btn-secondary">
              Apply Now
            </button>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2 className="section-title">Institute Overview</h2>

          <p className="section-text">
            The Institute of Technology at the University of Gondar is dedicated
            to producing competent engineers, conducting impactful research,
            fostering innovation, and serving society through quality education
            and technological advancement.
          </p>
        </div>
      </section>

      {/* News, Events, Announcements */}
      <section className="section light">
        <div className="container cards-3">
          <div className="card">
            <h3>
              <Newspaper size={20} />
              Latest News
            </h3>

            {news.map((item, index) => (
              <div key={index} className="list-item">
                <h4>{item.title}</h4>
                <small>{item.date}</small>
              </div>
            ))}
          </div>

          <div className="card">
            <h3>
              <CalendarDays size={20} />
              Upcoming Events
            </h3>

            {events.map((item, index) => (
              <div key={index} className="list-item">
                <h4>{item.title}</h4>
                <small>{item.date}</small>
              </div>
            ))}
          </div>

          <div className="card">
            <h3>
              <Bell size={20} />
              Announcements
            </h3>

            {announcements.map((item, index) => (
              <div key={index} className="list-item">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>    
      <section className="section light">
        <div className="container">
          <h2 className="section-title">Academic Programs</h2>

          <div className="cards-3">
            <div className="card">
              <GraduationCap size={42} />
              <h3>Undergraduate Programs</h3>
              <p>
                Engineering and Computing undergraduate degree programs.
              </p>
            </div>

            <div className="card">
              <BookOpen size={42} />
              <h3>Postgraduate Programs</h3>
              <p>
                Master's and PhD programs supporting advanced research.
              </p>
            </div>

            <div className="card">
              <Microscope size={42} />
              <h3>Research</h3>
              <p>
                Innovative multidisciplinary research addressing national and
                global challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Institute at a Glance</h2>

          <div className="stats">
            <div className="stat">
              <Building2 size={40} />
              <h2>7</h2>
              <p>Departments</p>
            </div>

            <div className="stat">
              <GraduationCap size={40} />
              <h2>30+</h2>
              <p>Programs</p>
            </div>

            <div className="stat">
              <Users size={40} />
              <h2>6000+</h2>
              <p>Students</p>
            </div>

            <div className="stat">
              <Microscope size={40} />
              <h2>60+</h2>
              <p>Laboratories</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container">
          <h2>Shape Your Future with the Institute of Technology</h2>

          <p>
            Discover world-class education, research, and innovation at the
            University of Gondar.
          </p>

          <button className="btn-primary">
            Apply Today <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </main>
  );
}
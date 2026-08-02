import { Link } from "react-router-dom";
import "../css/FacultyResearch.css";

export default function Research() {
  return (
    <section className="research-page">

      <div className="research-hero">
        <h1>Faculty & Research</h1>

        <p>
          Our faculty advance innovative research addressing global challenges
          through interdisciplinary discovery, engineering excellence, and
          technological innovation.
        </p>
      </div>


      <section className="research-section">
        <h2>Research Areas</h2>

        <div className="research-grid">

          <article>
            <h3>Artificial Intelligence & Data Science</h3>
            <p>
              Machine learning, intelligent systems, and data-driven
              engineering solutions.
            </p>
          </article>


          <article>
            <h3>Communication Systems</h3>
            <p>
              Wireless networks, 5G/6G technologies, IoT, and digital
              transformation.
            </p>
          </article>


          <article>
            <h3>Power and Energy Systems</h3>
            <p>
              Renewable energy, smart grids, and sustainable technologies.
            </p>
          </article>


        </div>
      </section>


      <section className="faculty-highlight">

        <h2>Faculty Researchers</h2>

        <div className="faculty-grid">

          <div className="faculty-card">
            <h3> <Link to="/faculty/kindu"
            className="text-blue-600 hover:text-blue-800 hover:underline"
            >
              Dr. Abebe Worku Mekonen
              </Link>
              </h3>
            <p>
              Professor of Civil Engineering
            </p>
            <span>
              Structural Engineering | Sustainable Infrastructure
            </span>
          </div>


        </div>

      </section>

    </section>
  );
}
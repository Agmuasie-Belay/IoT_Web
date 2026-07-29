import "../../css/pastdirectors.css";
import { directors } from "../../data/directors";
import { milestones } from "../../data/milestones";
export default function PastDirectors() {
  return (
    <div className="past-directors">

      <section className="pd-hero">
        <p className="pd-label">ABOUT THE INSTITUTE</p>

        <h1>Past Directors</h1>

        <p>
          The Institute of Technology has benefited from visionary leaders
          whose dedication has shaped engineering education, research,
          innovation, and community engagement at the University of Gondar.
        </p>
      </section>

      <section className="directors-list">

        {directors.map((director, index) => (
          <article
            className={`director-row ${index % 2 ? "reverse" : ""}`}
            key={director.period}
          >
            <div className="director-image">
              <img src={director.image} alt={director.name} />
            </div>

            <div className="director-info">
              <span>{director.period}</span>

              <h2>{director.name}</h2>

              <p>{director.description}</p>
            </div>
          </article>
        ))}

      </section>

    </div>
  );
}
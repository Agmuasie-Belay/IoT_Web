import "../../css/history.css";


import { milestones } from "../../data/milestones";
export default function History() {
  return (
    <div className="history-page">

      <section className="history-hero">
        <p className="history-label">ABOUT THE INSTITUTE</p>

        <h1>Our History</h1>

        <p className="history-intro">
          Since its establishment, the Institute of Technology at the
          University of Gondar has been committed to educating future
          engineers, advancing scientific discovery, and developing
          innovative technologies that contribute to Ethiopia and the
          global community.
        </p>
      </section>

      <section className="history-story">

        <div className="story-content">

          <h2>A Tradition of Excellence</h2>

          <p>
            The Institute of Technology has evolved into one of Ethiopia's
            leading engineering institutions by combining academic rigor,
            research excellence, and strong engagement with industry and
            society. Through continuous investment in teaching, laboratories,
            innovation, and community service, the Institute prepares graduates
            capable of addressing complex engineering challenges.
          </p>

          <p>
            Today, the Institute offers diverse engineering disciplines,
            supports multidisciplinary research, and promotes entrepreneurship,
            digital innovation, and sustainable development in alignment with
            the University of Gondar's strategic vision.
          </p>

        </div>
      </section>

      <section className="history-milestones">

        <h2>Milestones & Foundations</h2>

        <div className="timeline">

          {milestones.map((item) => (
            <div className="timeline-item" key={item.year}>

              <div className="timeline-year">
                {item.year}
              </div>

              <div className="timeline-card">
                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </div>

            </div>
          ))}

        </div>

      </section>

      <section className="history-values">

        <h2>Building the Future</h2>

        <div className="values-grid">

          <article>
            <h3>Engineering Education</h3>

            <p>
              Delivering internationally competitive education that prepares
              graduates to become innovative engineering professionals.
            </p>
          </article>

          <article>
            <h3>Research & Innovation</h3>

            <p>
              Advancing impactful research that addresses societal challenges
              through science, engineering, and technology.
            </p>
          </article>

          <article>
            <h3>Community Engagement</h3>

            <p>
              Applying engineering knowledge to improve communities while
              contributing to sustainable national development.
            </p>
          </article>

        </div>

      </section>

    </div>
  );
}
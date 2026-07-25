import "../../css/history.css";

const milestones = [
  {
    year: "2002",
    title: "Foundation of the Institute",
    description:
      "The Institute of Technology was established as one of the major academic units of the University of Gondar to provide quality engineering and technology education, research, and community service."
  },
  {
    year: "2008",
    title: "Expansion of Engineering Programs",
    description:
      "The Institute expanded undergraduate engineering programs while strengthening laboratory facilities, academic infrastructure, and student-centered learning."
  },
  {
    year: "2012",
    title: "Growth in Research and Innovation",
    description:
      "Research centers and innovation initiatives were strengthened to address national development priorities in engineering, digital technologies, and sustainable infrastructure."
  },
  {
    year: "2018",
    title: "Industry and International Collaboration",
    description:
      "Partnerships with industries, governmental organizations, and international universities enhanced collaborative research, staff development, and technology transfer."
  },
  {
    year: "2024",
    title: "Driving Digital Transformation",
    description:
      "The Institute continues to contribute to Ethiopia's Digital Transformation agenda through interdisciplinary research, advanced engineering education, entrepreneurship, and innovation."
  }
];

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
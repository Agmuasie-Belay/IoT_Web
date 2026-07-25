import "../../../css/pastdirectors.css";

const directors = [
  {
    name: "Founding Director",
    period: "2002 – 2006",
    image: "/assets/img/directors/director-placeholder.jpg",
    description:
      "Led the establishment of the Institute of Technology and laid the academic and administrative foundations for engineering education at the University of Gondar."
  },
  {
    name: "Director Name",
    period: "2006 – 2012",
    image: "/assets/img/directors/director-placeholder.jpg",
    description:
      "Expanded undergraduate programs, strengthened laboratory facilities, and promoted partnerships with industry and government."
  },
  {
    name: "Director Name",
    period: "2012 – 2018",
    image: "/assets/img/directors/director-placeholder.jpg",
    description:
      "Focused on research capacity building, graduate education, and international collaboration."
  },
  {
    name: "Director Name",
    period: "2018 – 2024",
    image: "/assets/img/directors/director-placeholder.jpg",
    description:
      "Advanced innovation, entrepreneurship, and digital transformation initiatives while improving academic quality."
  }
];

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
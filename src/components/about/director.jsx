import "../../css/director.css";
import directorImage from "../../assets/img/profile/director.png";
export default function Director() {

  return (

    <div className="director-page">


      {/* Page Header */}

      <section className="director-header">

        <h1>Abebe Worku Mekonnen, Scientific Director of Institute of Technology</h1>

        <div className="director-profile">
          <div className="director-image">
            <img
              src={directorImage}
              alt="Director of Institute of Technology"
            />

          </div>


          <div className="director-intro">
          <p><span className="dir-profile">Dr. Abebe Worku Mekonen </span>is a Professor of Civil Engineering
          and the Director of the Institute of Technology at the University of Gondar.He received his PhD degree from the Indian Institute of Technology Bombay in 2019. His academic and professional interests include engineering
          education, infrastructure development, research, and technological innovation. He has contributed to teaching, research, and academic
          leadership in higher education. His research interests include unsaturated soil mechanics, soil improvement techniques, laboratory and field soil tests, reinforced soils, numerical modelling in geotechnical engineering, and other broader areas of geotechnical engineering.
        </p>
    </div>
  </div>
</section>



      {/* Message */}

      <section className="director-section">

        <h2>
          Message from the Director
        </h2>


        <p>
          It is my pleasure to welcome you to the Institute of Technology.
          Our mission is to educate future engineers, researchers, and
          innovators who can address complex challenges facing society.
        </p>


        <p>
          Through excellence in teaching, impactful research, industry
          collaboration, and community engagement, we strive to become a
          leading institute of technology in Ethiopia and beyond.
        </p>


      </section>    
      <section className="director-section">
        <h2>Leadership Priorities </h2>
        <div className="priority-grid">
          <div className="priority-card">
            <h3>Academic Excellence</h3>
            <p>
              Strengthening quality engineering education and competency-based
              learning.
            </p>
          </div>
          <div className="priority-card">
            <h3>Research & Innovation</h3>

            <p>
              Promoting interdisciplinary research and technology innovation.
            </p>

          </div>



          <div className="priority-card">

            <h3>
              Industry Partnership
            </h3>

            <p>
              Building collaboration with industry and technology sectors.
            </p>

          </div>


        </div>


      </section>




      {/* Contact */}

      <section className="director-contact">

        <h2>
          Director's Office
        </h2>


        <p>
          Institute of Technology<br />
          University of Gondar<br />
          Gondar, Ethiopia
        </p>


        <p>
          Email: director.iot@uog.edu.et
        </p>
      </section>

    </div>

  );

}
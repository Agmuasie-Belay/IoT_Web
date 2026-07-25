import "../../css/visit.css";
import campusImage from "../../assets/img/campus/iot-campus.jpg";

export default function Visit() {
  return (
    <div className="visit-page">

      {/* Hero Section */}
      <section className="visit-hero">
        <img
          src={campusImage}
          alt="University of Gondar Campus"
        />
        <div className="visit-hero-overlay">
          <div className="visit-container">
            <h1>Visit the Institute of Technology</h1>
            <p>Discover our campus, meet our community, and explore the future of engineering education in Ethiopia.</p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="visit-intro">
        <div className="visit-container">
          <p>
            The Institute of Technology at the University of Gondar welcomes visitors from around the world.
            Whether you are a prospective student, academic collaborator, industry partner, or simply curious
            about our programs, we invite you to explore our campus and discover what makes our institute unique.
          </p>
        </div>
      </section>

      {/* Two Column: Directions + Visitor Info */}
      <section className="visit-main">
        <div className="visit-container">
          <div className="visit-grid">

            <div className="visit-column">
              <h2>Getting Here</h2>
              <p>
                The Institute of Technology is located on the main campus of the University of Gondar,
                in the historic city of Gondar, Ethiopia.
              </p>

              <h3>By Air</h3>
              <p>
                Gondar Airport (GDQ) is approximately 20 km from the university campus.
                Domestic flights are available from Addis Ababa Bole International Airport (ADD)
                with multiple daily connections.
              </p>

              <h3>By Road</h3>
              <p>
                Gondar is accessible by paved highway from Addis Ababa (approximately 730 km).
                Bus services operate regularly from the capital and other major cities.
              </p>

              <div className="visit-address">
                <p><strong>Institute of Technology</strong></p>
                <p>University of Gondar</p>
                <p>Fasil Campus, Atse Tewodros Road</p>
                <p>Gondar, Amhara Region, Ethiopia</p>
                <p style={{ marginTop: "10px" }}><strong>Postal Code:</strong> 196</p>
              </div>
            </div>

            <div className="visit-column">
              <h2>Visitor Information</h2>

              <h3>Office Hours</h3>
              <ul>
                <li>Monday – Thursday: 8:00 AM – 5:00 PM</li>
                <li>Friday: 8:00 AM – 12:00 PM</li>
                <li>Saturday – Sunday: Closed</li>
                <li>Public Holidays: Closed</li>
              </ul>

              <h3>Campus Tours</h3>
              <p>
                Guided campus tours are available by appointment for prospective students,
                academic delegations, and visiting scholars. Tours include visits to our
                laboratories, research centers, library, and student facilities.
              </p>

              <h3>What to Bring</h3>
              <ul>
                <li>Valid identification (passport or ID card)</li>
                <li>Visitor pass (obtained at main gate security)</li>
                <li>Comfortable walking shoes</li>
                <li>Appointment confirmation (if applicable)</li>
              </ul>

              <h3>Accessibility</h3>
              <p>
                The campus provides accessible routes to main buildings.
                Please contact us in advance if you require special assistance.
              </p>
            </div>

          </div>
        </div>
      </section>      
      {/* Info Cards */}
      <section className="visit-info-section">
        <div className="visit-container">
          <h2>Plan Your Visit</h2>
          <div className="visit-info-grid">

            <div className="visit-info-card">
              <h3>Prospective Students</h3>
              <p>
                Schedule a campus tour, meet with academic advisors, and learn about
                our undergraduate and graduate programs.
                <a href="/admissions">Learn more about admissions →</a>
              </p>
            </div>

            <div className="visit-info-card">
              <h3>Academic Visitors</h3>
              <p>
                Collaborate with our faculty, access research facilities, and explore
                partnership opportunities. Contact our International Relations Office to arrange your visit.
              </p>
            </div>

            <div className="visit-info-card">
              <h3>Industry Partners</h3>
              <p>
                Discover how your organization can engage with our students and researchers.
                We welcome industry delegations and partnership discussions.
              </p>
            </div>

          </div>
        </div>
      </section>   

    </div>
  );
}
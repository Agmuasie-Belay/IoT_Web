// AdmissionAid.jsx
import "../css/admissionaid.css";
import { Link } from "react-router-dom";

export default function AdmissionAid() {
  return (
    <div className="admission-page">

  <div className="admission-header">
      <h1>Admission & Aid</h1>
      <p>
        Information about admission requirements, financial support,
        and student opportunities.
      </p>
  </div>


  <section className="admission-section">
      <h2>Admission Information</h2>

      <div className="admission-cards">

          <div className="admission-card">
              <h3>Undergraduate Admission</h3>
              <p>
                Explore undergraduate application requirements.
              </p>
          </div>


          <div className="admission-card">
              <h3>Postgraduate Admission</h3>
              <p>
                Learn about master's and doctoral admissions.
              </p>
          </div>

      </div>
  </section>


  <section className="admission-section">

      <h2>Financial Aid</h2>

      <ul className="admission-list">
          <li>Scholarships</li>
          <li>Tuition Information</li>
          <li>Financial Support Programs</li>
      </ul>

  </section>


  <div className="admission-contact">

      <h2>Contact Admission Office</h2>

      <p>
        For admission questions, please contact the Admission Office.
      </p>

  </div>

</div>
  );
}
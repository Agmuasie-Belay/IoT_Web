import "../../css/scholarship.css";

export default function Scholarship() {
  return (
    <div className="scholarship-page">

      <div className="scholarship-header">

        <h1>Scholarships</h1>

        <p>
          The University provides scholarship opportunities and financial
          support programs to help qualified students achieve their
          academic goals.
        </p>

      </div>


      <section className="scholarship-section">
        <h2>Scholarship Opportunities</h2>
        <p>
          Scholarships are awarded based on academic excellence,
          financial need, research potential, and other eligibility
          criteria.
        </p>
        <div className="scholarship-cards">
          <div className="scholarship-card">
            <h3>Academic Excellence Scholarship</h3>
            <p>
              Awarded to students with outstanding academic performance
              and strong commitment to learning.
            </p>
          </div>
          <div className="scholarship-card">
            <h3>Research Scholarship</h3>
            <p>
              Supports postgraduate students engaged in innovative
              research and development activities.
            </p>
          </div>
          <div className="scholarship-card">
            <h3>Student Support Scholarship</h3>
            <p>
              Provides financial assistance to eligible students who
              require additional support.
            </p>
          </div>
        </div>
      </section>
      <section className="scholarship-section">
        <h2>Eligibility Requirements</h2>
        <ul className="eligibility-list">
          <li>
            Strong academic achievement
          </li>
          <li>
            Good academic standing
          </li>

          <li>
            Demonstrated financial need (where applicable)
          </li>

          <li>
            Commitment to university values and community service
          </li>

        </ul>

      </section>


      <section className="scholarship-section">

        <h2>Application Process</h2>

        <ol className="application-list">

          <li>
            Review available scholarship opportunities
          </li>

          <li>
            Prepare required documents
          </li>

          <li>
            Submit application before the deadline
          </li>

          <li>
            Await evaluation and notification
          </li>

        </ol>

      </section>


      <div className="scholarship-contact">

        <h2>Scholarship Office</h2>

        <p>
          For scholarship applications and inquiries, please contact the
          Student Affairs and Admission Office.
        </p>

      </div>


    </div>
  );
}
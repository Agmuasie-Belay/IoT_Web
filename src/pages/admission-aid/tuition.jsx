import "../../css/tuition.css";

export default function Tuition() {
  return (
    <div className="tuition-page">

      <div className="page-header">
        <h1>Tuition & Fees</h1>
        <p>
          Information about tuition costs, payment schedules, and financial
          requirements for students.
        </p>
      </div>


      <section className="tuition-section">

        <h2>Tuition Overview</h2>

        <p>
          Tuition fees are determined based on the academic program and
          level of study. The University provides transparent information
          to help students plan their educational expenses.
        </p>

      </section>


      <section className="tuition-section">

        <h2>Tuition Categories</h2>

        <div className="fee-cards">

          <div className="fee-card">
            <h3>Undergraduate Programs</h3>
            <p>
              Information about undergraduate tuition fees and payment
              schedules.
            </p>
          </div>


          <div className="fee-card">
            <h3>Postgraduate Programs</h3>
            <p>
              Information about master's and doctoral program fees.
            </p>
          </div>


          <div className="fee-card">
            <h3>Continuing Students</h3>
            <p>
              Fee information and renewal requirements for enrolled students.
            </p>
          </div>

        </div>

      </section>


      <section className="tuition-section">

        <h2>Payment Information</h2>

        <ul className="payment-list">
          <li>Tuition payment deadlines</li>
          <li>Available payment methods</li>
          <li>Student financial policies</li>
          <li>Fee clearance procedures</li>
        </ul>

      </section>


      <section className="contact-box">

        <h2>Admission Office</h2>

        <p>
          For tuition-related questions, contact the Admission and Student
          Services Office.
        </p>

      </section>


    </div>
  );
}
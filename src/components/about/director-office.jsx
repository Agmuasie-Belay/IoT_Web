import "../../css/director-office.css";
import directorImage from "../../assets/img/profile/director.png";
import academicImage from "../../assets/img/profile/animutai.png";
import researchImage from "../../assets/img/profile/tewdros.JPG";

import { managementTeam } from "../../data/managementTeam";

export default function DirectorOffice() {
  return (
    <div className="office-page">

      {/* Page Title */}
      <section className="office-title">
        <div className="office-container">
          <h1>Director's Office</h1>
          <p className="office-intro">
            The Director's Office provides strategic leadership for the
            Institute of Technology, advancing excellence in education,
            research, innovation, and community engagement while supporting
            the University's mission and national development priorities.
          </p>
        </div>
      </section>
      <section className="office-profile">
        <div className="office-container profile-grid">

          <aside className="profile-sidebar">
            <img
              src={directorImage}
              alt="Dr. Abebe Worku Mekonen"
            />
            <h2>Dr. Abebe Worku Mekonen (PhD)</h2>
            <h3>Director</h3>
            <p>Professor of Civil Engineering</p>

            <div className="profile-contact">
              <h4>Contact</h4>
              <p>director.iot@uog.edu.et</p>
              <p>Institute of Technology</p>
              <p>University of Gondar</p>
              <p>Gondar, Ethiopia</p>
            </div>
          </aside>

          <article className="profile-content">
            <h2>About the Office</h2>
            <p>
              The Director's Office serves as the executive leadership office
              of the Institute of Technology. It provides strategic direction
              for academic excellence, research and innovation, institutional
              development, international partnerships, and engagement with
              industry and society.
            </p>
            <p>
              Working collaboratively with departments, faculty members,
              students, alumni, government agencies, and international
              partners, the office seeks to position the Institute among
              Africa's leading engineering and technology institutions.
            </p>

            <h2>Leadership Responsibilities</h2>
            <ul>
              <li>Provide strategic academic leadership.</li>
              <li>Promote research excellence and innovation.</li>
              <li>Strengthen national and international partnerships.</li>
              <li>Support student success and faculty development.</li>
              <li>Lead institutional planning and quality assurance.</li>
              <li>Enhance industry collaboration and technology transfer.</li>
            </ul>            
          </article>
        </div>
      </section>

      {/* Management Team — Vertical List */}
      <section className="management-section">
        <div className="office-container">
          <h2>Management Team</h2>
          <div className="management-list">
            {managementTeam.map((member) => (
              <div className="management-item" key={member.id}>
                <img
                  src={member.image}
                  alt={member.name}
                  className="management-item-photo"
                />
                <div className="management-item-body">
                  <a href={member.link} className="management-item-name">
                    {member.name}, {member.title} <span className="arrow">↗</span>
                  </a>
                  <p className="management-item-dept">
                    <span>Department:</span> {member.department}
                  </p>
                  <p className="management-item-bio">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
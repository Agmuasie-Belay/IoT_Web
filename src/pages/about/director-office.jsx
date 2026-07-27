import "../../css/director-office.css";
import directorImage from "../../assets/img/profile/director.png";
import academicImage from "../../assets/img/profile/animutai.png";
import researchImage from "../../assets/img/profile/tewdros.JPG";

const managementTeam = [
    {
    id: "animut-gizat",
    name: "Ato Animut Gizat",
    title: "Vice Director for Academic Affairs",
    department: "Lecturer of Civil Engineering",
    bio: "Ato Animut Gizat is the Vice Director for Academic Affairs at the Institute of Technology. He oversees curriculum development, academic standards, and student success initiatives. He leads accreditation processes and faculty development programs across all departments. His research focuses on power systems and renewable energy integration in developing economies.",
    image: academicImage,
    link: "/staff/tadesse-alemu",
  },
  {
    id: "tewodros-nigatu",
    name: "Dr. Tewodros Nigatu",
    title: "Vice Director for Research & Innovation",
    department: "Professor of Chemical Engineering",
    bio: "Dr. Tewodros Nigatu serves as the Vice Director for Research & Innovation. She drives research excellence, innovation ecosystems, and technology transfer at the Institute. She builds partnerships with industry, government, and international research institutions. Her work in artificial intelligence and data science has been published in leading international journals.",
    image: researchImage,
    link: "/staff/tewodros-nigatu",
  },
  {
    id: "kebede-desta",
    name: "Ato Kebede Desta",
    title: "Executive Officer for Administration",
    department: "Administration & Operations",
    bio: "Ato Kebede Desta is the Executive Officer for Administration at the Institute of Technology. He manages school operations including finance, HR, IT, facilities, and research administration. He ensures smooth day-to-day functioning of the Institute and oversees strategic resource allocation. He previously served in senior administrative roles at the University of Gondar for over 15 years.",
    image: directorImage,
    link: "/staff/kebede-desta",
  },
  {
    id: "meskerem-assefa",
    name: "W/ro Meskerem Assefa",
    title: "Director of Student Affairs",
    department: "Student Services & Engagement",
    bio: "W/ro Meskerem Assefa leads student support services, career development, and extracurricular engagement. She advocates for student welfare and success across all programs at the Institute of Technology. She has developed comprehensive student mentoring programs and industry internship partnerships. Her background includes counseling psychology and higher education administration.",
    image: directorImage,
    link: "/staff/meskerem-assefa",
  },
  {
    id: "solomon-girma",
    name: "Dr. Solomon Girma",
    title: "Director of International Partnerships",
    department: "Global Engagement & Partnerships",
    bio: "Dr. Solomon Girma develops and maintains international collaborations, exchange programs, and global research partnerships. He facilitates faculty and student mobility worldwide and represents the Institute at international forums. He has established partnerships with universities in Europe, Asia, and North America. His expertise lies in international higher education policy and cross-border academic cooperation.",
    image: directorImage,
    link: "/staff/solomon-girma",
  },
];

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
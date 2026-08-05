import facultyPhoto from "../../../assets/img/profile/director.png";

export default function FacultyProfile() {
  const faculty = {
    name: "Dr. Abebe Worku",
    designation: "Scientific Director",
    department: "Department of Civil Engineering",

    qualifications: [
      "Ph.D. in Civil Engineering",
      "M.Sc. in Geotechnical engineering",
      "B.Sc. in Civil Engineering",
    ],

    researchInterests: [
      "unsaturated soil mechanics",
      "soil improvement techniques",
      "laboratory and field soil tests",
      "reinforced soils",
      "numerical modelling in geotechnical engineering",
    ],

    contact: {
      email: "amekonnen071@gmail.com",
      phone: "+251911707979",
      office: "Third floor, Scientific Director Office",
    },

    publications: [
      "Soil–water characteristic curve of a cement-improved clay from replicate suction measurements (2026)",
      "Numerical Modelling of Bamboo Geogrid Reinforced Fly Ash Walls under Applied Uniform Loads (2021)",
      "Feasibility of Fly Ash as a Backfill Material and Bamboo Geogrid as a Reinforcement (2018)",
      "Model Studies on Bamboo-Geogrid Reinforced Fly Ash Walls under Uniformly Distributed Load (2018)",
      "Behaviour of Bamboo–Geogrid Reinforced Fly Ash Wall Under Applied Strip Load (2017)",
    ],

    projects: [
      "Smart Campus System",
      "AI-Based Attendance System",
      "IoT Water Monitoring",
    ],

    courses: [
      "Web Development",
      "Data Structures",
      "Artificial Intelligence",
      "Internet of Things",
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">

        {/* Header */}
        <div className="bg-blue-900 text-white p-8 flex flex-col md:flex-row items-center gap-8">

          <img
            src={facultyPhoto}
            alt={faculty.name}
            className="w-48 h-48 rounded-full object-cover border-4 border-white"
          />

          <div>
            <h1 className="text-4xl font-bold text-gray-900">{faculty.name}</h1>
            <p className="text-xl mt-2">{faculty.designation}</p>
            <p>{faculty.department}</p>
          </div>

        </div>

        {/* Content */}
        <div className="p-8 space-y-8">

          {/* Qualifications */}
          <section>
            <h2 className="text-2xl font-bold text-blue-900 mb-3">
              Qualifications
            </h2>

            <ul className="list-disc list-inside space-y-2">
              {faculty.qualifications.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Research Interests */}
          <section>
            <h2 className="text-2xl font-bold text-blue-700 mb-3">
              Research Interests
            </h2>

            <div className="flex flex-wrap gap-3">
              {faculty.researchInterests.map((item, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-bold text-blue-700 mb-3">
              Contact Information
            </h2>

            <div className="space-y-2">
              <p><strong>Email:</strong> {faculty.contact.email}</p>
              <p><strong>Phone:</strong> {faculty.contact.phone}</p>
              <p><strong>Office:</strong> {faculty.contact.office}</p>
            </div>
          </section>

          {/* Publications */}
          <section>
            <h2 className="text-2xl font-bold text-blue-700 mb-3">
              Publications
            </h2>

            <ul className="list-disc list-inside space-y-2">
              {faculty.publications.map((publication, index) => (
                <li key={index}>{publication}</li>
              ))}
            </ul>
          </section>

          {/* Projects */}
          <section>
            <h2 className="text-2xl font-bold text-blue-700 mb-3">
              Projects
            </h2>

            <ul className="list-disc list-inside space-y-2">
              {faculty.projects.map((project, index) => (
                <li key={index}>{project}</li>
              ))}
            </ul>
          </section>

          {/* Courses */}
          <section>
            <h2 className="text-2xl font-bold text-blue-700 mb-3">
              Courses Taught
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {faculty.courses.map((course, index) => (
                <div
                  key={index}
                  className="bg-gray-100 rounded-lg p-4 shadow"
                >
                  {course}
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
import { useParams } from "react-router-dom";
import facultyData from "../../../data/facultyData";

export default function FacultyProfile() {
  const { id } = useParams();

  const faculty = facultyData.find(
    (item) => item.id === Number(id)
  );

  if (!faculty) {
    return <h2 className="text-2xl font-semibold p-6">Faculty not found</h2>;
  }

  return (
    <div className="max-w-5xl mx-auto p-8">

      <div className="flex flex-col md:flex-row gap-8">

        <img
          src={faculty.image}
          alt={faculty.name}
          className="w-56 h-56 rounded-lg object-cover shadow-md"
        />

        <div className="flex-1">

          <h1 className="text-3xl font-bold text-blue-900">
            {faculty.name}
          </h1>

          <p className="text-xl text-gray-700 mt-2">
            {faculty.position}
          </p>

          <p className="text-gray-600">
            <strong>Department:</strong> {faculty.department}
          </p>

          <p className="text-gray-600">
            <strong>Qualifications:</strong> {faculty.qualifications}
          </p>

          <p className="text-gray-600">
            <strong>Research Interests:</strong> {faculty.researchInterests}
          </p>

          <p className="text-gray-600">
            <strong>Email:</strong> {faculty.email}
          </p>

          <p className="text-gray-600">
            <strong>Phone:</strong> {faculty.phone}
          </p>

        </div>

      </div>

      <div className="mt-8">

        <h2 className="text-2xl font-semibold mb-3">
          Biography
        </h2>

        <p className="text-gray-700">
          {faculty.biography}
        </p>

      </div>

      <div className="mt-8">

        <h2 className="text-2xl font-semibold mb-3">
          Publications
        </h2>

        <ul className="list-disc list-inside space-y-1">
          {faculty.publications?.map((publication, index) => (
            <li key={index}>{publication}</li>
          ))}
        </ul>

      </div>

      {faculty.projects?.length > 0 && (
        <div className="mt-8">

          <h2 className="text-2xl font-semibold mb-3">
            Projects
          </h2>

          <ul className="list-disc list-inside space-y-1">
            {faculty.projects.map((project, index) => (
              <li key={index}>{project}</li>
            ))}
          </ul>

        </div>
      )}

      <div className="mt-8">

        <h2 className="text-2xl font-semibold mb-3">
          Courses Taught
        </h2>

        <ul className="list-disc list-inside space-y-1">
          {faculty.coursesTaught?.map((course, index) => (
            <li key={index}>{course}</li>
          ))}
        </ul>

      </div>

    </div>
  );
}
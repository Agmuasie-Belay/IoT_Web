import { useParams } from "react-router-dom";
import facultyData from "../../../data/facultyData";

export default function FacultyProfile() {

  const { id } = useParams();

  const faculty = facultyData.find(
    (item) => item.id === Number(id)
  );


  if (!faculty) {
    return <h2>Faculty not found</h2>;
  }


  return (
    <div>

      <img
        src={faculty.image}
        alt={faculty.name}
        width="200"
      />

      <h1>{faculty.name}</h1>

      <h3>{faculty.position}</h3>

      <p>
        Department: {faculty.department}
      </p>

      <p>
        Email: {faculty.email}
      </p>

      <p>
        Phone: {faculty.phone}
      </p>

      <p>
        {faculty.biography}
      </p>

    </div>
  );
}
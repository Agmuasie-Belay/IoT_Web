import { Link } from "react-router-dom";
import facultyData from "../../data/facultyData";

export default function FacultyDirectory() {
  return (
    <div>
      <h1>Faculty Directory</h1>

      {facultyData.map((faculty) => (
        <div key={faculty.id}>
          <img 
            src={faculty.image} 
            alt={faculty.name}
            width="100"
          />

          <h3>
            <Link to={`/faculty-research/faculty/${faculty.id}`}>
              {faculty.name}
            </Link>
          </h3>

          <p>{faculty.position}</p>
        </div>
      ))}
    </div>
  );
}
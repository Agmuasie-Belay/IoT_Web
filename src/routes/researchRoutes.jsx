import { Route } from "react-router-dom";

import FacultyResearch from "../pages/FacultyResearch";

import FacultyDirectory from "../components/faculty_and_research/faculty-directory";
import SchoolsDepartment from "../components/faculty_and_research/schools-department";
import ResearchLab from "../components/faculty_and_research/researchlab-center";
import ResearchProject from "../components/faculty_and_research/research-projects";
import Publications from "../components/faculty_and_research/publication-and-repository";
//import KinduProfile from "../components/faculty_and_research/faculty-profile/kinduprofile";
import KinduProfile from "../components/faculty_and_research/faculty-profile/kindu-profile";


const researchRoutes = (

<>

<Route
 path="faculty-research"
 element={<FacultyResearch />}
/>


<Route
 path="faculty-research/faculty"
 element={<FacultyDirectory />}
/>


<Route
 path="faculty-research/school-departments"
 element={<SchoolsDepartment />}
/>


<Route
 path="faculty-research/researchlabs-centers"
 element={<ResearchLab />}
/>


<Route
 path="faculty-research/projects"
 element={<ResearchProject />}
/>
<Route
  path="faculty/:id"
  element={<KinduProfile />}
/>

<Route
 path="faculty-research/publication-and-repository"
 element={<Publications />}
/>


</>

);


export default researchRoutes;
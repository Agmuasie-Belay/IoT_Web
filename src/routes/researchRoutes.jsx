import { Route } from "react-router-dom";

import FacultyResearch from "../pages/FacultyResearch";

import FacultyDirectory from "../components/faculty_and_research/faculty-directory";
import SchoolsDepartment from "../components/faculty_and_research/schools-department";
import ResearchLab from "../components/faculty_and_research/researchlab-center";
import ResearchProject from "../components/faculty_and_research/research-projects";
import Publications from "../components/faculty_and_research/publication-and-repository";

import FacultyProfile from "../components/faculty_and_research/faculty-profile/facultyprofile";
import DepartmentLayout from "../layouts/DepartmentLayout";

import DepartmentHome from "../pages/DepartmentHome";

// this import is for department Administration imported by wondimu
import DepartmentAdministration from "../components/faculty_and_research/DepartmentAdministration";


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


    {/* Dynamic faculty profile */}
    <Route
      path="faculty-research/faculty/:id"
      element={<FacultyProfile />}
    />
<Route
  path="/departments/:departmentSlug"
  element={<DepartmentLayout />}
>
  <Route
    index
    element={<DepartmentHome />}
  />
  
</Route>
    <Route
      path="faculty-research/publication-and-repository"
      element={<Publications />}
    />
    //this is for department administration imported by wondimu
    <Route
      path="departments/:departmentSlug/administration"
      element={<DepartmentAdministration />}
    />

  </>
);


export default researchRoutes;
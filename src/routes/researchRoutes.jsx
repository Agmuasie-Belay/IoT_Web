import { Route } from "react-router-dom";

import FacultyResearch from "../pages/FacultyResearch";

import Projects from "../components/faculty_and_research/Research/Projects";
import ResearchPublications from "../components/faculty_and_research/Research/ResearchPublications";
import SeminarPresentations from "../components/faculty_and_research/Research/SeminarPresentations";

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

    {/* =========================
        FACULTY & RESEARCH
    ========================== */}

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
      path="faculty-research/publication-and-repository"
      element={<Publications />}
    />

    {/* Dynamic faculty profile */}
    <Route
      path="faculty-research/faculty/:id"
      element={<FacultyProfile />}
    />


    {/* =========================
        DEPARTMENT
    ========================== */}

    <Route
      path="/departments/:departmentSlug"
      element={<DepartmentLayout />}
    >
      <Route
        index
        element={<DepartmentHome />}
      />
    </Route>


    {/* =========================
        DEPARTMENT RESEARCH
    ========================== */}

    {/* Projects */}
    <Route
      path="/departments/:departmentSlug/projects"
      element={<Projects />}
    />

    {/* Research and Publications */}
    <Route
      path="/departments/:departmentSlug/research-publications"
      element={<ResearchPublications />}
    />

    {/* Seminar Presentations */}
    <Route
      path="/departments/:departmentSlug/seminar-presentations"
      element={<SeminarPresentations />}
    />
    //this is for department administration imported by wondimu
    <Route
      path="departments/:departmentSlug/administration"
      element={<DepartmentAdministration />}
    />

  </>
);

export default researchRoutes;
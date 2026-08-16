import { Route } from "react-router-dom";

import DepartmentAbout from "../components/faculty_and_research/department/DepartmentAbout";
import DepartmentAdministration from "../components/faculty_and_research/DepartmentAdministration";

const SchoolDepartmentRoutes = (
  <>
    <Route path="about" element={<DepartmentAbout />} />
    <Route path="administration" element={<DepartmentAdministration/>}/>



    {/* ADD YOUR ROUTES HERE */}
    {/* <Route path="faculty" element={<DepartmentFaculty />} /> */}
    {/* <Route path="programs" element={<DepartmentProgramsPage />} /> */}
    {/* <Route path="research" element={<DepartmentResearch />} /> */}
  </>
);

export default SchoolDepartmentRoutes;
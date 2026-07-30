import { Route } from "react-router-dom";

import StudentAcademics from "../pages/student-academics";
import AcademicPrograms from "../components/students_and_academics/academic-programs";


const academicRoutes = (
  <>
    <Route
      path="student-academics"
      element={<StudentAcademics />}
    />

    <Route
      path="student-academics/academic-programs"
      element={<AcademicPrograms />}
    />
  </>
);


export default academicRoutes;
import { Route } from "react-router-dom";

import StudentAcademics from "../pages/student-academics";
import AcademicPrograms from "../components/students_and_academics/academic-programs";
import StudentServices from "../components/students_and_academics/StudentService";
import Calendar from "../components/students_and_academics/Calendar";
import CareerDevelopment from "../components/students_and_academics/CareerDevelopment";
import QaulityAssurance from "../components/students_and_academics/QualityAssurance";

const academicRoutes = (
  <>
    <Route path="student-academics" element={<StudentAcademics />} />
    <Route path="student-academics/academic-programs"    element={<AcademicPrograms />}   />
    <Route path="student-academics/student-service"   element={<StudentServices />} />
    <Route path="student-academics/academic-calendar" element={<Calendar />} />
    <Route path= "student-academics/career-development" element={<CareerDevelopment />} />
    <Route path= "student-academics/quality-assurance" element={<QaulityAssurance />} />
  </>
);


export default academicRoutes;
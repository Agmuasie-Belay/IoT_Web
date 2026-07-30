<<<<<<< HEAD
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";


=======
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import Home from "./pages/home";
import Tuition from "./components/admissions_and_aid/tuition";
import Scholarship from "./components/admissions_and_aid/scholarship";
import AdmissionAid from "./pages/admission-aid";
import StudentAcademics from "./pages/student-academics";
import AcademicPrograms from "./components/students_and_academics/academic-programs";
import About from "./pages/about";
import Director from "./components/about/director";
import DirectorOffice from "./components/about/director-office";
import Visit from "./components/about/visit";
import History from "./components/about/history";
import PastDirectors from "./components/about/past-directors";
import FacultyResearch from "./pages/FacultyResearch";
import FacultyDirectory from "./components/faculty_and_research/faculty-directory";
import SchoolsDepartment from "./components/faculty_and_research/schools-department";
import ResearchLab from "./components/faculty_and_research/researchlab-center";
import ResearchProject from "./components/faculty_and_research/research-projects";
import Publications from "./components/faculty_and_research/publication-and-repository";
import NewsAndEvents from "./pages/news-and-event";
>>>>>>> 0e208a32a785637c604ae1a8fce29663e3f22f64
function App() {

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );

}

export default App;
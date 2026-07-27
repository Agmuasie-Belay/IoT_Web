import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout";
import Home from "./pages/home";
import Tuition from "./pages/admission-aid/tuition";
import Scholarship from "./pages/admission-aid/scholarship";
import AdmissionAid from "./pages/admission-aid";
import StudentAcademics from "./pages/student-academics";
import AcademicPrograms from "./pages/student-academics/academic-programs";
import About from "./pages/about";
import Director from "./pages/about/director";
import DirectorOffice from "./pages/about/director-office";
import Visit from "./pages/about/visit";
import History from "./pages/about/history";
import PastDirectors from "./pages/about/history/past-directors";
import FacultyResearch from "./pages/FacultyResearch";
import FacultyDirectory from "./pages/faculty-research/faculty-directory";
import SchoolsDepartment from "./pages/faculty-research/schools-department";
import ResearchLab from "./pages/faculty-research/researchlab-center";
import ResearchProject from "./pages/faculty-research/research-projects";
import Publications from "./pages/faculty-research/publication-and-repository";
import NewsAndEvents from "./pages/news-and-event";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path ="admission-aid/scholarship" element={<Scholarship />}/>
          <Route path="admission-aid/tuition" element={<Tuition />}/>
          <Route path="admission-aid" element={<AdmissionAid />}/> 
          <Route path="student-academics" element={<StudentAcademics />}/>
          <Route path="student-academics/academic-programs" element={<AcademicPrograms />}/>
          <Route path="about" element={<About />}/>
          <Route path="about/director" element={<Director />}/> 
          <Route path="about/director-office" element={<DirectorOffice />}/>  
          <Route path="about/visit" element={<Visit />}/>
          <Route path="about/history" element={< History />}/>
          <Route path="about/history/past-directors" element={<PastDirectors/>}/>
          <Route path="faculty-research" element={<FacultyResearch/>}/>
          <Route path="faculty-research/faculty" element={<FacultyDirectory/>}/>
          <Route path="faculty-research/school-departments" element={<SchoolsDepartment/>}/>
          <Route path="faculty-research/researchlabs-centers" element={<ResearchLab/>}/>
          <Route path="faculty-research/projects" element={<ResearchProject/>}/>
          <Route path="faculty-research/publication-and-repository" element ={<Publications/>}/>
          <Route path="news-and-events" element={<NewsAndEvents/>}/>
          
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
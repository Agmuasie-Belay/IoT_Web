import { Routes, Route } from "react-router-dom";

import Layout from "../layouts/Layout";
import DepartmentLayout from "../layouts/DepartmentLayout"; 
;
import Home from "../pages/home";
import DepartmentContact from "../pages/DepartmentContact"; 
import aboutRoutes from "./aboutRoutes";
import admissionRoutes from "./admissionRoutes";
import academicRoutes from "./academicRoutes";
import researchRoutes from "./researchRoutes";
import contactRoutes from "./contactRoutes";
import newsEventsRoutes  from './newsEventsRoutes.jsx';
import departmentContactRoutes from "./departmentContactRoutes";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        {aboutRoutes}

        {admissionRoutes}

        {academicRoutes}

        {researchRoutes}

        
        

        {contactRoutes}
        {newsEventsRoutes}
        


      </Route>
        
      <Route path="/departments/:departmentSlug" element={<DepartmentLayout />}>
        <Route path="contact" element={<DepartmentContact />} />
      </Route>
    </Routes>
  );
}

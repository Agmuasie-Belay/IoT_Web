import { Routes, Route } from "react-router-dom";

import Layout from "../layouts/Layout";
import DepartmentLayout from "../layouts/DepartmentLayout";

import Home from "../pages/home";
import DepartmentContact from "../pages/DepartmentContact";

import aboutRoutes from "./aboutRoutes";
import admissionRoutes from "./admissionRoutes";
import academicRoutes from "./academicRoutes";
import researchRoutes from "./researchRoutes";
import contactRoutes from "./contactRoutes";
import newsEventsRoutes from "./newsEventsRoutes.jsx";
import SchoolDepartmentRoutes from "./SchoolDepartmentRoutes.jsx";
import DepartmentHome from "../pages/DepartmentHome.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      {/* =========================================
          UNIVERSITY ROUTES
      ========================================= */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        {aboutRoutes}
        {admissionRoutes}
        {academicRoutes}
        {researchRoutes}
        {contactRoutes}
        {newsEventsRoutes}
      </Route>

      {/* =========================================
          DEPARTMENT ROUTES
      ========================================= */}
      
      <Route path="/departments/:slug" element={<Layout />}>
        <Route index element={<DepartmentHome />} />

        {SchoolDepartmentRoutes}
      </Route>
       <Route path="/departments/:departmentSlug" element={<DepartmentLayout />}>
        <Route path="contact" element={<DepartmentContact />} />
      </Route>
    </Routes>
  );
}

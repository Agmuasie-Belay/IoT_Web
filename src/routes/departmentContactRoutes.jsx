// src/routes/departmentContactRoutes.jsx
import { Routes, Route } from "react-router-dom";

import DepartmentContact from "../pages/DepartmentContact";
import AboutHero from "../components/about/AboutHero";

export default function DepartmentContactRoutes() {
  return (
    <Routes>
      <Route path="/departments/:departmentSlug/contact" element={<DepartmentContact />} />
    </Routes>
  );
}
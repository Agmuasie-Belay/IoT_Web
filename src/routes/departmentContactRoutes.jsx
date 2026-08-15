// src/routes/departmentContactRoutes.jsx
import { Routes, Route } from "react-router-dom";
import DepartmentLayout from "../layouts/DepartmentLayout";
import DepartmentContact from "../pages/DepartmentContact";

export default function DepartmentContactRoutes() {
  return (
    <Routes>
      <Route path="/departments/:departmentSlug/contact" element={<DepartmentContact />} />
    </Routes>
  );
}
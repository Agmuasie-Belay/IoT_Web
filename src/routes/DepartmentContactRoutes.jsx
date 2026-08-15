// src/routes/departmentContactRoutes.jsx
import { Routes, Route } from "react-router-dom";
import DepartmentLayout from "../layouts/DepartmentLayout";
import DepartmentContact from "../pages/DepartmentContact";

const departmentContactRoutes = (
  <Routes>
    <Route path="/departments/:departmentSlug" element={<DepartmentLayout />}>
      <Route path="contact" element={<DepartmentContact />} />
    </Route>
  </Routes>
);

export default departmentContactRoutes;
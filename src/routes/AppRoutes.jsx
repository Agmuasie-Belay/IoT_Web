import { Routes, Route } from "react-router-dom";

import Layout from "../layouts/Layout";

import Home from "../pages/home";

import aboutRoutes from "./AboutRoutes";
import admissionRoutes from "./AdmissionRoutes";
import academicRoutes from "./AcademicRoutes";
import researchRoutes from "./ResearchRoutes";
import commonRoutes from "./CommonRoutes";
import contactRoutes from "./contactRoutes"

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        {aboutRoutes}

        {admissionRoutes}

        {academicRoutes}

        {researchRoutes}

        {commonRoutes}

        {contactRoutes}
      </Route>
    </Routes>
  );
}

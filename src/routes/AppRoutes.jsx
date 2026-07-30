import { Routes, Route } from "react-router-dom";

import Layout from "../layouts/Layout";

import Home from "../pages/home";

import aboutRoutes from "./aboutRoutes";
import admissionRoutes from "./admissionRoutes";
import academicRoutes from "./academicRoutes";
import researchRoutes from "./researchRoutes";
import commonRoutes from "./commonRoutes";


export default function AppRoutes(){

  return (

    <Routes>

      <Route path="/" element={<Layout />}>

        <Route 
          index 
          element={<Home />} 
        />


        {aboutRoutes}

        {admissionRoutes}

        {academicRoutes}

        {researchRoutes}

        {commonRoutes}


      </Route>

    </Routes>

  );

}
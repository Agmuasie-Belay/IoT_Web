import { Route } from "react-router-dom";

import AdmissionAid from "../pages/admission-aid";

import Tuition from "../components/admissions_and_aid/tuition";
import Scholarship from "../components/admissions_and_aid/scholarship";


const admissionRoutes = (

<>

<Route
 path="admission-aid"
 element={<AdmissionAid />}
/>


<Route
 path="admission-aid/scholarship"
 element={<Scholarship />}
/>


<Route
 path="admission-aid/tuition"
 element={<Tuition />}
/>

</>

);


export default admissionRoutes;
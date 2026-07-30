import { Route } from "react-router-dom";

import Layout from "../layouts/Layout";
import About from "../pages/about";
import AboutHero from "../components/about/AboutHero";
import InstituteOverview from "../components/about/InstituteOverview";
import VisionMission from "../components/about/VisionMission";
import DirectorSection from "../components/about/DirectorSection";
import Director from "../components/about/DirectorSection";
import DirectorOffice from "../components/about/director-office";
import Visit from "../components/about/visit";
import History from "../components/about/history";
import PastDirectors from "../components/about/past-directors";


const aboutRoutes = (
  <Route path="about" element={<About />}>
    <Route index element={<AboutHero />} />

    <Route path="overview" element={<InstituteOverview />} />

    <Route path="vision-mission" element={<VisionMission />} />

    <Route path="director-message" element={<DirectorSection />} />

    <Route path="director" element={<Director />} />

    <Route path="director-office" element={<DirectorOffice />} />

    <Route path="visit" element={<Visit />} />

    <Route path="history" element={<History />} />

    <Route path="history/past-directors" element={<PastDirectors />} />
  </Route>
);

export default aboutRoutes;

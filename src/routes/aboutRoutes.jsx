import { Route } from "react-router-dom";

import About from "../pages/about";
import AboutHero from "../components/about/AboutHero";
import InstituteOverview from "../components/about/InstituteOverview";
import VisionMission from "../components/about/VisionMission";
import DirectorSection from "../components/about/DirectorSection";
import DirectorOffice from "../components/about/DirectorOffice";
import VisitTheInstitute from "../components/about/VisitTheInstitute";
import InstituteHistory from "../components/about/InstituteHistory";
import PastDirectors from "../components/about/PastDirectors";

const aboutRoutes = (
  <Route path="/about">
    {/* The index element is the landing page for About section */}
    <Route index element={<About />} />{" "}
    <Route path="institute-overview" element={<InstituteOverview />} />
    <Route path="vision-mission" element={<VisionMission />} />
    <Route path="director-profile" element={<DirectorSection />} />
    <Route path="director-office" element={<DirectorOffice />} />
    <Route path="visit-the-institute" element={<VisitTheInstitute />} />
    <Route path="history-of-the-institute" element={<InstituteHistory />} />
    <Route path="history-of-the-institute/past-directors" element={<PastDirectors />} />
   
  </Route>
);

export default aboutRoutes;

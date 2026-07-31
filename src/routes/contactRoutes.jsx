import { Route } from "react-router-dom";
import ContactPage from "../pages/ContactPage";

const contactRoutes = (
  <Route path="contact" element={<ContactPage />} />
);

export default contactRoutes;
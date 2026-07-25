import { MapPin, Mail, Phone } from "lucide-react";
import "./topbar.css";
export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container">

        <div>
          University of Gondar
        </div>

        <div className="top-links">

          <a href="#">
            <MapPin size={15} />
            Maps and Directory
          </a>

          <a href="#">
            <Phone size={15} />
            Contact
          </a>      

        </div>

      </div>
    </div>
  );
}
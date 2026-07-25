import logo from "../assets/logo.png";
import { Search } from "lucide-react";
import "./megamenu.css";
export default function MainHeader() {
  return (
    <header className="main-header">

      <div className="container">

        <div className="brand">

          <img src={logo} alt="logo" />

          <div>

            <span className="small-title">
              UNIVERSITY OF GONDAR
            </span>

            <h1>Institute of Technology</h1>

          </div>

        </div>

        <div className="search">

          <input
            placeholder="Search..."
          />

          <Search size={18} />

        </div>

      </div>

    </header>
  );
}
// ResearchLabsAndCenters.js
import React from "react";
import "../../css/researchlab.css";

const labs = [
  { id: 6, name: "Gondar AI & Robotics Lab", url: "/labs/1" },
  { id: 7, name: "Blue Nile Water Resources Lab", url: "/labs/2" },
  { id: 8, name: "Ethiopian Energy Systems Lab", url: "/labs/3" },
  { id: 10, name: "Health Innovation Lab", url: "/labs/5" },
  { id: 11, name: "Manufacturing & Materials Lab", url: "/labs/6" },
  { id: 12, name: "Space Science & Satellite Lab", url: "/labs/7" },
  { id: 13, name: "Telecommunication Systems Lab", url: "/labs/8" },
  { id: 14, name: "Environmental Monitoring Lab", url: "/labs/9" },
  { id: 16, name: "Biomedical Device Innovation Lab", url: "/labs/11" },
  { id: 17, name: "Architecture & Urban Design Lab", url: "/labs/12" },
];

const centers = [
  { id: 18, name: "Center for Advanced Manufacturing", url: "/centers/1" },
  { id: 19, name: "Center for Sustainable Energy Research", url: "/centers/2" },
  { id: 20, name: "Center for Water & Climate Studies", url: "/centers/3" },
  { id: 21, name: "Center for Digital Transformation", url: "/centers/4" },
  { id: 22, name: "Center for Materials Innovation", url: "/centers/5" },
  { id: 23, name: "Center for Health Technologies", url: "/centers/6" },
  { id: 24, name: "Center for Space Science & Applications", url: "/centers/7" },
  { id: 25, name: "Center for Urban & Regional Planning", url: "/centers/8" },
];

export default function ResearchLabsAndCenters() {
  return (
    <div className="research-container">
      <header className="research-page-header">
        <h1>Institutes, Labs and Centers</h1>
        <p className="research-page-subtitle">
          Driving innovation through interdisciplinary research and collaboration
        </p>
      </header>
      <section className="research-section">
        <h2 className="research-section-title">Labs</h2>
        <ul className="research-list">
          {labs.map((item) => (
            <li key={item.id}>
              <a href={item.url} className="research-link">
                {item.name}
                <span className="link-arrow">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="research-section">
        <h2 className="research-section-title">Centers</h2>
        <ul className="research-list">
          {centers.map((item) => (
            <li key={item.id}>
              <a href={item.url} className="research-link">
                {item.name}
                <span className="link-arrow">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
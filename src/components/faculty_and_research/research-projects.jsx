import React, { useState } from "react";
import "../../css/researchproject.css";

// Sample project data
const projectsData = [
  {
    id: 1,
    name: "AI-Driven Healthcare Diagnostics in Low-Resource Settings",
    funder: "Global Health Foundation",
    duration: "2024 - 2026",
    status: "Ongoing",
    pi: "Dr. Elena Rostova",
    description:
      "Developing low-cost, offline-capable machine learning tools to assist rural health workers in detecting common cardiovascular and respiratory conditions."
  },
  {
    id: 2,
    name: "Sustainable Urban Water Management Systems",
    funder: "National Science Council",
    duration: "2025 - 2027",
    status: "Ongoing",
    pi: "Prof. Marcus Vance",
    description:
      "Investigating smart sensor networks and eco-friendly filtration techniques to mitigate urban runoff contamination and improve water reuse."
  },
  {
    id: 3,
    name: "Renewable Energy Grid Integration for Rural Communities",
    funder: "Clean Energy Grant Program",
    duration: "2021 - 2023",
    status: "Completed",
    pi: "Dr. Sarah Chen",
    description:
      "Successfully deployed modular solar micro-grids across three remote pilot regions, evaluating economic impact and grid stability over a 24-month period."
  },
  {
    id: 4,
    name: "Climate Resilient Crop Varieties Optimization",
    funder: "Agricultural Research Trust",
    duration: "2022 - 2024",
    status: "Completed",
    pi: "Prof. Ahmed Hassan",
    description:
      "Identified key genetic markers in local cereal crops to improve drought resistance without compromising yield quality or nutritional value."
  }
];

export default function ResearchProjects() {
  const [activeTab, setActiveTab] = useState("Ongoing");

  const filteredProjects = projectsData.filter(
    (project) => project.status === activeTab
  );

  return (
    <div className="mx-auto mb-8 max-w-[1000px] bg-white py-0 sm:px-0 ">
      {/* Header */}
      <div className="bg-[#006DAE] text-white px-6 py-12 border-b-4 border-yellow-400 ">
        <h1 className="mb-1 tracking-tight px-4 py-4 font-bold uppercase text-yellow-300 text-3xl sm:text-[2.6rem]">
          Research Projects
        </h1>
        <p className="font-normal opacity-85 text-base sm:text-[1.1rem]">
          Discover our ongoing and completed research initiatives across various disciplines.
        </p>
      </div>

      {/* Main Section */}
      <section className="research-section">
        {/* Horizontal Tabs */}
        <div className="tabs-container" role="tablist">
          <button
            className={`tab-btn ${activeTab === "Ongoing" ? "active" : ""}`}
            onClick={() => setActiveTab("Ongoing")}
            role="tab"
            aria-selected={activeTab === "Ongoing"}
          >
            Ongoing Projects
          </button>
          <button
            className={`tab-btn ${activeTab === "Completed" ? "active" : ""}`}
            onClick={() => setActiveTab("Completed")}
            role="tab"
            aria-selected={activeTab === "Completed"}
          >
            Completed Projects
          </button>
        </div>

        {/* Projects List */}
        <div className="projects-grid">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <div key={project.id} className="project-card">
                <div className="project-card-header">
                  <h3>{project.name}</h3>
                  <span
                    className={`status-badge ${project.status.toLowerCase()}`}
                  >
                    {project.status}
                  </span>
                </div>

                <div className="project-meta">
                  <p>
                    <strong>Funder:</strong> {project.funder}
                  </p>
                  <p>
                    <strong>Duration:</strong> {project.duration}
                  </p>
                  <p>
                    <strong>Principal Investigator (PI):</strong> {project.pi}
                  </p>
                </div>

                <p className="project-description">{project.description}</p>
              </div>
            ))
          ) : (
            <p className="no-projects">
              No {activeTab.toLowerCase()} projects found.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
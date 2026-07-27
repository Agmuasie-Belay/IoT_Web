import React, { useState } from "react";
import "../../css/publications.css";

// Sample publications data
const publicationsData = [
  {
    id: 1,
    title: "Deep Learning Approaches for Offline Edge-Device Diagnostics",
    authors: "Dr. Elena Rostova, Prof. Marcus Vance",
    type: "Journal Article",
    venue: "IEEE Transactions on Medical Imaging",
    year: "2025",
    citations: 14,
    abstract: "This paper presents a compressed neural network architecture optimized for low-resource microcontrollers used in point-of-care medical screening.",
    link: "https://doi.org/10.1000/sample1"
  },
  {
    id: 2,
    title: "Urban Runoff Management Using Distributed Sensor Arrays",
    authors: "Prof. Marcus Vance, Dr. Sarah Chen",
    type: "Conference Paper",
    venue: "International Conference on Hydroinformatics",
    year: "2024",
    citations: 8,
    abstract: "A comprehensive framework for evaluating real-time water quality metrics using solar-powered LoRaWAN sensor nodes across urban basins.",
    link: "https://doi.org/10.1000/sample2"
  },
  {
    id: 3,
    title: "Micro-Grid Stability Metrics in Decoupled Rural Systems",
    authors: "Dr. Sarah Chen, Prof. Ahmed Hassan",
    type: "Journal Article",
    venue: "Renewable & Sustainable Energy Reviews",
    year: "2023",
    citations: 32,
    abstract: "An empirical study evaluating voltage stability parameters in isolated photovoltaic arrays across three distinct climate zones.",
    link: "https://doi.org/10.1000/sample3"
  }
];

// Sample repositories data
const repositoriesData = [
  {
    id: 1,
    title: "EdgeDiag-ML",
    type: "Source Code",
    platform: "GitHub",
    year: "2025",
    license: "MIT License",
    description: "Lightweight TensorFlow Lite model benchmarks and training scripts for medical diagnostic classification on edge hardware.",
    link: "https://github.com/example/edgediag-ml"
  },
  {
    id: 2,
    title: "UrbanWater-Sensors-Dataset",
    type: "Open Dataset",
    platform: "Zenodo",
    year: "2024",
    license: "CC-BY-4.0",
    description: "Two-year continuous water quality time-series dataset collected from 45 monitoring nodes in the metro catchment area.",
    link: "https://zenodo.org/record/example"
  },
  {
    id: 3,
    title: "MicroGrid-Sim-Toolbox",
    type: "Simulation Model",
    platform: "GitLab",
    year: "2023",
    license: "GPL-3.0",
    description: "MATLAB/Simulink modules for simulating transient load profiles in off-grid solar-battery hybrid systems.",
    link: "https://gitlab.com/example/microgrid-sim"
  }
];

export default function Publications() {
  const [activeTab, setActiveTab] = useState("Publications");
  const [searchTerm, setSearchTerm] = useState("");

  const isPubs = activeTab === "Publications";
  const rawList = isPubs ? publicationsData : repositoriesData;

  const filteredItems = rawList.filter((item) => {
    const search = searchTerm.toLowerCase();
    return (
      item.title.toLowerCase().includes(search) ||
      (item.authors && item.authors.toLowerCase().includes(search)) ||
      (item.description && item.description.toLowerCase().includes(search)) ||
      (item.venue && item.venue.toLowerCase().includes(search)) ||
      (item.platform && item.platform.toLowerCase().includes(search))
    );
  });

  return (
    <div className="pub-page">
      {/* Header */}
      <div className="pub-header">
        <h1>Publications & Repositories</h1>
        <p>
          Explore peer-reviewed research outputs, open datasets, and software repositories.
        </p>
      </div>

      {/* Main Section */}
      <section className="pub-section">
        {/* Horizontal Tabs */}
        <div className="tabs-container" role="tablist">
          <button
            className={`tab-btn ${activeTab === "Publications" ? "active" : ""}`}
            onClick={() => setActiveTab("Publications")}
            role="tab"
            aria-selected={activeTab === "Publications"}
          >
            Publications
          </button>
          <button
            className={`tab-btn ${activeTab === "Repositories" ? "active" : ""}`}
            onClick={() => setActiveTab("Repositories")}
            role="tab"
            aria-selected={activeTab === "Repositories"}
          >
            Data & Code Repositories
          </button>
        </div>

        {/* Search Bar */}
        <div className="search-bar-container">
          <input
            type="text"
            className="pub-search-input"
            placeholder={
              isPubs
                ? "Search by title, author, or journal..."
                : "Search by title, description, or platform..."
            }
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Content List */}
        <div className="pub-grid">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <div key={item.id} className="pub-card">
                <div className="pub-card-header">
                  <h3>{item.title}</h3>
                  <span className="type-badge">{item.type}</span>
                </div>

                {/* Publications Metadata */}
                {isPubs ? (
                  <>
                    <p className="pub-authors">{item.authors}</p>
                    <div className="pub-meta">
                      <p>
                        <strong>Venue:</strong> {item.venue} ({item.year})
                      </p>
                      <p>
                        <strong>Citations:</strong> {item.citations}
                      </p>
                    </div>
                    <p className="pub-description">{item.abstract}</p>
                  </>
                ) : (
                  /* Repositories Metadata */
                  <>
                    <div className="pub-meta">
                      <p>
                        <strong>Platform:</strong> {item.platform} ({item.year})
                      </p>
                      <p>
                        <strong>License:</strong> {item.license}
                      </p>
                    </div>
                    <p className="pub-description">{item.description}</p>
                  </>
                )}

                <div className="pub-card-footer">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pub-link-btn"
                  >
                    {isPubs ? "View Publication / DOI" : "Access Repository"} &rarr;
                  </a>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">
              No {activeTab.toLowerCase()} match your search query.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
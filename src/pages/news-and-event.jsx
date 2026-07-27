import React, { useState } from "react";
import "../css/newsandevents.css";

// Sample news data
const newsData = [
  {
    id: 1,
    title: "University Secures $2.5M Grant for AI Healthcare Research",
    date: "October 24, 2025",
    category: "Announcement",
    summary:
      "The Department of Computer Science has been awarded a major grant to advance offline machine learning diagnostics for underserved clinics.",
    author: "Communications Office",
    link: "#"
  },
  {
    id: 2,
    title: "Annual Student Innovation Showcase Winners Announced",
    date: "October 12, 2025",
    category: "Campus Life",
    summary:
      "Over 40 student-led research teams presented projects ranging from micro-grid energy systems to climate-resilient agriculture.",
    author: "Academic Affairs",
    link: "#"
  },
  {
    id: 3,
    title: "New International Research Partnership Established with ETH Zürich",
    date: "September 28, 2025",
    category: "Global Outreach",
    summary:
      "A new bilateral agreement will allow joint faculty publications and doctoral student exchange programs starting next semester.",
    author: "Global Engagement Center",
    link: "#"
  }
];

// Sample events data
const eventsData = [
  {
    id: 1,
    title: "International Symposium on Sustainable Urban Technologies",
    dateDay: "15",
    dateMonth: "NOV",
    year: "2025",
    time: "09:00 AM - 04:30 PM",
    location: "Main Auditorium, Hall B",
    category: "Conference",
    description:
      "Keynote talks from global leaders in renewable energy, water treatment, and smart city infrastructure.",
    registrationLink: "#"
  },
  {
    id: 2,
    title: "Postgraduate Research Open House & Networking Session",
    dateDay: "03",
    dateMonth: "DEC",
    year: "2025",
    time: "02:00 PM - 05:00 PM",
    location: "Science Complex Atrium",
    category: "Academic",
    description:
      "Prospective Master's and PhD candidates are invited to meet principal investigators and explore available lab openings.",
    registrationLink: "#"
  },
  {
    id: 3,
    title: "Workshop: High-Performance Computing for Data Science",
    dateDay: "18",
    dateMonth: "DEC",
    year: "2025",
    time: "10:00 AM - 01:00 PM",
    location: "Lab 4, Innovation Building",
    category: "Workshop",
    description:
      "A hands-on technical workshop covering distributed GPU computing and large dataset acceleration strategies.",
    registrationLink: "#"
  }
];

export default function NewsAndEvents() {
  const [activeTab, setActiveTab] = useState("News");

  return (
    <div className="news-page">
      {/* Header */}
      <div className="news-header">
        <h1>News & Events</h1>
        <p>
          Stay updated with the latest campus announcements, research breakthroughs, and upcoming activities.
        </p>
      </div>

      {/* Main Section */}
      <section className="news-section">
        {/* Horizontal Tabs */}
        <div className="tabs-container" role="tablist">
          <button
            className={`tab-btn ${activeTab === "News" ? "active" : ""}`}
            onClick={() => setActiveTab("News")}
            role="tab"
            aria-selected={activeTab === "News"}
          >
            Latest News
          </button>
          <button
            className={`tab-btn ${activeTab === "Events" ? "active" : ""}`}
            onClick={() => setActiveTab("Events")}
            role="tab"
            aria-selected={activeTab === "Events"}
          >
            Upcoming Events
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "News" ? (
          /* News List */
          <div className="news-grid">
            {newsData.map((item) => (
              <article key={item.id} className="news-card">
                <div className="news-card-header">
                  <span className="category-badge">{item.category}</span>
                  <span className="news-date">{item.date}</span>
                </div>

                <h3>{item.title}</h3>
                <p className="news-summary">{item.summary}</p>

                <div className="news-card-footer">
                  <span className="news-author">By {item.author}</span>
                  <a href={item.link} className="read-more-btn">
                    Read Article &rarr;
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Events List */
          <div className="events-grid">
            {eventsData.map((event) => (
              <div key={event.id} className="event-card">
                {/* Date Callout Box */}
                <div className="event-date-box">
                  <span className="event-day">{event.dateDay}</span>
                  <span className="event-month">{event.dateMonth}</span>
                  <span className="event-year">{event.year}</span>
                </div>

                {/* Details */}
                <div className="event-content">
                  <div className="event-card-header">
                    <span className="category-badge event-badge">
                      {event.category}
                    </span>
                  </div>

                  <h3>{event.title}</h3>

                  <div className="event-meta">
                    <p>
                      <strong>Time:</strong> {event.time}
                    </p>
                    <p>
                      <strong>Location:</strong> {event.location}
                    </p>
                  </div>

                  <p className="event-description">{event.description}</p>

                  <div className="event-card-footer">
                    <a href={event.registrationLink} className="register-btn">
                      Register / View Details
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
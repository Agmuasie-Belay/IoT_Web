import React, { useState } from "react";
import defaultNewsImage from "../assets/img/campus/iot-campus.jpg";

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
    link: "#",
    image: defaultNewsImage
  },
  {
    id: 2,
    title: "Annual Student Innovation Showcase Winners Announced",
    date: "October 12, 2025",
    category: "Campus Life",
    summary:
      "Over 40 student-led research teams presented projects ranging from micro-grid energy systems to climate-resilient agriculture.",
    author: "Academic Affairs",
    link: "#",
    image: defaultNewsImage
  },
  {
    id: 3,
    title: "New International Research Partnership Established with ETH Zürich",
    date: "September 28, 2025",
    category: "Global Outreach",
    summary:
      "A new bilateral agreement will allow joint faculty publications and doctoral student exchange programs starting next semester.",
    author: "Global Engagement Center",
    link: "#",
    image: defaultNewsImage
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
    <div className="max-w-[1100px] mx-auto px-6 py-10 sm:px-8 lg:px-10">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          News & Events
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
          Stay updated with the latest campus announcements, research breakthroughs, and upcoming activities.
        </p>
      </div>

      {/* Main Section */}
      <section>
        {/* Horizontal Tabs */}
        <div className="flex justify-center gap-4 border-b-2 border-slate-200 pb-4 mb-10" role="tablist">
          <button
            className={`px-6 py-4 text-xl font-semibold ${
              activeTab === "News"
                ? "border-b-4 border-blue-600 text-blue-600"
                : "border-b-4 border-transparent text-slate-600 hover:text-slate-900"
            }`}
            onClick={() => setActiveTab("News")}
            role="tab"
            aria-selected={activeTab === "News"}
          >
            Latest News
          </button>
          <button
            className={`px-6 py-4 text-xl font-semibold ${
              activeTab === "Events"
                ? "border-b-4 border-blue-600 text-blue-600"
                : "border-b-4 border-transparent text-slate-600 hover:text-slate-900"
            }`}
            onClick={() => setActiveTab("Events")}
            role="tab"
            aria-selected={activeTab === "Events"}
          >
            Upcoming Events
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "News" ? (
          <div className="flex flex-col gap-6">
            {newsData.map((item) => (
              <article key={item.id} className="flex flex-col overflow-hidden border border-slate-200 bg-white shadow-sm rounded-none md:flex-row">
                <div className="w-full h-[300px] md:w-[320px] flex-shrink-0 md:mr-6 mb-4 md:mb-0 p-[10px]">
                  <img
                    src={item.image || defaultNewsImage}
                    alt={item.title}
                    className="h-64 w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-sky-700 ring-1 ring-sky-200">
                      {item.category}
                    </span>
                    <span className="text-sm text-slate-500">{item.date}</span>
                  </div>

                  <div className="space-y-4">
                    <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                      {item.title}
                    </h2>
                    <p className="text-sm leading-7 text-slate-600 sm:text-base">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-auto flex flex-col gap-4 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-sm italic text-slate-500">By {item.author}</span>
                    <a href={item.link} className="text-sm font-semibold text-blue-600 hover:text-blue-700">
                      Read Article &rarr;
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {eventsData.map((event) => (
              <div key={event.id} className="flex flex-col overflow-hidden border border-slate-200 bg-white shadow-sm rounded-none md:flex-row">
                <div className="flex min-w-[100px] flex-col items-center justify-center gap-1 bg-slate-950 px-5 py-6 text-center text-white md:w-[140px]">
                  <span className="text-3xl font-extrabold leading-none">{event.dateDay}</span>
                  <span className="text-sm font-semibold uppercase tracking-[0.16em] text-yellow-400">
                    {event.dateMonth}
                  </span>
                  <span className="text-xs text-slate-400">{event.year}</span>
                </div>

                <div className="flex-1 p-6 sm:p-8">
                  <div className="mb-4">
                    <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-sky-700 ring-1 ring-sky-200">
                      {event.category}
                    </span>
                  </div>

                  <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                    {event.title}
                  </h2>

                  <div className="mt-5 flex flex-col gap-3 rounded-3xl bg-slate-50 p-4 text-sm text-slate-600 sm:flex-row sm:flex-wrap">
                    <p className="font-medium text-slate-800">
                      <span className="font-semibold">Time:</span> {event.time}
                    </p>
                    <p className="font-medium text-slate-800">
                      <span className="font-semibold">Location:</span> {event.location}
                    </p>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
                    {event.description}
                  </p>

                  <div className="mt-6 flex justify-start">
                    <a
                      href={event.registrationLink}
                      className="inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                    >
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

import React from 'react';
import { Link } from 'react-router-dom';
import HeroBanner from '../components/ui/layout/HeroBanner.jsx';
import SectionTitle from '../components/ui/layout/SectionTitle.jsx';

export default function NewsEvents() {
  const sections = [
    {
      title: "Latest News",
      description: "Read about campus updates, research achievements, and story highlights.",
      link: "/news-events/latest-news",
      icon: "📰",
    },
    {
      title: "Announcements",
      description: "Official institutional notices, academic circulars, and departmental memos.",
      link: "/news-events/announcements",
      icon: "📢",
    },
    {
      title: "Conferences",
      description: "Explore upcoming and past academic symposiums, keynotes, and research summits.",
      link: "/news-events/conferences",
      icon: "🏛️",
    },
    {
      title: "Workshops",
      description: "Practical training sessions, technical seminars, and student bootcamps.",
      link: "/news-events/workshops",
      icon: "🛠️",
    },
    {
      title: "Events Calendar",
      description: "Track key academic deadlines, schedules, and upcoming campus events.",
      link: "/news-events/events-calendar",
      icon: "📅",
    },
    {
      title: "News Archive",
      description: "Browse historical press releases and archived news stories.",
      link: "/news-events/news-archive",
      icon: "🗄️",
    },
  ];

  return (
    <div className="space-y-12 bg-gray-50 min-h-screen pb-12">
      {/* 1. Full-width Hero Banner */}
      <HeroBanner 
        title="News & Events" 
        subtitle="Stay updated with the latest institutional announcements, academic workshops, conferences, and event schedules."
        // breadcrumb={["Home", "News & Events"]}
      />

      {/* 2. Main Grid Overview */}
      <div className="max-w-6xl mx-auto px-4 space-y-8">
        <SectionTitle 
          title="Explore Updates & Activities" 
          subtitle="Select a category to view specific announcements, news, or event schedules."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((sec) => (
            <Link
              key={sec.title}
              to={sec.link}
              className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-2">
                <div className="text-3xl">{sec.icon}</div>
                <h3 className="font-serif text-xl font-bold text-gray-900 group-hover:text-amber-800 transition-colors">
                  {sec.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {sec.description}
                </p>
              </div>
              <span className="text-amber-800 text-sm font-semibold flex items-center gap-1 group-hover:underline">
                Explore section →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
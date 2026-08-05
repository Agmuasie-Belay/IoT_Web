import React from 'react';
import { Outlet } from 'react-router-dom';
import HeroBanner from '../components/ui/layout/HeroBanner.jsx';
import SectionTitle from '../components/ui/layout/SectionTitle.jsx';

export default function NewsEvents() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Full width Hero Banner */}
      <HeroBanner
        title="News & Events"
        subtitle="Stay updated with latest institutional announcements, academic workshops, conferences, and event schedules."
        breadcrumb={['Home', 'News & Events']}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Main Route Content */}
          <main className="flex-1 w-full bg-white border border-gray-200 rounded-lg p-6 sm:p-8 shadow-sm">
            <SectionTitle
              title="Updates & Announcements"
              subtitle="Explore recent news articles, upcoming department events, and past archives."
            />
            
            <div className="mt-6">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
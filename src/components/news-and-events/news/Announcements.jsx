
import React from 'react';
import HeroBanner from '../../ui/layout/HeroBanner.jsx';
import SectionTitle from '../../ui/layout/SectionTitle.jsx';
import { announcements } from '../../../data/announcements.js';
import AnnouncementCard from '../../ui/cards/AnnouncementCard.jsx';

export default function Announcements() {
  return (
    <div className="space-y-12 bg-gray-50 min-h-screen pb-12">
      {/* 1. Full-width Hero Banner */}
      <HeroBanner 
        //title="Announcements" 
        title="Latest Circulars & Notices"
        subtitle="Official notices, academic updates, and department circulars."
        // breadcrumb={["Home", "News & Events", "Announcements"]}
      />

      {/* 2. Main Page Content */}
      <div className="max-w-6xl mx-auto px-4 space-y-8">
        {/* <SectionTitle 
          title="Latest Circulars & Notices" 
          subtitle="Stay informed with real-time institutional updates."
        /> */}

        <div className="flex flex-col gap-4">
          {announcements.map((item) => (
            <AnnouncementCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
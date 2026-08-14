

import React from 'react';
import HeroBanner from '../../ui/layout/HeroBanner.jsx';
import SectionTitle from '../../ui/layout/SectionTitle.jsx';
import { getEventsByType } from '../../../data/events.js';
import EventCard from '../../ui/cards/EventCard.jsx';

export default function Conferences() {
  const conferences = getEventsByType('conference');

  return (
    <div className="space-y-12 bg-gray-50 min-h-screen pb-12">
      <HeroBanner 
        title="Academic Conferences" 
        subtitle="Gatherings, symposiums, and keynotes organized by the institute."
        // breadcrumb={["Home", "News & Events", "Conferences"]}
      />

      <div className="max-w-6xl mx-auto px-4 space-y-8">
        {/* <SectionTitle 
          title="Upcoming & Past Conferences" 
          subtitle="Join international scholars and industry leaders."
        /> */}

        <div className="flex flex-col gap-4">
          {conferences.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </div>
  );
}
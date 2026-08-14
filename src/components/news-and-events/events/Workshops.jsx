
import React from 'react';
import HeroBanner from '../../ui/layout/HeroBanner.jsx';
import SectionTitle from '../../ui/layout/SectionTitle.jsx';
import { getEventsByType } from '../../../data/events.js';
import EventCard from '../../ui/cards/EventCard.jsx';

export default function Workshops() {
  const workshops = getEventsByType('workshop');

  return (
    <div className="space-y-12 bg-gray-50 min-h-screen pb-12">
      <HeroBanner 
        title="Hands-On Workshops" 
        subtitle="Practical training sessions, coding bootcamps, and technical seminars."
        // breadcrumb={["Home", "News & Events", "Workshops"]}
      />

      <div className="max-w-6xl mx-auto px-4 space-y-8">
        {/* <SectionTitle 
          title="Skills & Technical Development" 
          subtitle="Explore hands-on learning opportunities."
        /> */}

        <div className="flex flex-col gap-4">
          {workshops.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </div>
  );
}

import { Link, useParams } from 'react-router-dom';
import HeroBanner from '../../ui/layout/HeroBanner.jsx';
import { getEventById } from '../../../data/events.js';

function formatRange(dateString, endDateString) {
  const start = new Date(dateString);
  const end = new Date(endDateString);
  const opts = { year: 'numeric', month: 'long', day: 'numeric' };
  if (start.toDateString() === end.toDateString()) {
    return start.toLocaleDateString('en-US', opts);
  }
  return `${start.toLocaleDateString('en-US', opts)} – ${end.toLocaleDateString('en-US', opts)}`;
}

export default function EventDetails() {
  const { id } = useParams();
  const event = getEventById(id);

  return (
    <div className="space-y-12 bg-gray-50 min-h-screen pb-12">
      <HeroBanner 
        title={event ? event.title : "Event Details"} 
        subtitle={event ? `Category: ${event.type}` : "Event Information"}
        // breadcrumb={["Home", "News & Events", "Events", event ? event.title : "Details"]}
      />

      <div className="max-w-4xl mx-auto px-4">
        {!event ? (
          <div className="bg-white p-6 rounded-lg border border-gray-200 flex flex-col gap-4">
            <p className="text-gray-600">We couldn't find that event.</p>
            <Link to="/news-events/events-calendar" className="text-amber-800 font-semibold text-sm hover:underline">
              ← Back to Events Calendar
            </Link>
          </div>
        ) : (
          <article className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm flex flex-col gap-4">
            <Link to="/news-events/events-calendar" className="text-amber-800 text-sm font-semibold self-start hover:underline">
              ← Back to Events Calendar
            </Link>
            <span className="self-start px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold uppercase tracking-wider">
              {event.type}
            </span>
            <h2 className="font-serif text-3xl font-bold text-gray-900">{event.title}</h2>
            <div className="flex gap-2 text-xs font-semibold text-gray-500 border-b border-gray-100 pb-4">
              <span>{formatRange(event.date, event.endDate)}</span>
              <span>•</span>
              <span>{event.location}</span>
            </div>
            <p className="text-gray-700 text-base leading-relaxed mt-2">{event.description}</p>
          </article>
        )}
      </div>
    </div>
  );
}
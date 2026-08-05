import { Link } from 'react-router-dom'
import { events } from '../../../data/events.js'

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

export default function UpcomingEvents() {
  const sorted = [...events].sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 5)

  return (
    <div className="border border-gray-200 rounded-lg p-5 bg-white shadow-sm">
      <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Upcoming</h3>
      <ul className="flex flex-col gap-3">
        {sorted.map((event) => (
          <li key={event.id} className="flex gap-3 items-baseline">
            <span className="text-xs font-bold text-amber-800 w-12 shrink-0">{formatDate(event.date)}</span>
            <Link to={`/news-events/events/${event.id}`} className="text-sm text-gray-700 hover:text-amber-800 hover:underline">
              {event.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
import { Link, useParams } from 'react-router-dom'
import { getEventById } from '../../../data/events.js'

function formatRange(dateString, endDateString) {
  const start = new Date(dateString)
  const end = new Date(endDateString)
  const opts = { year: 'numeric', month: 'long', day: 'numeric' }
  if (start.toDateString() === end.toDateString()) {
    return start.toLocaleDateString('en-US', opts)
  }
  return `${start.toLocaleDateString('en-US', opts)} – ${end.toLocaleDateString('en-US', opts)}`
}

export default function EventDetails() {
  const { id } = useParams()
  const event = getEventById(id)

  if (!event) {
    return (
      <div className="flex flex-col gap-4">
        <p className="text-gray-600">We couldn't find that event.</p>
        <Link to="/news-events/events-calendar" className="text-amber-800 font-semibold text-sm hover:underline">
          ← Back to Events Calendar
        </Link>
      </div>
    )
  }

  return (
    <article className="max-w-2xl flex flex-col gap-3">
      <Link to="/news-events/events-calendar" className="text-amber-800 text-sm font-semibold self-start hover:underline">
        ← Back to Events Calendar
      </Link>
      <span className="self-start px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold uppercase tracking-wider">
        {event.type}
      </span>
      <h2 className="font-serif text-2xl font-bold text-gray-900">{event.title}</h2>
      <div className="flex gap-2 text-xs font-semibold text-gray-500">
        <span>{formatRange(event.date, event.endDate)}</span>
        <span>•</span>
        <span>{event.location}</span>
      </div>
      <p className="text-gray-700 text-base leading-relaxed mt-2">{event.description}</p>
    </article>
  )
}
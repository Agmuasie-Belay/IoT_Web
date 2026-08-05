import { Link } from 'react-router-dom'

function formatDate(dateString) {
  const date = new Date(dateString)
  return {
    day: date.toLocaleDateString('en-US', { day: '2-digit' }),
    month: date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
  }
}

export default function EventCard({ event }) {
  const { day, month } = formatDate(event.date)
  return (
    <article className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow flex gap-4 items-start">
      <div className="w-16 h-16 rounded-md bg-amber-50 text-amber-900 flex flex-col items-center justify-center shrink-0 border border-amber-200">
        <span className="text-xl font-bold font-serif leading-none">{day}</span>
        <span className="text-[10px] font-bold tracking-wider uppercase mt-1">{month}</span>
      </div>
      <div className="flex flex-col gap-1.5 flex-1">
        <span className="self-start px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-[10px] font-bold tracking-wider uppercase">
          {event.type}
        </span>
        <h3 className="font-serif text-base font-bold text-gray-900 leading-snug hover:text-amber-800">
          <Link to={`/news-events/events/${event.id}`}>{event.title}</Link>
        </h3>
        <p className="text-xs text-amber-800 font-semibold">{event.location}</p>
        <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">{event.description}</p>
      </div>
    </article>
  )
}
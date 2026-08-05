import { getEventsByType } from '../../../data/events.js'
import EventCard from '../../ui/cards/EventCard.jsx'

export default function Workshops() {
  const workshops = getEventsByType('workshop')
  return (
    <div className="flex flex-col gap-4">
      {workshops.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  )
}
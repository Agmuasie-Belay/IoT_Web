import { getEventsByType } from '../../../data/events.js'
import EventCard from '../../ui/cards/EventCard.jsx'

export default function Conferences() {
  const conferences = getEventsByType('conference')
  return (
    <div className="flex flex-col gap-4">
      {conferences.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  )
}
import { announcements } from '../../../data/announcements.js'
import AnnouncementCard from '../../ui/cards/AnnouncementCard.jsx'

export default function Announcements() {
  return (
    <div className="flex flex-col gap-4">
      {announcements.map((item) => (
        <AnnouncementCard key={item.id} item={item} />
      ))}
    </div>
  )
}
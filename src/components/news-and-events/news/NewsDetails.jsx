import { Link, useParams } from 'react-router-dom'
import { getNewsById } from '../../../data/news.js'

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function NewsDetails() {
  const { id } = useParams()
  const item = getNewsById(id)

  if (!item) {
    return (
      <div className="flex flex-col gap-4">
        <p className="text-gray-600">We couldn't find that article.</p>
        <Link to="/news-events/latest-news" className="text-amber-800 font-semibold text-sm hover:underline">
          ← Back to Latest News
        </Link>
      </div>
    )
  }

  return (
    <article className="max-w-2xl flex flex-col gap-3">
      <Link to="/news-events/latest-news" className="text-amber-800 text-sm font-semibold self-start hover:underline">
        ← Back to Latest News
      </Link>
      <span className="self-start px-3 py-1 bg-amber-800 text-white rounded-full text-xs font-bold uppercase tracking-wider">
        {item.category}
      </span>
      <h2 className="font-serif text-2xl font-bold text-gray-900">{item.title}</h2>
      <div className="flex gap-2 text-xs font-semibold text-gray-500">
        <span>{formatDate(item.date)}</span>
        <span>•</span>
        <span>{item.author}</span>
      </div>
      <p className="text-gray-700 text-base leading-relaxed mt-2">{item.content}</p>
    </article>
  )
}
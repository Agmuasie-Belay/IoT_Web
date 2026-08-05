import { Link } from 'react-router-dom'

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export default function NewsCard({ item }) {
  return (
    <article className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
      <div>
        <div className="flex gap-2 items-center mb-3">
          <span className="px-2.5 py-1 bg-amber-800 text-white rounded-full text-[10px] font-bold tracking-wider uppercase">
            {item.category}
          </span>
          {item.tag && (
            <span className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-full text-[10px] font-bold tracking-wider uppercase">
              {item.tag}
            </span>
          )}
        </div>
        <h3 className="font-serif text-lg font-bold text-gray-900 leading-snug mb-2 hover:text-amber-800">
          <Link to={`/news-events/news/${item.id}`}>{item.title}</Link>
        </h3>
        <p className="text-gray-600 text-sm line-clamp-3 mb-4 leading-relaxed">
          {item.excerpt}
        </p>
      </div>
      <div className="flex items-center gap-2 text-xs text-gray-500 font-medium pt-2 border-t border-gray-100">
        <span>{formatDate(item.date)}</span>
        <span>•</span>
        <span>{item.author}</span>
      </div>
    </article>
  )
}
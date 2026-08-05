import { Link } from 'react-router-dom'

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function FeaturedNews({ item }) {
  if (!item) return null

  return (
    <article className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 bg-white border border-gray-200 rounded-lg overflow-hidden mb-7 shadow-sm">
      <div className="bg-gradient-to-br from-amber-800 to-amber-950 min-h-[160px]" />
      <div className="p-6 md:pl-0 flex flex-col justify-center gap-2.5">
        <span className="self-start px-2.5 py-1 bg-amber-800 text-white rounded-full text-[10px] font-bold tracking-wider uppercase">
          Featured Story
        </span>
        <h3 className="font-serif text-xl md:text-2xl font-bold leading-tight text-gray-900 hover:text-amber-800">
          <Link to={`/news-events/news/${item.id}`}>{item.title}</Link>
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed max-w-xl">{item.excerpt}</p>
        <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
          <span>{formatDate(item.date)}</span>
          <span>•</span>
          <span>{item.category}</span>
        </div>
      </div>
    </article>
  )
}
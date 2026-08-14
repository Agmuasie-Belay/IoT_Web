
import { useMemo, useState } from 'react'
import { news, NEWS_CATEGORIES } from '../../../data/news.js'
import NewsCard from "../../ui/cards/NewsCard.jsx"
import FeaturedNews from './FeaturedNews.jsx'
import HeroBanner from '../../ui/layout/HeroBanner.jsx'
import SectionTitle from '../../ui/layout/SectionTitle.jsx'

export default function NewsList() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const featured = news.find((item) => item.tag === 'Featured')
  const filtered = useMemo(() => {
    return news
      .filter((item) => item.id !== featured?.id)
      .filter((item) => (category === 'All' ? true : item.category === category))
      .filter((item) =>
        query.trim() === ''
          ? true
          : item.title.toLowerCase().includes(query.trim().toLowerCase())
      )
  }, [query, category, featured])

  function handleReset() {
    setQuery('')
    setCategory('All')
  }

  return (
    <div className="space-y-12 bg-gray-50 min-h-screen pb-12">
      {/* 1. Full-width Hero Banner */}
      <HeroBanner 
        title="Campus Stories & Press Releases" 
        subtitle="Explore coverage on campus developments, research highlights, and institutional progress."
        // breadcrumb={["Home", "News & Events", "Latest News"]}
      />

      {/* 2. Centered Page Content */}
      <div className="max-w-6xl mx-auto px-4 space-y-8">
        {/* <SectionTitle 
          title="Campus Stories & Press Releases" 
          subtitle="Filter through recent stories or search by specific keywords."
        /> */}

        {/* Featured News Hero Block */}
        <FeaturedNews item={featured} />

        {/* Search & Filter Bar */}
        <div className="flex flex-wrap gap-3 mb-6">
          <input
            type="text"
            className="flex-1 min-w-[200px] px-4 py-2 border border-gray-200 rounded-full bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-800"
            placeholder="Search by title..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <select
            className="px-4 py-2 border border-gray-200 rounded-full bg-white text-sm min-w-[150px] focus:outline-none focus:ring-2 focus:ring-amber-800"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {NEWS_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <button
            type="button"
            className="px-5 py-2 border border-gray-200 rounded-full bg-gray-50 text-gray-700 font-semibold text-xs hover:bg-amber-50 hover:text-amber-800"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>

        {/* News Grid */}
        {filtered.length === 0 ? (
          <p className="text-center text-gray-500 text-sm py-8">
            No news items match your search. Try a different keyword or category.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
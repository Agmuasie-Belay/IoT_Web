
import { Link, useParams } from 'react-router-dom';
import HeroBanner from '../../ui/layout/HeroBanner.jsx';
import { getNewsById } from '../../../data/news.js';

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function NewsDetails() {
  const { id } = useParams();
  const item = getNewsById(id);

  return (
    <div className="space-y-12 bg-gray-50 min-h-screen pb-12">
      <HeroBanner 
        title={item ? item.title : "News Details"} 
        subtitle={item ? `Category: ${item.category}` : "Press Release"}
        // breadcrumb={["Home", "News & Events", "Latest News", item ? item.title : "Details"]}
      />

      <div className="max-w-4xl mx-auto px-4">
        {!item ? (
          <div className="bg-white p-6 rounded-lg border border-gray-200 flex flex-col gap-4">
            <p className="text-gray-600">We couldn't find that article.</p>
            <Link to="/news-events/latest-news" className="text-amber-800 font-semibold text-sm hover:underline">
              ← Back to Latest News
            </Link>
          </div>
        ) : (
          <article className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm flex flex-col gap-4">
            <Link to="/news-events/latest-news" className="text-amber-800 text-sm font-semibold self-start hover:underline">
              ← Back to Latest News
            </Link>
            <span className="self-start px-3 py-1 bg-amber-800 text-white rounded-full text-xs font-bold uppercase tracking-wider">
              {item.category}
            </span>
            <h2 className="font-serif text-3xl font-bold text-gray-900">{item.title}</h2>
            <div className="flex gap-2 text-xs font-semibold text-gray-500 border-b border-gray-100 pb-4">
              <span>{formatDate(item.date)}</span>
              <span>•</span>
              <span>{item.author}</span>
            </div>
            <p className="text-gray-700 text-base leading-relaxed mt-2">{item.content}</p>
          </article>
        )}
      </div>
    </div>
  );
}
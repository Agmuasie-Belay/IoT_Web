
import { useState } from 'react';
import { Link } from 'react-router-dom';
import HeroBanner from '../../ui/layout/HeroBanner.jsx';
import SectionTitle from '../../ui/layout/SectionTitle.jsx';
import { getArchiveGroups } from '../../../data/news.js';

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export default function NewsArchive() {
  const groups = getArchiveGroups();
  const monthKeys = Object.keys(groups);
  const [openMonth, setOpenMonth] = useState(monthKeys[0]);

  return (
    <div className="space-y-12 bg-gray-50 min-h-screen pb-12">
      <HeroBanner 
        title="Archived Stories" 
        subtitle="Browse through past stories, reports, and historic releases categorized by month."
        // breadcrumb={["Home", "News & Events", "News Archive"]}
      />

      <div className="max-w-6xl mx-auto px-4 space-y-8">
        {/* <SectionTitle 
          title="Archived Stories" 
          subtitle="Explore past articles categorized by month."
        /> */}

        <div className="flex flex-col gap-3">
          {monthKeys.map((month) => {
            const isOpen = openMonth === month;
            return (
              <div key={month} className="border border-gray-200 rounded-lg overflow-hidden bg-white">
                <button
                  type="button"
                  className="w-full flex items-center justify-between p-4 bg-gray-50 text-left font-semibold text-gray-900"
                  onClick={() => setOpenMonth(isOpen ? null : month)}
                  aria-expanded={isOpen}
                >
                  <span className="text-sm">{month}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-500 font-normal">{groups[month].length} articles</span>
                    <span className="text-amber-800 font-bold">{isOpen ? '−' : '+'}</span>
                  </div>
                </button>
                {isOpen && (
                  <ul className="px-5 py-2">
                    {groups[month].map((item) => (
                      <li key={item.id} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-b-0 gap-4">
                        <Link to={`/news-events/news/${item.id}`} className="text-sm text-amber-900 hover:underline">
                          {item.title}
                        </Link>
                        <span className="text-xs text-gray-400 shrink-0">{formatDate(item.date)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
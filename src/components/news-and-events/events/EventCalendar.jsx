
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import HeroBanner from '../../ui/layout/HeroBanner.jsx';
import SectionTitle from '../../ui/layout/SectionTitle.jsx';
import { events } from '../../../data/events.js';
import UpcomingEvents from './UpcomingEvents.jsx';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function buildMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const startWeekday = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(day);
  return cells;
}

export default function EventCalendar() {
  const earliest = useMemo(
    () => events.map((event) => new Date(event.date)).sort((a, b) => a - b)[0],
    []
  );
  const [year, setYear] = useState(earliest ? earliest.getFullYear() : new Date().getFullYear());
  const [month, setMonth] = useState(earliest ? earliest.getMonth() : new Date().getMonth());
  const cells = buildMonthGrid(year, month);
  const monthLabel = new Date(year, month, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const eventsByDay = useMemo(() => {
    const map = {};
    events.forEach((event) => {
      const date = new Date(event.date);
      if (date.getFullYear() === year && date.getMonth() === month) {
        map[date.getDate()] = map[date.getDate()] || [];
        map[date.getDate()].push(event);
      }
    });
    return map;
  }, [year, month]);

  function goPrev() {
    if (month === 0) { setMonth(11); setYear((y) => y - 1); } else setMonth((m) => m - 1);
  }
  function goNext() {
    if (month === 11) { setMonth(0); setYear((y) => y + 1); } else setMonth((m) => m + 1);
  }

  return (
    <div className="space-y-12 bg-gray-50 min-h-screen pb-12">
      <HeroBanner 
        title="Events Calendar" 
        subtitle="View scheduled academic deadlines, departmental activities, and upcoming events."
        // breadcrumb={["Home", "News & Events", "Events Calendar"]}
      />

      <div className="max-w-6xl mx-auto px-4 space-y-8">
        {/* <SectionTitle 
          title="Schedule of Events" 
          subtitle="Track key dates across the academic year."
        /> */}

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-6 items-start">
          <div className="border border-gray-200 rounded-lg bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <button type="button" onClick={goPrev} className="w-8 h-8 rounded-full border border-gray-200 bg-gray-50 flex items-center justify-center text-amber-900 hover:bg-amber-50">‹</button>
              <h3 className="font-serif text-lg font-bold text-gray-900">{monthLabel}</h3>
              <button type="button" onClick={goNext} className="w-8 h-8 rounded-full border border-gray-200 bg-gray-50 flex items-center justify-center text-amber-900 hover:bg-amber-50">›</button>
            </div>
            <div className="grid grid-cols-7 mb-2 text-center font-bold text-[11px] text-gray-400 uppercase tracking-wider">
              {WEEKDAYS.map((day) => <span key={day}>{day}</span>)}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {cells.map((day, index) => {
                const dayEvents = day ? eventsByDay[day] : null;
                return (
                  <div key={index} className={`min-h-[70px] p-1.5 rounded border flex flex-col gap-1 ${dayEvents ? 'bg-amber-50 border-amber-300' : 'border-transparent'}`}>
                    {day && (
                      <>
                        <span className="text-xs font-semibold text-gray-700">{day}</span>
                        {dayEvents?.map((event) => (
                          <Link
                            key={event.id}
                            to={`/news-events/events/${event.id}`}
                            className="text-[10px] bg-amber-800 text-white rounded px-1.5 py-0.5 truncate hover:bg-amber-900"
                            title={event.title}
                          >
                            {event.title}
                          </Link>
                        ))}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <UpcomingEvents />
        </div>
      </div>
    </div>
  );
}
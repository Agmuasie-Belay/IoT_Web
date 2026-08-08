import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon,
  Clock,
  BookOpen,
  CalendarDays,
  Tag
} from 'lucide-react';



const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const ACADEMIC_EVENTS = [
  // ---------------- SEMESTER I (2019 E.C. / 2026 G.C.) ----------------
  {
    startDate: '2026-10-05',
    endDate: '2026-10-06',
    ethiopianDate: 'Meskerem 25-26, 2019 E.C.',
    title: 'Registration / ID Renewal (Sem I)',
    category: 'Registration',
    details: 'Registration and ID renewal period for 2019 E.C. First Semester.'
  },
  {
    startDate: '2026-10-07',
    endDate: '2026-10-08',
    ethiopianDate: 'Meskerem 27-28, 2019 E.C.',
    title: 'Late Registration with Penalty',
    category: 'Registration',
    details: 'Late registration window with penalty fee for First Semester.'
  },
  {
    startDate: '2026-10-12',
    endDate: '2026-10-12',
    ethiopianDate: 'Tikimt 02, 2019 E.C.',
    title: 'First Semester Classes Begin',
    category: 'Academic',
    details: 'Classes officially begin for the 2019 E.C. First Semester.'
  },
  {
    startDate: '2026-10-19',
    endDate: '2026-10-20',
    ethiopianDate: 'Tikimt 09-10, 2019 E.C.',
    title: 'Add / Drop Window',
    category: 'Registration',
    details: 'Course Add/Drop timeframe for 2019 E.C. First Semester.'
  },
  {
    startDate: '2026-11-20',
    endDate: '2026-11-20',
    ethiopianDate: 'Hidar 11, 2019 E.C.',
    title: '1st Senate Meeting',
    category: 'Administrative',
    details: 'First regular Senate Meeting for the 2019 E.C. Academic Year.'
  },
  {
    startDate: '2027-01-22',
    endDate: '2027-01-22',
    ethiopianDate: 'Tir 14, 2019 E.C.',
    title: 'Continuous Assessment Deadline',
    category: 'Assessment',
    details: 'Last day for submitting First Semester continuous assessment scores.'
  },
  {
    startDate: '2027-01-26',
    endDate: '2027-01-26',
    ethiopianDate: 'Tir 18, 2019 E.C.',
    title: 'First Semester Classes End',
    category: 'Academic',
    details: 'Official conclusion of regular lectures for First Semester.'
  },
  {
    startDate: '2027-01-28',
    endDate: '2027-02-10',
    ethiopianDate: 'Tir 20 - Yekatit 03, 2019 E.C.',
    title: 'First Semester Final Exams',
    category: 'Exams',
    details: 'Final Examination period for 2019 E.C. First Semester.'
  },
  {
    startDate: '2027-02-15',
    endDate: '2027-02-15',
    ethiopianDate: 'Yekatit 08, 2019 E.C.',
    title: 'Grade Submission Deadline',
    category: 'Administrative',
    details: 'Last day of submitting final exam results to the Registrar/SIS.'
  },

  // ---------------- SEMESTER II (2019 E.C. / 2027 G.C.) ----------------
  {
    startDate: '2027-03-01',
    endDate: '2027-03-02',
    ethiopianDate: 'Yekatit 22-23, 2019 E.C.',
    title: 'Registration / ID Renewal (Sem II)',
    category: 'Registration',
    details: 'Registration period for 2019 E.C. Second Semester.'
  },
  {
    startDate: '2027-03-08',
    endDate: '2027-03-08',
    ethiopianDate: 'Megabit 01, 2019 E.C.',
    title: 'Second Semester Classes Begin',
    category: 'Academic',
    details: 'Classes officially begin for 2019 E.C. Second Semester.'
  },
  {
    startDate: '2027-03-15',
    endDate: '2027-03-16',
    ethiopianDate: 'Megabit 08-09, 2019 E.C.',
    title: 'Add / Drop Window (Sem II)',
    category: 'Registration',
    details: 'Course Add/Drop timeframe for Second Semester.'
  },
  {
    startDate: '2027-06-18',
    endDate: '2027-06-18',
    ethiopianDate: 'Sene 11, 2019 E.C.',
    title: 'Second Semester Classes End',
    category: 'Academic',
    details: 'End of regular lectures for 2019 E.C. Second Semester.'
  },
  {
    startDate: '2027-06-21',
    endDate: '2027-07-03',
    ethiopianDate: 'Sene 14-26, 2019 E.C.',
    title: 'Second Semester Final Exams',
    category: 'Exams',
    details: 'Final Examination period for 2019 E.C. Second Semester.'
  },
  {
    startDate: '2027-07-08',
    endDate: '2027-07-08',
    ethiopianDate: 'Hamle 01, 2019 E.C.',
    title: 'Grade Submission & Semester End',
    category: 'Administrative',
    details: 'Final grade submission deadline and official end of 2019 E.C. Academic Year.'
  }
];

export default function Calendar({ onDateSelect, initialDate = new Date() }) {
  const [currentDate, setCurrentDate] = useState(initialDate);
  const [selectedDate, setSelectedDate] = useState(initialDate);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePrevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  
  const handleToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDate(today);
    if (onDateSelect) onDateSelect(today);
  };

  const isSameDay = (d1, d2) => {
    return (
      d1 && d2 &&
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate()
    );
  };

  const formatDateString = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  // Get days array for ISO grid starting Monday
  const getDaysInMonth = () => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    let startDayIndex = firstDay.getDay() - 1;
    if (startDayIndex === -1) startDayIndex = 6;

    const totalDays = lastDay.getDate();
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    const days = [];

    for (let i = startDayIndex - 1; i >= 0; i--) {
      days.push({
        date: new Date(year, month - 1, prevMonthLastDay - i),
        isCurrentMonth: false,
      });
    }

    for (let day = 1; day <= totalDays; day++) {
      days.push({
        date: new Date(year, month, day),
        isCurrentMonth: true,
      });
    }

    const remainingSlots = 42 - days.length;
    for (let day = 1; day <= remainingSlots; day++) {
      days.push({
        date: new Date(year, month + 1, day),
        isCurrentMonth: false,
      });
    }

    return days;
  };

  // Filter events active for the selected date or current month
  const selectedDateStr = selectedDate ? formatDateString(selectedDate) : null;
  const activeEvents = ACADEMIC_EVENTS.filter((e) => {
    if (!selectedDateStr) return false;
    return selectedDateStr >= e.startDate && selectedDateStr <= e.endDate;
  });

  const daysGrid = getDaysInMonth();
  const today = new Date();

  const handleSelect = (date) => {
    setSelectedDate(date);
    if (onDateSelect) onDateSelect(date);
  };

  return (
  <div className="max-w-5x1 min-h-screen bg-[#F7F9FC] font-sans">
   <section className="bg-[#006DAE] py-8 text-white border-b-4 border-[#FDB813]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#FDB813]">
            Academic Calendar
          </h1>
          <p className="mt-4 text-lg md:text-xl text-blue-100 max-w-3xl leading-relaxed">
            The calendar is for regular programs for both undergraduate and postgraduate students.
          </p>
        </div>
    </section>
    <div className="w-full max-w-5xl bg-white border border-gray-200 py-4 overflow-hidden font-sans flex flex-col lg:flex-row">
      
      {/* Left Panel: Primary ISO Calendar Grid */}
      <div className="flex-1 border-b lg:border-b-0 px-4 py-4 lg:border-r border-gray-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-semibold text-gray-800">
              {MONTHS[month]} <span className="text-gray-500 font-normal">{year}</span>
            </h3>
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={handleToday}
              className="px-2.5 py-1 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors mr-2"
            >
              Today
            </button>
            <button
              onClick={handlePrevMonth}
              className="p-1.5 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNextMonth}
              className="p-1.5 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Next month"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 border-b border-gray-100 text-center bg-gray-50/50 py-2">
          {WEEKDAYS.map((day) => (
            <span key={day} className="text-xs font-semibold text-gray-500 tracking-wider">
              {day}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 p-3 gap-1">
          {daysGrid.map(({ date, isCurrentMonth }, idx) => {
            const isSelected = isSameDay(date, selectedDate);
            const isToday = isSameDay(date, today);
            const dateStr = formatDateString(date);
            const hasEvent = ACADEMIC_EVENTS.some(
              (e) => dateStr >= e.startDate && dateStr <= e.endDate
            );

            return (
              <button
                key={idx}
                onClick={() => handleSelect(date)}
                className={`
                  h-10 w-full flex items-center justify-center rounded-lg text-sm transition-all relative
                  ${!isCurrentMonth ? 'text-gray-300' : 'text-gray-700 font-medium hover:bg-indigo-50 hover:text-indigo-600'}
                  ${isSelected ? '!bg-indigo-600 !text-white font-semibold shadow-sm' : ''}
                  ${isToday && !isSelected ? 'border border-indigo-600 text-indigo-600' : ''}
                `}
              >
                {date.getDate()}
                {hasEvent && (
                  <span
                    className={`absolute bottom-1 w-1.5 h-1.5 rounded-full ${
                      isSelected ? 'bg-white' : 'bg-indigo-600'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Panel: Academic Schedule & Ethiopian Calendar Information */}
      <div className="w-full lg:w-120 bg-gray-50/70 p-6 flex flex-col justify-between">
        <div>
          <div className="mb-4 pb-3 border-b border-gray-200">
            <h3 className="text-xs font-bold text-gray-600 uppercase tracking-tight">
              Selected Date Info
            </h3>
            {selectedDate && (
              <div className="mt-2">
                <div className="text-xl font-bold text-gray-800">
                  {selectedDate.toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <h4 className="text-lg font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <CalendarDays className="w-3.5 h-3.5 text-indigo-500" />
              Academic Schedule
            </h4>

            {activeEvents.length > 0 ? (
              activeEvents.map((event, idx) => (
                <div
                  key={idx}
                  className="bg-white p-3.5 rounded-lg border border-gray-200 shadow-sm space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[14px] font-semibold bg-indigo-50 text-indigo-700">
                      <Tag className="w-2.5 h-2.5" />
                      {event.category}
                    </span>
                  </div>
                  <h5 className="font-semibold text-gray-800 text-normal leading-snug">
                    {event.title}
                  </h5>
                  <div className="text-xs text-indigo-600 font-medium">
                    {event.ethiopianDate}
                  </div>
                  <p className="text-medium text-gray-500 leading-relaxed">
                    {event.details}
                  </p>
                </div>
              ))
            ) : (
              <div className="bg-white/60 p-4 rounded-lg border border-dashed border-gray-200 text-center">
                <Clock className="w-5 h-5 text-gray-300 mx-auto mb-1" />
                <p className="text-xs text-gray-400">No scheduled events for this date.</p>
              </div>
            )}
          </div>
        </div>        
      </div>
    </div>
  </div>
  );
}
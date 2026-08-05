function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

const PRIORITY_STYLES = {
  High: 'bg-red-50 text-red-700 border-red-200',
  Medium: 'bg-amber-50 text-amber-700 border-amber-200',
  Low: 'bg-gray-100 text-gray-700 border-gray-200',
}

export default function AnnouncementCard({ item }) {
  return (
    <article className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm flex gap-4">
      <div className="w-1 bg-amber-800 rounded-full shrink-0" />
      <div className="flex-1 flex flex-col gap-2">
        <div className="flex justify-between items-start gap-3">
          <h3 className="text-base font-semibold text-gray-900 leading-snug">{item.title}</h3>
          <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full uppercase tracking-wider border ${PRIORITY_STYLES[item.priority]}`}>
            {item.priority}
          </span>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
        <span className="text-xs text-gray-400 font-medium">{formatDate(item.date)}</span>
      </div>
    </article>
  )
}
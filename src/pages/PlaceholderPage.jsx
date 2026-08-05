export default function PlaceholderPage({ title }) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 min-h-[50vh]">
      <h2 className="font-serif text-2xl font-bold text-gray-900 mb-2">{title}</h2>
      <p className="text-gray-500">
        This section is outside the current scope of development. Only the News &amp; Events
        pages have been fully implemented in this build.
      </p>
    </div>
  )
}
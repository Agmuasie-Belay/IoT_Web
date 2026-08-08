export default function DepartmentStats({
  stats,
}) {
  const items = [
    {
      label: "Students",
      value: stats.students,
    },
    {
      label: "Faculty",
      value: stats.faculty,
    },
    {
      label: "Programs",
      value: stats.programs,
    },
    {
      label: "Research Projects",
      value: stats.researchProjects,
    },
  ];

  return (
    <section className="border-b bg-white">

      <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">

        {items.map((item) => (
          <div
            key={item.label}
            className="border-r px-6 py-8 text-center last:border-r-0"
          >

            <div className="text-3xl font-bold text-cyan-700">
              {item.value}
            </div>

            <div className="mt-2 text-sm text-slate-500">
              {item.label}
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}
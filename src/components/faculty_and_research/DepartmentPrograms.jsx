export default function DepartmentPrograms({
  department,
}) {
  return (
    <section
      id="programs"
      className="bg-slate-50 py-20"
    >

      <div className="mx-auto max-w-7xl px-4">

        <p className="text-sm font-bold uppercase tracking-wider text-cyan-700">
          Academics
        </p>

        <h2 className="mt-2 text-3xl font-bold text-slate-900">
          Academic Programs
        </h2>

        <p className="mt-4 max-w-2xl text-slate-600">
          Academic programs offered by the{" "}
          {department.name}.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">

          {department.programs.map((program) => (
            <article
              key={program}
              className="rounded-lg bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >

              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-100 text-xl">
                🎓
              </div>

              <h3 className="mt-5 text-xl font-semibold text-slate-900">
                {program}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Information about curriculum, admission,
                courses and academic requirements.
              </p>

            </article>
          ))}

        </div>

      </div>

    </section>
  );
}
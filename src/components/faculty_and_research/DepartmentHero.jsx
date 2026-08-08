import fasil from "../../assets/fasil.png";
export default function DepartmentHero({
  department,
}) {
  return (
    <section className="relative min-h-[520px] overflow-hidden">

      <img
        src={fasil}
        alt={department.name}
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-slate-950/60" />

      <div className="relative z-10 mx-auto flex min-h-[520px] max-w-7xl items-center px-4">

        <div className="max-w-3xl text-white">

          <span className="inline-block rounded-full bg-cyan-600 px-4 py-2 text-sm font-semibold">
            University of Gondar Institute of Technology
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">
            {department.name}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            {department.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <a
              href="#programs"
              className="rounded-md bg-cyan-600 px-6 py-3 font-semibold transition hover:bg-cyan-700"
            >
              Explore Programs
            </a>

            <a
              href="#about"
              className="rounded-md border border-white px-6 py-3 font-semibold transition hover:bg-white hover:text-slate-900"
            >
              About Department
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}
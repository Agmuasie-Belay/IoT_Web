import { Link, useParams } from "react-router-dom";
import { getDepartmentBySlug } from "../../data/departmentsData";

export default function DepartmentFooter() {
  const { slug } = useParams();

  const department = getDepartmentBySlug(slug);

  // Prevent errors if the slug doesn't match a department
  if (!department) {
    return null;
  }

  return (
    <footer className="bg-[#0D1B2A] text-white">

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 py-14">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Department Identity */}
          <div className="lg:col-span-2">

            <h2 className="text-2xl font-bold">
              {department.name}
            </h2>

            <p className="mt-2 text-sm font-medium text-cyan-300">
              {department.facultyName}
            </p>

            {department.school && (
              <p className="mt-1 text-sm text-slate-400">
                {department.school}
              </p>
            )}

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">
              {department.description}
            </p>

          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3 text-sm">

              <li>
                <Link
                  to={`/departments/${department.slug}`}
                  className="text-slate-300 transition hover:text-cyan-300"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to={`/departments/${department.slug}/about`}
                  className="text-slate-300 transition hover:text-cyan-300"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to={`/departments/${department.slug}/programs`}
                  className="text-slate-300 transition hover:text-cyan-300"
                >
                  Academic Programs
                </Link>
              </li>

              <li>
                <Link
                  to={`/departments/${department.slug}/research`}
                  className="text-slate-300 transition hover:text-cyan-300"
                >
                  Research
                </Link>
              </li>

              <li>
                <Link
                  to={`/departments/${department.slug}/faculty`}
                  className="text-slate-300 transition hover:text-cyan-300"
                >
                  Faculty & Staff
                </Link>
              </li>

            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-lg font-semibold">
              Programs
            </h3>

            <ul className="mt-5 space-y-3 text-sm">

              {department.programs.map((program, index) => (
                <li
                  key={index}
                  className="text-slate-300"
                >
                  {program}
                </li>
              ))}

            </ul>
          </div>

        </div>
      </div>

      

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">

          <p>
            © {new Date().getFullYear()} {department.name}
          </p>

          <p>
            {department.facultyName}
          </p>

        </div>
      </div>

    </footer>
  );
}


/* ==========================================
   FOOTER STAT
========================================== */

function FooterStat({ value, label }) {
  return (
    <div className="px-4 py-6 text-center">
      <div className="text-2xl font-bold text-cyan-300">
        {value}
      </div>

      <div className="mt-1 text-xs uppercase tracking-wider text-slate-400">
        {label}
      </div>
    </div>
  );
}
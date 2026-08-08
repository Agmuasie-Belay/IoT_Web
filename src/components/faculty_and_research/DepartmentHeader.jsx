import { Link, useParams } from "react-router-dom";
import { getDepartmentBySlug } from "../../data/departmentsData";
import logo from "../../assets/logo.png";

export default function DepartmentHeader() {
  const { departmentSlug } = useParams();

  const department =
    getDepartmentBySlug(departmentSlug);

  if (!department) {
    return null;
  }

  return (
    <header className="w-full bg-white">

      {/* Top bar */}
      <div className="bg-slate-800 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs">

          <Link
            to="/"
            className="hover:text-cyan-300"
          >
            ← University of Gondar Institute of Technology
          </Link>

          <div className="flex gap-4">
            <span>🌐 EN</span>
            <span>Login</span>
          </div>

        </div>
      </div>

      {/* Department identity */}
      <div className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4">

          {/* LOGO */}
          <img
            src={logo}
            alt="University of Gondar"
            className="h-20 w-20 rounded-full bg-white p-2 object-contain"
        />

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-cyan-700">
              University of Gondar Institute of Technology
            </p>

            <h1 className="text-xl font-bold text-slate-800 md:text-2xl">
              {department.name}
            </h1>

            <p className="text-sm text-slate-500">
              {department.school}
            </p>
          </div>

        </div>
      </div>

      {/* Department navigation */}
      <nav className="bg-slate-900 text-white">

        <div className="mx-auto flex max-w-7xl items-center gap-8 overflow-x-auto px-4">

          <Link
            to={`/departments/${department.slug}`}
            className="whitespace-nowrap py-4 text-sm hover:text-cyan-300"
          >
            Home
          </Link>

          <Link
            to={`/departments/${department.slug}/about`}
            className="whitespace-nowrap py-4 text-sm hover:text-cyan-300"
          >
            About Us
          </Link>

        <Link
            to={`/departments/${department.slug}/administration`}
            className="whitespace-nowrap py-4 text-sm hover:text-cyan-300"
          >
            Administration
          </Link>

        <Link
            to={`/departments/${department.slug}/research`}
            className="whitespace-nowrap py-4 text-sm hover:text-cyan-300"
          >
            Research
          </Link>

          <Link
            to={`/departments/${department.slug}/staffs`}
            className="whitespace-nowrap py-4 text-sm hover:text-cyan-300"
          >
            Staffs
          </Link>

          <Link
            to={`/departments/${department.slug}/academics`}
            className="whitespace-nowrap py-4 text-sm hover:text-cyan-300"
          >
            Academics
          </Link>

          <Link
            to={`/departments/${department.slug}/facilities`}
            className="whitespace-nowrap py-4 text-sm hover:text-cyan-300"
          >
            Fasilities & Services
          </Link>

          <Link
            to={`/departments/${department.slug}/contact`}
            className="whitespace-nowrap py-4 text-sm hover:text-cyan-300"
          >
            Contact Us
          </Link>

        </div>

      </nav>

    </header>
  );
}
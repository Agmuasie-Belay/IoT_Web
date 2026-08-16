import React from "react";
import { useParams } from "react-router-dom";
import { getDepartmentBySlug } from "../../data/departmentsData";
import { getAdministrationBySlug } from "../../data/administrationData";

export default function DepartmentAdministration() {
  const { slug } = useParams();

  const department = getDepartmentBySlug(slug);
  const adminInfo = getAdministrationBySlug(slug);

  if (!department) {
    return (
      <div className="flex min-h-64 items-center justify-center text-slate-600">
        Department not found.
      </div>
    );
  }

  if (!adminInfo) {
    return (
      <div className="flex min-h-64 items-center justify-center text-slate-600">
        Administration information not found.
      </div>
    );
  }

  const {
    departmentHead,
    streamChairs = [],
    supportStaff = [],
  } = adminInfo;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Department Top Header Navigation */}
     

      {/* Main Banner */}
      <section className="bg-slate-800 py-12 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
            {department.name}
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">
            Department Leadership & Administration
          </h1>
          <p className="mt-3 max-w-3xl text-slate-300">
            Meet the academic leadership, stream coordinators, and support team managing the strategic, academic, and operational goals of the department.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* 1. DEPARTMENT HEAD SECTION */}
        <section className="mb-16">
          <div className="mb-6 border-b border-slate-200 pb-3">
            <h2 className="text-2xl font-bold text-slate-900">
              Department Head
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
            <div className="grid gap-8 p-6 md:grid-cols-3 lg:p-8">
              {/* Profile Image & Contact */}
              <div className="flex flex-col items-center text-center md:items-start md:text-left">
                <img
                  src={departmentHead.image}
                  alt={departmentHead.name}
                  className="h-44 w-44 rounded-2xl object-cover ring-4 ring-cyan-100"
                />
                <h3 className="mt-4 text-xl font-bold text-slate-900">
                  {departmentHead.name}
                </h3>
                <p className="text-sm font-medium text-cyan-700">
                  {departmentHead.title}
                </p>
                <span className="mt-1 text-xs text-slate-500">
                  {departmentHead.qualification}
                </span>

                <div className="mt-6 w-full space-y-2 text-xs text-slate-600 border-t pt-4">
                  <p className="flex items-center gap-2">
                    <span>📍</span> <strong>Office:</strong> {departmentHead.office}
                  </p>
                  <p className="flex items-center gap-2">
                    <span>✉️</span> <strong>Email:</strong> {departmentHead.email}
                  </p>
                  <p className="flex items-center gap-2">
                    <span>📞</span> <strong>Phone:</strong> {departmentHead.phone}
                  </p>
                  <p className="flex items-center gap-2">
                    <span>🕒</span> <strong>Office Hours:</strong> {departmentHead.officeHours}
                  </p>
                </div>
              </div>

              {/* Bio & Key Roles */}
              <div className="md:col-span-2">
                <h4 className="text-lg font-bold text-slate-800">Biography & Vision</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {departmentHead.bio}
                </p>

                <h4 className="mt-6 text-lg font-bold text-slate-800">
                  Key Administrative Responsibilities
                </h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {departmentHead.responsibilities.map((resp, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-700 border border-slate-100"
                    >
                      <span className="text-cyan-600 font-bold">•</span>
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 2. STREAM CHAIRS SECTION */}
        <section className="mb-16">
          <div className="mb-6 border-b border-slate-200 pb-3">
            <h2 className="text-2xl font-bold text-slate-900">
              Academic Stream Chairs
            </h2>
            <p className="text-sm text-slate-500">
              Coordinators managing specific specialization tracks within the department.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {streamChairs.map((chair) => (
              <div
                key={chair.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <img
                      src={chair.image}
                      alt={chair.chairName}
                      className="h-16 w-16 rounded-full object-cover ring-2 ring-slate-100"
                    />
                    <div>
                      <span className="inline-block rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-800">
                        {chair.stream}
                      </span>
                      <h3 className="mt-1 text-lg font-bold text-slate-900">
                        {chair.chairName}
                      </h3>
                      <p className="text-xs text-slate-500">{chair.position}</p>
                    </div>
                  </div>

                  <div className="mt-4 border-t pt-3">
                    <p className="text-xs font-semibold text-slate-800">Role & Responsibilities:</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {chair.role}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs text-slate-500">
                  <span>📍 {chair.office}</span>
                  <a
                    href={`mailto:${chair.email}`}
                    className="font-medium text-cyan-700 hover:underline"
                  >
                    ✉️ {chair.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. SUPPORT STAFF SECTION (RECOMMENDED) */}
        {supportStaff && supportStaff.length > 0 && (
          <section>
            <div className="mb-6 border-b border-slate-200 pb-3">
              <h2 className="text-2xl font-bold text-slate-900">
                Administrative & Technical Support Staff
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {supportStaff.map((staff, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <h3 className="font-bold text-slate-800">{staff.name}</h3>
                  <p className="text-xs font-medium text-cyan-700">{staff.role}</p>
                  <div className="mt-3 text-xs text-slate-500 space-y-1">
                    <p>📍 {staff.office}</p>
                    <p>✉️ {staff.email}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
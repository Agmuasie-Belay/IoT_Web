import { useParams } from "react-router-dom";

import {
  getDepartmentBySlug,
} from "../data/departmentsData";

import DepartmentHero
  from "../components/faculty_and_research/DepartmentHero";

import DepartmentStats
  from "../components/faculty_and_research/DepartmentStats";

import DepartmentPrograms
  from "../components/faculty_and_research/DepartmentPrograms";

export default function DepartmentHome() {

  const { departmentSlug } = useParams();

  const department =
    getDepartmentBySlug(departmentSlug);

  if (!department) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20">

        <h1 className="text-3xl font-bold text-slate-900">
          Department Not Found
        </h1>

        <p className="mt-3 text-slate-600">
          The department you are looking for does not exist.
        </p>

      </div>
    );
  }

  return (
    <>
      <DepartmentHero
        department={department}
      />

      <DepartmentStats
        stats={department.stats}
      />

      <DepartmentPrograms
        department={department}
      />

      <section
        id="about"
        className="py-20"
      >

        <div className="mx-auto max-w-7xl px-4">

          <p className="text-sm font-bold uppercase tracking-wider text-cyan-700">
            About
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            About the Department
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            {department.description}
          </p>

        </div>

      </section>
    </>
  );
}
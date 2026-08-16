import { Outlet } from "react-router-dom";

import DepartmentHeader
  from "../components/faculty_and_research/DepartmentHeader";

export default function DepartmentLayout() {
  return (
    <div className="min-h-screen bg-white">

      <DepartmentHeader />

      <main>
        <Outlet />
      </main>

    </div>
  );
}
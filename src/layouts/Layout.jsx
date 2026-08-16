import Header from "../components/common/header";
import Sidebar from "../components/common/sidebar";
import Footer from "../components/common/footer";
import { Outlet, useLocation } from "react-router-dom";

import DepartmentHeader from "../components/faculty_and_research/DepartmentHeader";
import DepartmentFooter from "../components/common/DepartmentFooter";

export default function Layout() {
  const location = useLocation();

  const isHomeRoute = location.pathname === "/";

  const isNewsRoute =
    location.pathname === "/news-and-events" ||
    location.pathname.startsWith("/news-and-events/");

  const isContactRoute = location.pathname.startsWith("/contact");

  // ==========================================
  // DEPARTMENT ROUTE
  // ==========================================

  const isDepartmentRoute = location.pathname.startsWith("/departments/");

  const isFullWidthPage = isHomeRoute || isNewsRoute || isContactRoute;

  // ==========================================
  // DEPARTMENT LAYOUT
  // ==========================================

  if (isDepartmentRoute) {
    return (
      <div className="flex min-h-screen flex-col bg-slate-50">
        {/* Department Header */}
        <DepartmentHeader />

        {/* Department Content */}
        <main className="flex-1">
          <Outlet />
        </main>

        {/* Department Footer */}
        <DepartmentFooter />
      </div>
    );
  }

  // ==========================================
  // UNIVERSITY LAYOUT
  // ==========================================

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {/* University Header */}
      <Header />

      {isFullWidthPage ? (
        // ======================================
        // FULL WIDTH PAGES
        // ======================================

        <main className="flex-1 w-full">
          <Outlet />
        </main>
      ) : (
        // ======================================
        // SIDEBAR PAGES
        // ======================================

        <main className="flex-1 w-full">
          <div className="mx-auto w-full max-w-[1600px]">
            <div className="flex items-start">
              {/* University Sidebar */}
              <Sidebar />

              {/* Page Content */}
              <section className="min-w-0 flex-1">
                <div className="min-h-[calc(100vh-10rem)] overflow-hidden border border-slate-200 bg-white shadow-sm">
                  <Outlet />
                </div>
              </section>
            </div>
          </div>
        </main>
      )}

      {/* University Footer */}
      <Footer />
    </div>
  );
}

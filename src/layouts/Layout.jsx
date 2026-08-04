import Header from "../components/common/header";
import Sidebar from "../components/common/sidebar";
import Footer from "../components/common/footer";

import { Outlet, useLocation } from "react-router-dom";

import Breadcrumb from "../components/common/Breadcrumb";

export default function Layout() {
  const location = useLocation();
  const isNewsRoute =
    location.pathname === "/news-and-events" ||
    location.pathname.startsWith("/news-and-events/");

  // Hide sidebar on the home page and all news pages
  const showSidebar = location.pathname !== "/" && !isNewsRoute;

  const isFullWidthPage = location.pathname === "/" || isNewsRoute;

  return (
    <>
      <Header />

      {isFullWidthPage ? (
        <main>
          <Outlet />
        </main>
      ) : (
        <div className="max-w-7xl mx-auto ">
          <div className="flex flex-col lg:flex-row items-start">
            <aside className="w-full lg:w-72 lg:sticky shrink-0">
              <Sidebar />
            </aside>

            <main className="flex-1 min-w-0">
              <div className="bg-white min-h-screen px-6 py-8 lg:px-8">
                {/* <Breadcrumb /> */}
                <Outlet />
              </div>
            </main>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

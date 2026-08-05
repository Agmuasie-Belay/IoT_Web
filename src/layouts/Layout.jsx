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

  const isContactRoute = location.pathname.startsWith("/contact");
  const showSidebar = location.pathname !== "/" && !isNewsRoute && !isContactRoute;
  const isFullWidthPage = location.pathname === "/" || isNewsRoute || isContactRoute;

  return (
    <>
      <Header />

      {isFullWidthPage ? (
        <main className="w-full">
          <Outlet />
        </main>
      ) : (
        <div className="w-full">
          <div className="flex flex-col lg:flex-row items-start">
            <aside className="w-full lg:w-72 lg:sticky shrink-0 bg-[#f3f5f6]">
              <Sidebar />
            </aside>

            <main className="flex-1 min-w-0 w-full">
              <div className="bg-white min-h-screen px-6 py-8 lg:px-8 w-full">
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
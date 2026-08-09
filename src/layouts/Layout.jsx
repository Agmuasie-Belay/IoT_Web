import Header from "../components/common/header";
import Sidebar from "../components/common/sidebar";
import Footer from "../components/common/footer";
import { Outlet, useLocation } from "react-router-dom";
import Breadcrumb from "../components/common/Breadcrumb";

export default function Layout() {
  const location = useLocation();

  const isHomeRoute = location.pathname === "/";
  const isNewsRoute = location.pathname === "/news-and-events" || location.pathname.startsWith("/news-and-events/");
  const isContactRoute = location.pathname.startsWith("/contact");

  const isFullWidthPage = isHomeRoute || isNewsRoute || isContactRoute;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header />

      {isFullWidthPage ? (
        <main className="flex-1 w-full">
          <Outlet />
        </main>
      ) : (
        <main className="flex-1 w-full">
          <div className="mx-auto w-full max-w-[1600px] ">
            {/* <Breadcrumb /> */}

            <div className="flex items-start">
              <Sidebar />

              <section className="min-w-0 flex-1">
                <div className="min-h-[calc(100vh-10rem)] overflow-hidden border border-slate-200 bg-white shadow-sm">
                  <Outlet />
                </div>
              </section>
            </div>
          </div>
        </main>
      )}

      <Footer />
    </div>
  );
}
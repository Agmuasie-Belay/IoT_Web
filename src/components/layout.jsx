import Header from "./header";
import Sidebar from "./sidebar";
import Footer from "./footer";
import "../css/layout.css";
import { Outlet, useLocation } from "react-router-dom";

export default function Layout() {
  const location = useLocation();

  // Hide sidebar on the home page
  const showSidebar = location.pathname !== "/";

  const isHomePage = location.pathname === "/";

  return (
    <>
      <Header />

      <div className="layout">
        {showSidebar && <Sidebar />}

        <main className="main-content">
          {isHomePage ? (
            <Outlet />
          ) : (
            <div className="page-shell">
              <Outlet />
            </div>
          )}
        </main>
      </div>

      <Footer />
    </>
  );
}
<<<<<<< HEAD
import Header from "../components/common/Header";
import Sidebar from "../components/common/Sidebar";
import Footer from "../components/common/Footer";

=======
import Header from "../components/common/header";
import Sidebar from "../components/common/sidebar";
import Footer from "../components/common/footer";
>>>>>>> 5ef2653651befd3b488abbf06e10929f77bef33b
import { Outlet, useLocation } from "react-router-dom";

import Breadcrumb from "../components/common/Breadcrumb";

export default function Layout() {
  const location = useLocation();

  // Hide sidebar on the home page
  const showSidebar = location.pathname !== "/";

  const isHomePage = location.pathname === "/";

  return (
    <>
      <Header />
      
      <div className="max-w-7xl mx-auto ">
        {isHomePage ? (
          <main>
            <Outlet />
          </main>
        ) : (
          <div className="flex flex-col lg:flex-row items-start">
            <aside className="w-full lg:w-72 lg:sticky shrink-0">
              <Sidebar />
            </aside>

            <main className="flex-1 min-w-0">
              <div className=" border-gray-200 bg-white shadow-sm">
                <Breadcrumb />
                <Outlet />
              </div>
            </main>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}

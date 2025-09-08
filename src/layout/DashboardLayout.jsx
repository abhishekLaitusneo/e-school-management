import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar/Sidebar";
import Header from "../components/Header/Header";

const DashboardLayout = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenuItem, setActiveMenuItem] = useState("dashboard");

  const location = useLocation();

  // ✅ Update active menu item when route changes
  useEffect(() => {
    const path = location.pathname;

    if (path.includes("/dashboard/schools")) {
      setActiveMenuItem("schools");
    } else if (path.includes("/dashboard/classes")) {
      setActiveMenuItem("classes");
    } else if (path.includes("/dashboard/subjects")) {
      setActiveMenuItem("subjects");
    } else if (path.includes("/dashboard/attendance")) {
      setActiveMenuItem("attendance");
    } else if (path.includes("/dashboard/pricing")) {
      setActiveMenuItem("pricing")
    }
    else {
      setActiveMenuItem("dashboard");
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        activeMenuItem={activeMenuItem}
        setActiveMenuItem={setActiveMenuItem}
        setIsLoggedIn={setIsLoggedIn}
      />

      {/* Content area with sidebar spacing */}
      <div
        className={`flex flex-col flex-1 transition-all duration-300 ${sidebarOpen ? "lg:ml-64" : "ml-0"
          }`}
      >
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="p-6 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

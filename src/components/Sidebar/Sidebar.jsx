import React, { useState } from "react";
import {
  GraduationCap,
  Users,
  UserCheck,
  Home,
  BookOpen,
  ClipboardList,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Sidebar = ({
  sidebarOpen,
  setSidebarOpen,
  activeMenuItem,
  setActiveMenuItem,
  setIsLoggedIn,
}) => {
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const navigate = useNavigate();

  const menuItems = [
    { id: "dashboard", name: "Dashboard", icon: Home, path: "/dashboard" },
    { id: "schools", name: "Schools", icon: Users, path: "/dashboard/schools" },
    // { id: "teachers", name: "Teachers", icon: UserCheck, path: "/dashboard/teachers" },
    // {
    //   id: "classes",
    //   name: "Classes",
    //   icon: GraduationCap,
    //   submenu: [
    //     { id: "class-a", name: "Class A", path: "/dashboard/classes/class-a" },
    //     { id: "class-b", name: "Class B", path: "/dashboard/classes/class-b" },
    //     { id: "class-c", name: "Class C", path: "/dashboard/classes/class-c" },
    //   ],
    // },
    // { id: "pricing", name: "Pricing", icon: BookOpen, path: "/dashboard/pricing" },
    // { id: "attendance", name: "Attendance", icon: ClipboardList, path: "/dashboard/attendance" },
  ];

  const handleClick = (item, isSubmenu = false) => {
    setActiveMenuItem(item.id);
    if (item.path) {
      navigate(item.path); // ✅ Navigate to the route
    }
    if (!isSubmenu && item.submenu) {
      setOpenSubmenu(openSubmenu === item.id ? null : item.id);
    }
  };

  return (
    <div
    className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#F3F4F6] text-[#4A5565] transform transition-transform duration-300 ease-in-out  ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
    >
      {/* Top Logo */}
      <div className="flex items-center justify-between h-16 px-6 border-b border-[#f3f4f6] bg-[#f3f4f6]">
        <div className="flex items-center space-x-3">
          <GraduationCap className="w-7 h-7 text-teal-400" />
          <span className="text-lg font-semibold text-[#4A5565]">SMS</span>
        </div>
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden text-gray-400 hover:bg-gray-600/40 p-1 rounded"
        >
          ✕
        </button>
      </div>

      {/* Menu Items */}
      <nav className="mt-4 px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const hasSubmenu = item.submenu && item.submenu.length > 0;

          return (
            <div key={item.id} className="mb-1">
              {/* Main menu button */}
              <button
                onClick={() => handleClick(item, false)}
                className={`group flex w-full items-center justify-between px-4 py-3 rounded-lg transition-colors duration-200
                  ${activeMenuItem === item.id
                    ? "bg-teal-600 text-white shadow-md"
                    : "hover:bg-[#3A3F4E] hover:text-gray-100"
                  }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-5 h-5 ${activeMenuItem === item.id
                        ? "text-white"
                        : "text-gray-400 group-hover:text-gray-200"
                      }`}
                  />
                  <span className="font-medium">{item.name}</span>
                </div>
                {hasSubmenu && (
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 transition-transform ${openSubmenu === item.id ? "rotate-180 text-teal-400" : ""
                      }`}
                  />
                )}
              </button>

              {/* Submenu */}
              {hasSubmenu && (
                <AnimatePresence>
                  {openSubmenu === item.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="ml-10 mt-1 space-y-1 overflow-hidden"
                    >
                      {item.submenu.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => handleClick(sub, true)}
                          className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors
                            ${activeMenuItem === sub.id
                              ? "bg-teal-600 text-white"
                              : "text-gray-400 hover:text-gray-200 hover:bg-[#3A3F4E]"
                            }`}
                        >
                          {sub.name}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="absolute bottom-6 left-3 right-3">
        <button
          onClick={() => {
            setIsLoggedIn(false);
            navigate("/"); // ✅ Redirect to login on logout
          }}
          className="w-full flex items-center px-4 py-3 text-[#4A5565] hover:text-red-400 hover:bg-[#3A3F4E] rounded-lg transition-colors duration-200"
        >
          <LogOut className="w-5 h-5 mr-3" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

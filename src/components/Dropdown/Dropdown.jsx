import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LogOut, Settings, User } from "lucide-react";

const Dropdown = ({ open, setOpen }) => {
  const menuItems = [
    { icon: User, label: "Profile" },
    { icon: Settings, label: "Settings" },
    { icon: LogOut, label: "Logout", danger: true },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -6 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="absolute right-0 mt-2 w-56 rounded-lg border border-gray-200 bg-white shadow-md ring-1 ring-black/5 z-50"
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-gray-100">
            <p className="text-sm font-medium text-gray-900">Admin User</p>
            <p className="text-xs text-gray-500">Super Admin</p>
          </div>

          {/* Menu Items */}
          <ul className="py-1">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <li
                  key={index}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2 px-4 py-2.5 text-sm cursor-pointer transition-colors
                    ${
                      item.danger
                        ? "text-red-600 hover:bg-red-50"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                >
                  <Icon size={16} />
                  <span className="font-medium">{item.label}</span>
                </li>
              );
            })}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Dropdown;

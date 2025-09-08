import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const SidebarItem = ({ icon: Icon, label, submenu }) => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div
        onClick={() => submenu && setOpen(!open)}
        className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-100 cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <Icon size={20} className="text-gray-600" />
          <span className="text-gray-700 font-medium">{label}</span>
        </div>
        {submenu && (
          <ChevronDown
            size={18}
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          />
        )}
      </div>

      <AnimatePresence>
        {open && submenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="pl-10 flex flex-col gap-2"
          >
            {submenu.map((item, i) => (
              <span
                key={i}
                className="p-2 text-gray-600 rounded-md hover:bg-gray-50 cursor-pointer text-sm"
              >
                {item}
              </span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SidebarItem;

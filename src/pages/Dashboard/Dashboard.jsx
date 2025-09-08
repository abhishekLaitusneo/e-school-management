import React from "react";
import { motion } from "framer-motion";
import { School, Users, GraduationCap } from "lucide-react";

const stats = [
  {
    title: "Total Schools",
    value: 12,
    icon: <School className="w-10 h-10 text-blue-500" />,
    gradient: "from-blue-50 to-blue-100",
  },
  {
    title: "Total Teachers",
    value: 72,
    icon: <Users className="w-10 h-10 text-green-500" />,
    gradient: "from-green-50 to-green-100",
  },
  {
    title: "Total Students",
    value: 1240,
    icon: <GraduationCap className="w-10 h-10 text-purple-500" />,
    gradient: "from-purple-50 to-purple-100",
  },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-slate-50">
      <div className="">
        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, type: "spring", stiffness: 120, damping: 20 }}
              whileHover={{ scale: 1.02 }}
              className={`relative overflow-hidden rounded-2xl shadow-md bg-gradient-to-br ${stat.gradient}`}
            >
              {/* Background Decoration */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/30 rounded-full blur-2xl" />

              <div className="relative p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-700">{stat.title}</h2>
                  <div className="p-3 rounded-xl bg-white shadow-sm">{stat.icon}</div>
                </div>
                <div className="text-4xl font-bold text-gray-900">{stat.value}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

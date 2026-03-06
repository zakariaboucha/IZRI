import { motion } from "framer-motion";
import CountUp from "react-countup";

export default function StatsCard({ title, value, icon, growth, iconColor = "text-blue-500" }) {

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.4 }}
      className="
        backdrop-blur-xl
        bg-white/30 dark:bg-gray-800/40
        border border-white/20
        shadow-2xl
        rounded-2xl
        p-6
        transition-all
      "
    >
      <div className="flex justify-between items-center">

        <div>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            {title}
          </p>

          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
            <CountUp end={value} duration={1.5} separator="," />
          </h3>

          <p className={`text-sm mt-1 ${growth > 0 ? "text-green-500" : "text-red-500"}`}>
            {growth > 0 ? "▲" : "▼"} {Math.abs(growth)}%
          </p>
        </div>

        <div className={`text-3xl ${iconColor}`}>
          {icon}
        </div>

      </div>
    </motion.div>
  );
}
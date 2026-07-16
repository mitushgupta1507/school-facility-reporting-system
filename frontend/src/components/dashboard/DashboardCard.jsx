import { motion } from "framer-motion";

const DashboardCard = ({
  title,
  value,
  icon,
  color = "from-indigo-600 to-blue-600",
  change,
  subtitle,
}) => {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className="group relative overflow-hidden rounded-[32px] border border-white/60 bg-white/80 p-7 shadow-[0_20px_60px_rgba(15,23,42,.08)] backdrop-blur-3xl"
    >
      <div
        className={`absolute right-0 top-0 h-40 w-40 rounded-full bg-gradient-to-br ${color} opacity-10 blur-3xl`}
      />

      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            {title}
          </p>

          <h2 className="mt-3 text-4xl font-black text-slate-900">
            {value}
          </h2>

          {subtitle && (
            <p className="mt-2 text-sm text-slate-500">
              {subtitle}
            </p>
          )}
        </div>

        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${color} text-white shadow-xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
        >
          {icon}
        </div>
      </div>

      {change && (
        <div className="mt-8 inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
          {change}
        </div>
      )}
    </motion.div>
  );
};

export default DashboardCard;
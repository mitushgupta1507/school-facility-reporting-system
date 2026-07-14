import { motion } from "framer-motion";
import CountUp from "react-countup";
import { HiTrendingUp } from "react-icons/hi";

const StatCard = ({
  title,
  value,
  suffix = "",
  icon,
  color = "from-indigo-600 to-blue-600",
  change = null,
  description = "",
}) => {
  const Icon = icon;

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{
        duration: 0.35,
      }}
      className="group relative overflow-hidden rounded-[30px] border border-white/60 bg-white/80 p-7 shadow-[0_20px_60px_rgba(15,23,42,.08)] backdrop-blur-3xl"
    >
      <div
        className={`absolute -right-16 -top-16 h-52 w-52 rounded-full bg-gradient-to-br ${color} opacity-10 transition-all duration-700 group-hover:scale-150`}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${color} text-white shadow-xl`}
          >
            {Icon && <Icon size={30} />}
          </div>

          {change && (
            <div className="flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
              <HiTrendingUp />
              {change}
            </div>
          )}
        </div>

        <h4 className="mt-8 text-base font-semibold text-slate-500">
          {title}
        </h4>

        <h2 className="mt-2 text-5xl font-black text-slate-900">
          <CountUp
            end={Number(value)}
            duration={2.5}
            enableScrollSpy
            scrollSpyOnce
          />
          {suffix}
        </h2>

        {description && (
          <p className="mt-5 leading-7 text-slate-500">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default StatCard;
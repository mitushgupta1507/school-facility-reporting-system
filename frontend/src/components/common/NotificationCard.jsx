import { motion } from "framer-motion";
import {
  HiOutlineCheckCircle,
  HiOutlineInformationCircle,
  HiOutlineExclamation,
  HiOutlineXCircle,
  HiOutlineClock,
} from "react-icons/hi";

const variants = {
  success: {
    icon: HiOutlineCheckCircle,
    border: "border-emerald-200",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    iconBg: "from-emerald-500 to-green-600",
  },
  info: {
    icon: HiOutlineInformationCircle,
    border: "border-blue-200",
    bg: "bg-blue-50",
    text: "text-blue-700",
    iconBg: "from-blue-500 to-cyan-500",
  },
  warning: {
    icon: HiOutlineExclamation,
    border: "border-amber-200",
    bg: "bg-amber-50",
    text: "text-amber-700",
    iconBg: "from-amber-500 to-orange-500",
  },
  error: {
    icon: HiOutlineXCircle,
    border: "border-red-200",
    bg: "bg-red-50",
    text: "text-red-700",
    iconBg: "from-red-500 to-rose-600",
  },
};

const NotificationCard = ({
  type = "info",
  title,
  message,
  time = "Just now",
  action,
  className = "",
}) => {
  const current = variants[type] || variants.info;
  const Icon = current.icon;

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      whileHover={{
        y: -4,
      }}
      transition={{
        duration: 0.25,
      }}
      className={`
        relative
        overflow-hidden
        rounded-[28px]
        border
        ${current.border}
        ${current.bg}
        p-6
        shadow-lg
        backdrop-blur-2xl
        ${className}
      `}
    >
      <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-white/40 blur-3xl" />

      <div className="relative flex gap-5">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r ${current.iconBg} text-white shadow-lg`}
        >
          <Icon size={28} />
        </div>

        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className={`text-lg font-bold ${current.text}`}>
              {title}
            </h3>

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <HiOutlineClock />
              {time}
            </div>
          </div>

          <p className="mt-3 leading-7 text-slate-600">
            {message}
          </p>

          {action && (
            <div className="mt-5">
              {action}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default NotificationCard;
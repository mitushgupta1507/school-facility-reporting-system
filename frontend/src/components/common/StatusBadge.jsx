import { motion } from "framer-motion";
import {
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineExclamationCircle,
  HiOutlineRefresh,
} from "react-icons/hi";

const statusConfig = {
  Pending: {
    icon: HiOutlineClock,
    text: "text-amber-700",
    bg: "bg-amber-100",
    border: "border-amber-200",
  },

  Assigned: {
    icon: HiOutlineRefresh,
    text: "text-sky-700",
    bg: "bg-sky-100",
    border: "border-sky-200",
  },

  "In Progress": {
    icon: HiOutlineRefresh,
    text: "text-indigo-700",
    bg: "bg-indigo-100",
    border: "border-indigo-200",
  },

  Resolved: {
    icon: HiOutlineCheckCircle,
    text: "text-emerald-700",
    bg: "bg-emerald-100",
    border: "border-emerald-200",
  },

  Rejected: {
    icon: HiOutlineExclamationCircle,
    text: "text-red-700",
    bg: "bg-red-100",
    border: "border-red-200",
  },
};

const StatusBadge = ({
  status = "Pending",
  className = "",
}) => {
  const current =
    statusConfig[status] || statusConfig.Pending;

  const Icon = current.icon;

  return (
    <motion.div
      whileHover={{
        scale: 1.05,
      }}
      className={`
        inline-flex
        items-center
        gap-2
        rounded-full
        border
        ${current.border}
        ${current.bg}
        px-4
        py-2
        text-sm
        font-semibold
        ${current.text}
        ${className}
      `}
    >
      <Icon size={18} />

      {status}
    </motion.div>
  );
};

export default StatusBadge;
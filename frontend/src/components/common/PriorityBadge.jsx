import { motion } from "framer-motion";
import {
  HiOutlineArrowUp,
  HiOutlineArrowCircleUp,
  HiOutlineMinusCircle,
} from "react-icons/hi";

const priorityConfig = {
  High: {
    icon: HiOutlineArrowCircleUp,
    text: "text-red-700",
    bg: "bg-red-100",
    border: "border-red-200",
    dot: "bg-red-500",
  },

  Medium: {
    icon: HiOutlineArrowUp,
    text: "text-amber-700",
    bg: "bg-amber-100",
    border: "border-amber-200",
    dot: "bg-amber-500",
  },

  Low: {
    icon: HiOutlineMinusCircle,
    text: "text-emerald-700",
    bg: "bg-emerald-100",
    border: "border-emerald-200",
    dot: "bg-emerald-500",
  },
};

const PriorityBadge = ({
  priority = "Medium",
  className = "",
}) => {
  const current =
    priorityConfig[priority] || priorityConfig.Medium;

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
      <span
        className={`h-2.5 w-2.5 rounded-full ${current.dot}`}
      />

      <Icon size={18} />

      {priority}
    </motion.div>
  );
};

export default PriorityBadge;
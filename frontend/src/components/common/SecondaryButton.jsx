import { motion } from "framer-motion";

const SecondaryButton = ({
  children,
  type = "button",
  onClick,
  className = "",
  icon,
  disabled = false,
  fullWidth = false,
}) => {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={
        disabled
          ? {}
          : {
              y: -3,
              scale: 1.03,
            }
      }
      whileTap={
        disabled
          ? {}
          : {
              scale: 0.97,
            }
      }
      transition={{
        duration: 0.25,
      }}
      className={`
        ${
          fullWidth ? "w-full" : ""
        }
        inline-flex
        items-center
        justify-center
        gap-3
        rounded-2xl
        border
        border-indigo-200
        bg-white/75
        backdrop-blur-2xl
        px-7
        py-4
        text-base
        font-semibold
        text-slate-800
        shadow-[0_12px_30px_rgba(15,23,42,0.08)]
        transition-all
        duration-300
        hover:border-indigo-500
        hover:bg-white
        hover:text-indigo-600
        hover:shadow-[0_20px_45px_rgba(79,70,229,0.18)]
        disabled:cursor-not-allowed
        disabled:opacity-60
        ${className}
      `}
    >
      {icon && (
        <span className="flex items-center justify-center">
          {icon}
        </span>
      )}

      {children}
    </motion.button>
  );
};

export default SecondaryButton;
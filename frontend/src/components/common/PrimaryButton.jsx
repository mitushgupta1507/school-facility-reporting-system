import { motion } from "framer-motion";

const PrimaryButton = ({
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
        bg-gradient-to-r
        from-indigo-600
        via-blue-600
        to-cyan-500
        px-7
        py-4
        text-base
        font-semibold
        text-white
        shadow-[0_18px_40px_rgba(79,70,229,0.35)]
        transition-all
        duration-300
        hover:shadow-[0_25px_55px_rgba(79,70,229,0.45)]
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

export default PrimaryButton;
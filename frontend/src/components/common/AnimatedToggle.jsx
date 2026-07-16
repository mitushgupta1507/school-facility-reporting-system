import { motion } from "framer-motion";

const AnimatedToggle = ({
  checked = false,
  onChange,
  label = "",
  description = "",
  disabled = false,
  className = "",
}) => {
  return (
    <div
      className={`flex items-center justify-between rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-lg backdrop-blur-xl ${className}`}
    >
      <div>
        {label && (
          <h4 className="text-base font-semibold text-slate-800">
            {label}
          </h4>
        )}

        {description && (
          <p className="mt-1 text-sm text-slate-500">
            {description}
          </p>
        )}
      </div>

      <motion.button
        type="button"
        disabled={disabled}
        whileTap={{
          scale: 0.95,
        }}
        onClick={() =>
          !disabled &&
          onChange({
            target: {
              checked: !checked,
            },
          })
        }
        animate={{
          backgroundColor: checked ? "#4f46e5" : "#cbd5e1",
        }}
        transition={{
          duration: 0.25,
        }}
        className={`relative flex h-8 w-16 items-center rounded-full p-1 transition-all ${
          disabled ? "cursor-not-allowed opacity-60" : ""
        }`}
      >
        <motion.div
          layout
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 30,
          }}
          className="h-6 w-6 rounded-full bg-white shadow-lg"
          animate={{
            x: checked ? 32 : 0,
          }}
        />
      </motion.button>
    </div>
  );
};

export default AnimatedToggle;
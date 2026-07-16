import { motion } from "framer-motion";
import { HiCheck } from "react-icons/hi";

const AnimatedCheckbox = ({
  id,
  label,
  checked = false,
  onChange,
  disabled = false,
  className = "",
}) => {
  return (
    <label
      htmlFor={id}
      className={`group flex cursor-pointer items-center gap-4 ${
        disabled ? "cursor-not-allowed opacity-60" : ""
      } ${className}`}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className="hidden"
      />

      <motion.div
        whileTap={{
          scale: 0.9,
        }}
        animate={{
          backgroundColor: checked ? "#4f46e5" : "#ffffff",
          borderColor: checked ? "#4f46e5" : "#cbd5e1",
        }}
        transition={{
          duration: 0.2,
        }}
        className="flex h-6 w-6 items-center justify-center rounded-lg border-2 shadow-sm"
      >
        {checked && (
          <motion.div
            initial={{
              scale: 0,
              rotate: -180,
            }}
            animate={{
              scale: 1,
              rotate: 0,
            }}
            transition={{
              duration: 0.2,
            }}
          >
            <HiCheck
              size={16}
              className="text-white"
            />
          </motion.div>
        )}
      </motion.div>

      {label && (
        <span className="select-none text-base font-medium text-slate-700 transition-colors group-hover:text-indigo-600">
          {label}
        </span>
      )}
    </label>
  );
};

export default AnimatedCheckbox;
import { motion } from "framer-motion";

const AnimatedRadio = ({
  id,
  name,
  value,
  checked = false,
  onChange,
  label,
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
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="hidden"
      />

      <motion.div
        whileTap={{ scale: 0.9 }}
        animate={{
          borderColor: checked ? "#4f46e5" : "#cbd5e1",
        }}
        transition={{ duration: 0.2 }}
        className="flex h-6 w-6 items-center justify-center rounded-full border-2 bg-white shadow-sm"
      >
        {checked && (
          <motion.div
            initial={{
              scale: 0,
            }}
            animate={{
              scale: 1,
            }}
            transition={{
              duration: 0.2,
            }}
            className="h-3 w-3 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600"
          />
        )}
      </motion.div>

      {label && (
        <span className="select-none text-base font-medium text-slate-700 transition-colors duration-300 group-hover:text-indigo-600">
          {label}
        </span>
      )}
    </label>
  );
};

export default AnimatedRadio;
import { forwardRef, useState } from "react";
import { motion } from "framer-motion";
import { HiChevronDown } from "react-icons/hi";

const AnimatedSelect = forwardRef(
  (
    {
      label,
      name,
      value,
      onChange,
      options = [],
      error,
      disabled = false,
      required = false,
      placeholder = "Select an option",
      className = "",
      ...props
    },
    ref
  ) => {
    const [focused, setFocused] = useState(false);

    return (
      <div className={`w-full ${className}`}>
        {label && (
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            {label}
            {required && (
              <span className="ml-1 text-red-500">*</span>
            )}
          </label>
        )}

        <motion.div
          animate={{
            scale: focused ? 1.01 : 1,
          }}
          transition={{
            duration: 0.2,
          }}
          className={`relative overflow-hidden rounded-2xl border bg-white/80 backdrop-blur-xl transition-all duration-300 ${
            focused
              ? "border-indigo-500 shadow-[0_0_0_4px_rgba(99,102,241,0.15)]"
              : error
              ? "border-red-400"
              : "border-slate-200"
          }`}
        >
          <select
            ref={ref}
            name={name}
            value={value}
            disabled={disabled}
            onChange={onChange}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="
              h-14
              w-full
              appearance-none
              bg-transparent
              px-5
              pr-14
              text-slate-800
              outline-none
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
            {...props}
          >
            <option value="">
              {placeholder}
            </option>

            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
              >
                {option.label}
              </option>
            ))}
          </select>

          <HiChevronDown
            size={22}
            className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-slate-400"
          />
        </motion.div>

        {error && (
          <motion.p
            initial={{
              opacity: 0,
              y: -5,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="mt-2 text-sm font-medium text-red-500"
          >
            {error}
          </motion.p>
        )}
      </div>
    );
  }
);

AnimatedSelect.displayName = "AnimatedSelect";

export default AnimatedSelect;
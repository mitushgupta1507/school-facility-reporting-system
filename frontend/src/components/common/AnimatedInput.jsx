import { forwardRef, useState } from "react";
import { motion } from "framer-motion";

const AnimatedInput = forwardRef(
  (
    {
      label,
      type = "text",
      name,
      value,
      onChange,
      placeholder,
      error,
      icon,
      disabled = false,
      required = false,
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
          {icon && (
            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400">
              {icon}
            </div>
          )}

          <input
            ref={ref}
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={`h-14 w-full bg-transparent pr-5 text-slate-800 outline-none placeholder:text-slate-400 ${
              icon ? "pl-14" : "px-5"
            }`}
            {...props}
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

AnimatedInput.displayName = "AnimatedInput";

export default AnimatedInput;
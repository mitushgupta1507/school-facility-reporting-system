import { forwardRef, useState } from "react";
import { motion } from "framer-motion";

const AnimatedTextarea = forwardRef(
  (
    {
      label,
      name,
      value,
      onChange,
      placeholder = "",
      rows = 5,
      error,
      disabled = false,
      required = false,
      className = "",
      maxLength,
      ...props
    },
    ref
  ) => {
    const [focused, setFocused] = useState(false);

    return (
      <div className={`w-full ${className}`}>
        {label && (
          <label className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-700">
            <span>
              {label}
              {required && (
                <span className="ml-1 text-red-500">*</span>
              )}
            </span>

            {maxLength && (
              <span className="text-xs text-slate-400">
                {(value?.length || 0)}/{maxLength}
              </span>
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
          className={`overflow-hidden rounded-2xl border bg-white/80 backdrop-blur-xl transition-all duration-300 ${
            focused
              ? "border-indigo-500 shadow-[0_0_0_4px_rgba(99,102,241,0.15)]"
              : error
              ? "border-red-400"
              : "border-slate-200"
          }`}
        >
          <textarea
            ref={ref}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            disabled={disabled}
            maxLength={maxLength}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="
              w-full
              resize-none
              bg-transparent
              px-5
              py-4
              text-slate-800
              outline-none
              placeholder:text-slate-400
            "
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

AnimatedTextarea.displayName = "AnimatedTextarea";

export default AnimatedTextarea;
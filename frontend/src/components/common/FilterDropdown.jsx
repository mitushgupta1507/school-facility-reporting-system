import { motion } from "framer-motion";
import { HiChevronDown } from "react-icons/hi";

const FilterDropdown = ({
  label = "Filter",
  value,
  options = [],
  onChange,
  className = "",
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className={`w-full ${className}`}
    >
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <div className="relative">
        <select
          value={value}
          onChange={onChange}
          className="
            h-14
            w-full
            appearance-none
            rounded-2xl
            border
            border-slate-200
            bg-white/80
            px-5
            pr-12
            text-slate-700
            shadow-lg
            backdrop-blur-xl
            outline-none
            transition-all
            duration-300
            focus:border-indigo-500
            focus:ring-4
            focus:ring-indigo-100
          "
        >
          {options.map((option, index) => (
            <option
              key={index}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>

        <HiChevronDown
          size={22}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
      </div>
    </motion.div>
  );
};

export default FilterDropdown;
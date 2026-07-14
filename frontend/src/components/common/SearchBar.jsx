import { motion } from "framer-motion";
import { HiOutlineSearch, HiOutlineX } from "react-icons/hi";

const SearchBar = ({
  value,
  onChange,
  placeholder = "Search...",
  className = "",
  onClear,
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
      className={`relative w-full ${className}`}
    >
      <HiOutlineSearch
        size={22}
        className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
      />

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="
          h-14
          w-full
          rounded-2xl
          border
          border-slate-200
          bg-white/80
          pl-14
          pr-14
          text-slate-800
          shadow-lg
          backdrop-blur-xl
          outline-none
          transition-all
          duration-300
          placeholder:text-slate-400
          focus:border-indigo-500
          focus:ring-4
          focus:ring-indigo-100
        "
      />

      {value && (
        <button
          type="button"
          onClick={onClear}
          className="absolute right-4 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-red-100 hover:text-red-500"
        >
          <HiOutlineX size={18} />
        </button>
      )}
    </motion.div>
  );
}
export default SearchBar;
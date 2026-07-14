import { motion } from "framer-motion";
import {
  HiChevronLeft,
  HiChevronRight,
} from "react-icons/hi";

const Pagination = ({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
}) => {
  const pages = Array.from(
    { length: totalPages },
    (_, i) => i + 1
  );

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
      <motion.button
        whileHover={{
          scale: 1.05,
        }}
        whileTap={{
          scale: 0.95,
        }}
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-md transition-all hover:border-indigo-500 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <HiChevronLeft size={22} />
      </motion.button>

      {pages.map((page) => (
        <motion.button
          key={page}
          whileHover={{
            scale: 1.08,
          }}
          whileTap={{
            scale: 0.95,
          }}
          onClick={() => onPageChange(page)}
          className={`flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-bold transition-all ${
            currentPage === page
              ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-xl shadow-indigo-500/30"
              : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-500 hover:text-indigo-600"
          }`}
        >
          {page}
        </motion.button>
      ))}

      <motion.button
        whileHover={{
          scale: 1.05,
        }}
        whileTap={{
          scale: 0.95,
        }}
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-md transition-all hover:border-indigo-500 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <HiChevronRight size={22} />
      </motion.button>
    </div>
  );
};

export default Pagination;
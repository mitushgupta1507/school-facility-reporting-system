import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiChevronRight, HiHome } from "react-icons/hi";

const Breadcrumb = ({
  items = [],
  className = "",
}) => {
  return (
    <motion.nav
      initial={{
        opacity: 0,
        y: -15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.3,
      }}
      className={`flex flex-wrap items-center gap-2 text-sm ${className}`}
    >
      <Link
        to="/"
        className="flex items-center gap-2 rounded-xl px-3 py-2 text-slate-500 transition-all duration-300 hover:bg-indigo-50 hover:text-indigo-600"
      >
        <HiHome size={18} />
        Home
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <div
            key={index}
            className="flex items-center gap-2"
          >
            <HiChevronRight
              size={18}
              className="text-slate-400"
            />

            {isLast || !item.path ? (
              <span className="rounded-xl bg-indigo-100 px-3 py-2 font-semibold text-indigo-700">
                {item.label}
              </span>
            ) : (
              <Link
                to={item.path}
                className="rounded-xl px-3 py-2 text-slate-500 transition-all duration-300 hover:bg-indigo-50 hover:text-indigo-600"
              >
                {item.label}
              </Link>
            )}
          </div>
        );
      })}
    </motion.nav>
  );
};

export default Breadcrumb;
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const Tooltip = ({
  children,
  text,
  position = "top",
}) => {
  const [show, setShow] = useState(false);

  const positions = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-3",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-3",
    left: "right-full top-1/2 -translate-y-1/2 mr-3",
    right: "left-full top-1/2 -translate-y-1/2 ml-3",
  };

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}

      <AnimatePresence>
        {show && (
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
              y: position === "top" ? 8 : -8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.9,
              y: position === "top" ? 8 : -8,
            }}
            transition={{
              duration: 0.18,
            }}
            className={`absolute z-[9999] whitespace-nowrap rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-2xl ${positions[position]}`}
          >
            {text}

            {position === "top" && (
              <div className="absolute left-1/2 top-full h-3 w-3 -translate-x-1/2 rotate-45 bg-slate-900" />
            )}

            {position === "bottom" && (
              <div className="absolute bottom-full left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-slate-900" />
            )}

            {position === "left" && (
              <div className="absolute left-full top-1/2 h-3 w-3 -translate-y-1/2 -translate-x-1/2 rotate-45 bg-slate-900" />
            )}

            {position === "right" && (
              <div className="absolute right-full top-1/2 h-3 w-3 -translate-y-1/2 translate-x-1/2 rotate-45 bg-slate-900" />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Tooltip;
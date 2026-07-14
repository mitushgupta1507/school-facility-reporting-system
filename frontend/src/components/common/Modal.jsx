import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineX } from "react-icons/hi";

const Modal = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  size = "md",
}) => {
  const sizes = {
    sm: "max-w-md",
    md: "max-w-2xl",
    lg: "max-w-4xl",
    xl: "max-w-6xl",
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            onClick={onClose}
            className="fixed inset-0 z-[9998] bg-slate-900/50 backdrop-blur-md"
          />

          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-5">
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
                y: 40,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
                y: 40,
              }}
              transition={{
                duration: 0.3,
              }}
              className={`relative w-full ${sizes[size]} overflow-hidden rounded-[34px] border border-white/60 bg-white shadow-[0_30px_80px_rgba(15,23,42,.18)]`}
            >
              <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl" />

              <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

              <div className="relative z-10 border-b border-slate-100 px-8 py-6">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <h2 className="text-3xl font-black text-slate-900">
                      {title}
                    </h2>

                    {subtitle && (
                      <p className="mt-2 text-slate-500">
                        {subtitle}
                      </p>
                    )}
                  </div>

                  <button
                    onClick={onClose}
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 transition-all hover:bg-red-100 hover:text-red-600"
                  >
                    <HiOutlineX size={24} />
                  </button>
                </div>
              </div>

              <div className="relative z-10 max-h-[70vh] overflow-y-auto px-8 py-8">
                {children}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Modal;
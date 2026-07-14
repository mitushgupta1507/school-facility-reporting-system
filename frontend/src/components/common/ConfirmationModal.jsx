import { AnimatePresence, motion } from "framer-motion";
import {
  HiOutlineExclamation,
  HiOutlineX,
} from "react-icons/hi";

const ConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmText = "Confirm",
  cancelText = "Cancel",
  loading = false,
  danger = true,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[9998] bg-black/50 backdrop-blur-md"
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
              className="relative w-full max-w-lg overflow-hidden rounded-[34px] border border-white/60 bg-white shadow-[0_30px_80px_rgba(15,23,42,.18)]"
            >
              <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl" />

              <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

              <button
                onClick={onClose}
                className="absolute right-6 top-6 z-20 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 transition hover:bg-red-100 hover:text-red-600"
              >
                <HiOutlineX size={22} />
              </button>

              <div className="relative z-10 p-10 text-center">
                <div
                  className={`mx-auto flex h-24 w-24 items-center justify-center rounded-3xl text-white shadow-2xl ${
                    danger
                      ? "bg-gradient-to-r from-red-500 to-orange-500 shadow-red-500/30"
                      : "bg-gradient-to-r from-indigo-600 to-blue-600 shadow-indigo-500/30"
                  }`}
                >
                  <HiOutlineExclamation size={48} />
                </div>

                <h2 className="mt-8 text-3xl font-black text-slate-900">
                  {title}
                </h2>

                <p className="mt-5 text-lg leading-8 text-slate-500">
                  {message}
                </p>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <button
                    onClick={onClose}
                    className="flex-1 rounded-2xl border border-slate-200 bg-white py-4 font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                  >
                    {cancelText}
                  </button>

                  <button
                    disabled={loading}
                    onClick={onConfirm}
                    className={`flex-1 rounded-2xl py-4 font-semibold text-white transition ${
                      danger
                        ? "bg-gradient-to-r from-red-500 to-orange-500 hover:shadow-xl hover:shadow-red-500/30"
                        : "bg-gradient-to-r from-indigo-600 to-blue-600 hover:shadow-xl hover:shadow-indigo-500/30"
                    } disabled:cursor-not-allowed disabled:opacity-70`}
                  >
                    {loading ? "Please wait..." : confirmText}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ConfirmationModal;
import { motion } from "framer-motion";

const AuthLayout = ({
  title,
  subtitle,
  children,
  imageContent,
}) => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50 to-blue-50">
      {/* Background Glow */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-cyan-400/20 blur-3xl" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-10">
        <div className="grid w-full overflow-hidden rounded-[40px] border border-white/60 bg-white/70 shadow-[0_30px_80px_rgba(15,23,42,.12)] backdrop-blur-3xl lg:grid-cols-2">
          {/* Left Side */}
          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="flex flex-col justify-center p-8 md:p-14"
          >
            <h1 className="text-4xl font-black text-slate-900 md:text-5xl">
              {title}
            </h1>

            {subtitle && (
              <p className="mt-5 text-lg leading-8 text-slate-600">
                {subtitle}
              </p>
            )}

            <div className="mt-10">
              {children}
            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="relative hidden overflow-hidden bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 lg:flex"
          >
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

            <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" />

            <div className="relative z-10 flex w-full items-center justify-center p-14">
              {imageContent}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
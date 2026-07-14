import { motion } from "framer-motion";

const SectionContainer = ({
  children,
  id = "",
  className = "",
  background = "transparent",
}) => {
  const backgrounds = {
    transparent: "",
    white: "bg-white",
    light: "bg-slate-50",
    gradient:
      "bg-gradient-to-br from-slate-50 via-indigo-50 to-blue-50",
    dark:
      "bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white",
  };

  return (
    <section
      id={id}
      className={`relative overflow-hidden py-24 lg:py-28 ${backgrounds[background]} ${className}`}
    >
      {background !== "dark" && (
        <>
          <div className="absolute -left-28 top-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

          <div className="absolute -right-28 bottom-0 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />
        </>
      )}

      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        viewport={{
          once: true,
        }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10"
      >
        {children}
      </motion.div>
    </section>
  );
};

export default SectionContainer;
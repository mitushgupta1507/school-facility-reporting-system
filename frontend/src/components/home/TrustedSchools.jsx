import { motion } from "framer-motion";
import {
  HiOutlineBuildingOffice2,
  HiOutlineUserGroup,
  HiOutlineAcademicCap,
  HiOutlineCheckBadge,
} from "react-icons/hi2";
const logos = [
  "Delhi Public School",
  "Kendriya Vidyalaya",
  "Ryan International",
  "DAV Public School",
  "St. Xavier's",
  "Army Public School",
  "Modern School",
  "The Heritage School",
];

const TrustedSchools = () => {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-5 py-2 text-sm font-semibold text-indigo-700">
            TRUSTED BY LEADING INSTITUTIONS
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 md:text-5xl">
            Schools That Trust Our Platform
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Helping schools streamline maintenance requests through a premium,
            transparent and efficient digital workflow.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {logos.map((school, index) => (
            <motion.div
              key={school}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -6,
                scale: 1.03,
              }}
              className="group rounded-3xl border border-white/60 bg-white/75 p-8 shadow-xl backdrop-blur-3xl transition-all"
            >
              <div className="mb-5 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg">
                  {index % 4 === 0 && <HiOutlineBuildingOffice2 size={30} />}
                  {index % 4 === 1 && <HiOutlineAcademicCap size={30} />}
                  {index % 4 === 2 && <HiOutlineUserGroup size={30} />}
                  {index % 4 === 3 && <HiOutlineCheckBadge size={30} />}
                </div>
              </div>

              <h3 className="text-center text-lg font-bold text-slate-800">
                {school}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedSchools;
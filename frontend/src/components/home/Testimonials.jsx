import { motion } from "framer-motion";
import Marquee from "react-fast-marquee";
import {
  HiStar,
  HiOutlineUserCircle,
  HiOutlineCheckBadge,
} from "react-icons/hi2";
const testimonials = [
  {
    name: "Riya Sharma",
    role: "Teacher",
    review:
      "The platform has made reporting classroom issues incredibly easy. Repairs are now much faster and completely transparent.",
  },
  {
    name: "Amit Verma",
    role: "Parent",
    review:
      "I can finally track every complaint submitted for my child's school. The interface feels modern and professional.",
  },
  {
    name: "Priya Singh",
    role: "School Administrator",
    review:
      "Managing maintenance requests has never been this organized. Analytics and live updates save us a lot of time.",
  },
  {
    name: "Rahul Mehta",
    role: "Principal",
    review:
      "Excellent dashboard with beautiful UI. It helps us prioritize repairs and communicate with parents efficiently.",
  },
  {
    name: "Sneha Kapoor",
    role: "Teacher",
    review:
      "Image upload and live tracking make the entire maintenance process transparent and reliable.",
  },
];

const Card = ({ item }) => (
  <motion.div
    whileHover={{
      y: -10,
      scale: 1.02,
    }}
    className="mx-4 w-[380px] rounded-[32px] border border-white/60 bg-white/75 p-8 shadow-xl backdrop-blur-3xl"
  >
    <div className="mb-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-xl">
          <HiOutlineUserCircle size={34} />
        </div>

        <div>
          <h3 className="text-xl font-bold text-slate-900">
            {item.name}
          </h3>

          <p className="text-slate-500">
            {item.role}
          </p>
        </div>
      </div>

      <HiOutlineCheckBadge
          size={28}
          className="text-emerald-500"
      />
    </div>

    <div className="mb-6 flex gap-1">
      {[...Array(5)].map((_, i) => (
        <HiStar
          key={i}
          className="text-yellow-400"
          size={22}
        />
      ))}
    </div>

    <p className="leading-8 text-slate-600">
      "{item.review}"
    </p>
  </motion.div>
);

const Testimonials = () => {
  return (
    <section className="relative overflow-hidden py-28">
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="mx-auto mb-20 max-w-7xl px-6 text-center lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-5 py-2 text-sm font-semibold text-indigo-700">
            TESTIMONIALS
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 md:text-5xl">
            Loved By Schools Everywhere
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Hear what teachers, parents and administrators say about our
            infrastructure reporting platform.
          </p>
        </motion.div>
      </div>

      <Marquee
        speed={40}
        gradient={false}
        pauseOnHover
      >
        {testimonials.map((item, index) => (
          <Card
            key={index}
            item={item}
          />
        ))}
      </Marquee>
    </section>
  );
};

export default Testimonials;
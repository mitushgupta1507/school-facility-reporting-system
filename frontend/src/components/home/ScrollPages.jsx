import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import {
  HiOutlineHome,
  HiOutlineClipboardCheck,
  HiOutlineChartBar,
  HiOutlineBell,
  HiOutlineUserCircle,
  HiOutlineShieldCheck,
} from "react-icons/hi";

const screens = [
  {
    title: "Beautiful Dashboard",
    desc: "Modern analytics dashboard showing live issue statistics.",
    icon: HiOutlineHome,
    gradient: "from-indigo-600 to-blue-600",
  },
  {
    title: "Issue Reporting",
    desc: "Simple and fast complaint reporting with image upload.",
    icon: HiOutlineClipboardCheck,
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    title: "Analytics",
    desc: "Interactive charts and reports for administrators.",
    icon: HiOutlineChartBar,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    title: "Notifications",
    desc: "Real-time updates about every maintenance activity.",
    icon: HiOutlineBell,
    gradient: "from-amber-500 to-orange-500",
  },
  {
    title: "Profile",
    desc: "Manage account information securely.",
    icon: HiOutlineUserCircle,
    gradient: "from-pink-500 to-rose-500",
  },
  {
    title: "Admin Control",
    desc: "Powerful management tools for school administrators.",
    icon: HiOutlineShieldCheck,
    gradient: "from-emerald-500 to-green-600",
  },
];

const ScrollPages = () => {
  return (
    <section className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-5 py-2 text-sm font-semibold text-indigo-700">
            APPLICATION PREVIEW
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 md:text-5xl">
            Explore Every Screen
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Experience a premium interface carefully designed for parents,
            teachers and administrators.
          </p>
        </motion.div>

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          spaceBetween={30}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
          }}
        >
          {screens.map((item, index) => {
            const Icon = item.icon;

            return (
              <SwiperSlide key={index}>
                <motion.div
                  whileHover={{
                    y: -12,
                    scale: 1.02,
                  }}
                  className="overflow-hidden rounded-[34px] border border-white/60 bg-white/75 p-7 shadow-2xl backdrop-blur-3xl"
                >
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${item.gradient} text-white shadow-xl`}
                  >
                    <Icon size={30} />
                  </div>

                  <div className="mt-8 overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-br from-slate-50 to-white p-6">
                    <div className="mb-5 flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-red-400"></span>
                      <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
                      <span className="h-3 w-3 rounded-full bg-green-400"></span>
                    </div>

                    <div className="space-y-4">
                      <div className="h-12 rounded-xl bg-indigo-100"></div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="h-24 rounded-2xl bg-blue-100"></div>
                        <div className="h-24 rounded-2xl bg-indigo-100"></div>
                      </div>

                      <div className="h-20 rounded-2xl bg-slate-100"></div>

                      <div className="space-y-3">
                        <div className="h-4 w-full rounded bg-slate-200"></div>
                        <div className="h-4 w-4/5 rounded bg-slate-200"></div>
                        <div className="h-4 w-2/3 rounded bg-slate-200"></div>
                      </div>
                    </div>
                  </div>

                  <h3 className="mt-8 text-2xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-8 text-slate-600">
                    {item.desc}
                  </p>
                </motion.div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
};

export default ScrollPages;
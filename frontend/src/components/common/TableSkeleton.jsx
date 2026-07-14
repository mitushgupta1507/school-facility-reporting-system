import { motion } from "framer-motion";

const TableSkeleton = ({
  rows = 6,
  columns = 6,
}) => {
  return (
    <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white/80 shadow-[0_20px_60px_rgba(15,23,42,.08)] backdrop-blur-3xl">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="border-b border-slate-100 bg-slate-50">
            <tr>
              {Array.from({ length: columns }).map((_, index) => (
                <th
                  key={index}
                  className="px-6 py-5"
                >
                  <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {Array.from({ length: rows }).map((_, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-b border-slate-100 last:border-none"
              >
                {Array.from({ length: columns }).map((_, columnIndex) => (
                  <td
                    key={columnIndex}
                    className="px-6 py-6"
                  >
                    <motion.div
                      animate={{
                        opacity: [0.45, 1, 0.45],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.5,
                        delay:
                          rowIndex * 0.08 +
                          columnIndex * 0.05,
                      }}
                      className={`h-4 rounded bg-slate-200 ${
                        columnIndex === 0
                          ? "w-40"
                          : columnIndex === columns - 1
                          ? "w-20"
                          : "w-28"
                      }`}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TableSkeleton;
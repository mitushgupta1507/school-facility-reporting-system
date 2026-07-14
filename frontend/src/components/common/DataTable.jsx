import { motion } from "framer-motion";
import { HiOutlineSearch } from "react-icons/hi";

const DataTable = ({
  columns = [],
  data = [],
  emptyMessage = "No records found.",
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="overflow-hidden rounded-[32px] border border-slate-200 bg-white/80 shadow-[0_20px_60px_rgba(15,23,42,.08)] backdrop-blur-3xl"
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="bg-slate-50">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.accessor}
                  className="px-6 py-5 text-left text-sm font-bold uppercase tracking-wider text-slate-600"
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="border-t border-slate-100 transition hover:bg-indigo-50/40"
                >
                  {columns.map((column) => (
                    <td
                      key={column.accessor}
                      className="px-6 py-5 text-sm text-slate-700"
                    >
                      {column.render
                        ? column.render(row)
                        : row[column.accessor]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length || 1}
                  className="px-6 py-20 text-center"
                >
                  <div className="flex flex-col items-center">
                    <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-100 text-indigo-600">
                      <HiOutlineSearch size={36} />
                    </div>

                    <h3 className="text-2xl font-bold text-slate-800">
                      {emptyMessage}
                    </h3>

                    <p className="mt-3 text-slate-500">
                      No data is available to display.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default DataTable;
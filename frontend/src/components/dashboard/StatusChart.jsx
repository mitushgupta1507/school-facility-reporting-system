import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const defaultData = [
  {
    month: "Jan",
    resolved: 42,
    pending: 18,
  },
  {
    month: "Feb",
    resolved: 51,
    pending: 16,
  },
  {
    month: "Mar",
    resolved: 65,
    pending: 20,
  },
  {
    month: "Apr",
    resolved: 72,
    pending: 15,
  },
  {
    month: "May",
    resolved: 81,
    pending: 11,
  },
  {
    month: "Jun",
    resolved: 94,
    pending: 9,
  },
];

const StatusChart = ({
  data = defaultData,
}) => {
  return (
    <div className="rounded-[32px] border border-white/60 bg-white/80 p-8 shadow-[0_20px_60px_rgba(15,23,42,.08)] backdrop-blur-3xl">
      <div className="mb-8">
        <h2 className="text-2xl font-black text-slate-900">
          Monthly Performance
        </h2>

        <p className="mt-2 text-slate-500">
          Comparison of resolved and pending issues.
        </p>
      </div>

      <div className="h-[360px]">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <BarChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="resolved"
              fill="#10B981"
              radius={[8, 8, 0, 0]}
            />

            <Bar
              dataKey="pending"
              fill="#6366F1"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatusChart;
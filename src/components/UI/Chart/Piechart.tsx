import { FolderClock } from "lucide-react";
import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Tooltip,
  XAxis,
  YAxis,
  LabelList,
  ResponsiveContainer,
} from "recharts";

type BarChartItem = {
  purpose: string;
  count: number; // 👈 make it numeric for bar chart
};

type BarChartProps = {
  data: BarChartItem[];
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-300 rounded-md p-2 shadow-md">
        <p className="text-sm font-medium text-gray-700">
          {payload[0].payload.purpose.toLocaleUpperCase()}
        </p>
        <p className="text-xs text-gray-500">Count: {payload[0].value}</p>
      </div>
    );
  }
  return null;
};

const BASE_COLORS = ["#e4c779", "#222222", "#53524e", "#83817e"];

export default function BarChartComponent({ data }: BarChartProps) {
  const COLORS = useMemo(() => {
    if (!data) return [];

    const extraCount = data.length - BASE_COLORS.length;
    const extraColors =
      extraCount > 0
        ? Array.from({ length: extraCount }, () =>
            `#${Math.floor(Math.random() * 16777215).toString(16)}`
          )
        : [];

    return [...BASE_COLORS, ...extraColors];
  }, [data]);

  if (!data || data.length === 0) {
    return (
      <div className="h-full text-2xl w-full justify-center items-center flex min-h-96">
        <FolderClock strokeWidth={1} size={64} />
        No Data
      </div>
    );
  }

  return (
    <div className="w-full h-96 flex flex-col gap-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barSize={60}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="purpose" tick={{ fontSize: 12 }} />
          <YAxis allowDecimals={false} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="count" radius={[8, 8, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${entry.purpose}`} fill={COLORS[index]} />
            ))}
            {/* 👇 Count on top of each bar */}
            <LabelList
              dataKey="count"
              position="top"
              style={{ fontSize: 12, fontWeight: 600 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

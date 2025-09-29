import { FolderClock } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";


type AreaChartItem = {
  date: string;
  count: string;
};

type AreaChartProps = {
  data: AreaChartItem[];
};


const VisitorsAreaChart = ({ data }: AreaChartProps) => {
  if (data && data.length === 0) return <div className="h-full text-2xl w-full justify-center items-center flex min-h-96">
    <FolderClock strokeWidth={1} size={64} />
    No Data
  </div>
  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="date" axisLine={false} tickLine={false} />
          <YAxis allowDecimals={false} axisLine={false} tickLine={false} />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="count"
            stroke="#e4c779"
            fill="#e4c779"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default VisitorsAreaChart;

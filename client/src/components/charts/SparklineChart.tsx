import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface Props {
  data: { date: string; score: number }[];
}

export default function SparklineChart({ data }: Props) {
  if (!data || data.length === 0) return <div className="h-8 text-slate-600 text-xs flex items-center">No data</div>;
  return (
    <ResponsiveContainer width={80} height={32}>
      <LineChart data={data}>
        <Line type="monotone" dataKey="score" stroke="#3B82F6" strokeWidth={1.5} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}

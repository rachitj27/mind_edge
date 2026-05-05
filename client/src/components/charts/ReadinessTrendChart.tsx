import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

interface Props {
  data: { date: string; score: number }[];
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

export default function ReadinessTrendChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <XAxis
          dataKey="date"
          tickFormatter={formatDate}
          tick={{ fill: '#64748b', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          domain={[0, 100]}
          tick={{ fill: '#64748b', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          contentStyle={{ background: '#252836', border: '1px solid #374151', borderRadius: 8 }}
          labelStyle={{ color: '#94a3b8' }}
          formatter={(value: number) => [value, 'Readiness']}
          labelFormatter={formatDate}
        />
        <ReferenceLine y={70} stroke="#10B981" strokeDasharray="4 4" strokeOpacity={0.4} />
        <ReferenceLine y={40} stroke="#EF4444" strokeDasharray="4 4" strokeOpacity={0.4} />
        <Line
          type="monotone"
          dataKey="score"
          stroke="#3B82F6"
          strokeWidth={2}
          dot={{ fill: '#3B82F6', strokeWidth: 0, r: 3 }}
          activeDot={{ r: 5, fill: '#3B82F6' }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

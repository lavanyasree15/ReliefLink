import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

export function ResourceDistributionChart({ data = [], title = 'Resource Distribution by Category', subtitle = 'Available offer balance vs. allocated units across active categories' }) {
  return (
    <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-5">
      <div className="mb-4">
        <h3 className="text-[15px] font-semibold text-[#24312B] m-0">{title}</h3>
        <p className="text-[12px] text-[#52635B] mt-0.5 m-0">{subtitle}</p>
      </div>
      <div className="w-full h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 12, left: -14, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E8EFEA" vertical={false} />
            <XAxis
              dataKey="category"
              tick={{ fontSize: 11, fill: '#52635B' }}
              axisLine={{ stroke: '#DCE5DE' }}
              tickLine={false}
              interval={0}
              angle={-12}
              textAnchor="end"
              height={46}
            />
            <YAxis tick={{ fontSize: 12, fill: '#52635B' }} axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #DCE5DE',
                borderRadius: 8,
                fontSize: 12,
                color: '#24312B',
              }}
            />
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 4 }} />
            <Bar dataKey="available" name="Available" fill="#3979B8" radius={[4, 4, 0, 0]} maxBarSize={28} />
            <Bar dataKey="allocated" name="Allocated" fill="#245B45" radius={[4, 4, 0, 0]} maxBarSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ResourceDistributionChart;

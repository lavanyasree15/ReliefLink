import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

export function NeedsTrendChart({ data = [] }) {
  return (
    <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-5">
      <div className="mb-4">
        <h3 className="text-[15px] font-semibold text-[#24312B] m-0">
          Community Needs Trend
        </h3>
        <p className="text-[12px] text-[#52635B] mt-0.5 m-0">
          Comparison of submitted, coordinator-approved, and verified fulfilled requests
        </p>
      </div>
      <div className="w-full h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="gradSubmitted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3979B8" stopOpacity={0.18} />
                <stop offset="95%" stopColor="#3979B8" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="gradVerified" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#258453" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#258453" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E8EFEA" vertical={false} />
            <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#52635B' }} axisLine={{ stroke: '#DCE5DE' }} tickLine={false} />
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
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
            <Area
              type="monotone"
              dataKey="submitted"
              name="Submitted"
              stroke="#3979B8"
              strokeWidth={2}
              fill="url(#gradSubmitted)"
            />
            <Area
              type="monotone"
              dataKey="approved"
              name="Approved"
              stroke="#D99A27"
              strokeWidth={2}
              fill="none"
            />
            <Area
              type="monotone"
              dataKey="verified"
              name="Verified Fulfilled"
              stroke="#258453"
              strokeWidth={2}
              fill="url(#gradVerified)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default NeedsTrendChart;

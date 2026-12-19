import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';

const STATUS_COLORS = {
  Acknowledged: '#258453',
  Delivered: '#3979B8',
  'Picked Up': '#245B45',
  Assigned: '#64748B',
  Overdue: '#D94848',
};

export function DeliveryStatusPieChart({ data = [], title = 'Delivery Status Distribution', subtitle = 'Breakdown of all active and completed field dispatches' }) {
  return (
    <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-5">
      <div className="mb-4">
        <h3 className="text-[15px] font-semibold text-[#24312B] m-0">{title}</h3>
        <p className="text-[12px] text-[#52635B] mt-0.5 m-0">{subtitle}</p>
      </div>
      <div className="w-full h-[260px]">
        {data.length === 0 ? (
          <div className="h-full flex items-center justify-center text-[13px] text-[#64748B]">
            No delivery records match the current filters.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="count"
                nameKey="status"
                cx="50%"
                cy="48%"
                innerRadius={52}
                outerRadius={84}
                paddingAngle={2}
              >
                {data.map((entry) => (
                  <Cell
                    key={entry.status}
                    fill={STATUS_COLORS[entry.status] || '#64748B'}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #DCE5DE',
                  borderRadius: 8,
                  fontSize: 12,
                  color: '#24312B',
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

export default DeliveryStatusPieChart;

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const TopAffiliatesChart = ({ data, total }) => {
  return (
    // ✅ Reduced padding on small screens for consistency
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm relative h-64">
       <h3 className="font-semibold text-gray-700 mb-2">Top Affiliates</h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            fill="#8884d8"
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-gray-500 text-sm">Total Conversions</span>
        <span className="text-2xl font-bold">{total}</span>
      </div>
    </div>
  );
};

export default TopAffiliatesChart;
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PerformanceChart = ({ data }) => {
  return (
    // ✅ Reduced padding on small screens
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm h-80">
      <h3 className="font-semibold text-gray-700 mb-4">Performance</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          // ✅ Adjusted left margin to prevent Y-axis labels from being cut off
          margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="Clicks" stroke="#3b82f6" strokeWidth={2} />
          <Line type="monotone" dataKey="Conversions" stroke="#16a34a" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PerformanceChart;
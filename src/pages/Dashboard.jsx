// src/pages/Dashboard.jsx

// Change these lines to use relative paths with ../
import StatCard from '../components/StatCard';
import PerformanceChart from '../components/charts/PerformanceChart';
import TopAffiliatesChart from '../components/charts/TopAffiliatesChart';
import DataTable from '../components/DataTable';
import { 
  ChartBarIcon, 
  CursorArrowRaysIcon, 
  PresentationChartLineIcon,
  BanknotesIcon,
  CreditCardIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline';

const Dashboard = () => {
  // Dummy data for stat cards
  const statsData = [
    { title: 'Conversions', value: 0, change: '0% Up', mtd: 0, icon: <ChartBarIcon className="h-6 w-6 text-blue-600"/>, iconBgColor: 'bg-blue-100' },
    { title: 'Impressions', value: 0, change: '0% Up', mtd: 0, icon: <PresentationChartLineIcon className="h-6 w-6 text-red-600"/>, iconBgColor: 'bg-red-100' },
    { title: 'Clicks', value: 0, change: '0% Up', mtd: 0, icon: <CursorArrowRaysIcon className="h-6 w-6 text-orange-600"/>, iconBgColor: 'bg-orange-100' },
    { title: 'Revenue', value: '0 USD', change: '0% Up', mtd: '0 USD', icon: <BanknotesIcon className="h-6 w-6 text-green-600"/>, iconBgColor: 'bg-green-100' },
    { title: 'Payout', value: '0 USD', change: '0% Up', mtd: '0 USD', icon: <CreditCardIcon className="h-6 w-6 text-purple-600"/>, iconBgColor: 'bg-purple-100' },
    { title: 'Profit', value: '0 USD', change: '0% Up', mtd: '0 USD', icon: <CurrencyDollarIcon className="h-6 w-6 text-indigo-600"/>, iconBgColor: 'bg-indigo-100' },
  ];

  // Dummy data for performance chart
  const performanceData = [
    { name: 'Day 1', Clicks: 0, Conversions: 0 },
    { name: 'Day 2', Clicks: 0, Conversions: 0 },
    { name: 'Day 3', Clicks: 0, Conversions: 0 },
    { name: 'Day 4', Clicks: 0, Conversions: 0 },
    { name: 'Day 5', Clicks: 0, Conversions: 0 },
  ];
  
  // Dummy data for affiliates chart
  const topAffiliatesData = [
      // When you have data, it will look like this:
      // { name: 'Affiliate A', value: 400 },
      // { name: 'Affiliate B', value: 300 },
  ];
  
  // Dummy data for the main table (empty as in the screenshot)
  const tableData = [];


  return (
    <div className="space-y-6">
      {/* ✅ FIXED Top Stat Cards with Flexbox */}
      <div className="flex flex-wrap gap-4"> 
        {statsData.map((stat) => (
          // Each card will grow and have a minimum width
          <div key={stat.title} className="flex-1 min-w-[200px]">
            <StatCard
              title={stat.title}
              value={stat.value}
              change={stat.change}
              mtd={stat.mtd}
              icon={stat.icon}
              iconBgColor={stat.iconBgColor}
            />
          </div>
        ))}
      </div>
      {/* Main content area: Charts and right sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left side */}
        <div className="lg:col-span-2 space-y-6">
            <PerformanceChart data={performanceData} />
        </div>
        
        {/* Right side */}
        <div className="space-y-6">
            <TopAffiliatesChart data={topAffiliatesData} total={0} />
            {/* You can add other right-side panels here like Demo, KnowledgeBase etc. */}
        </div>
      </div>
      
      {/* Bottom Data Table */}
      <DataTable data={tableData} />
    </div>
  );
};

export default Dashboard;
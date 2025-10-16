const StatCard = ({ title, value, change, mtd, icon, iconBgColor }) => {
  return (
     <div className="bg-white p-4 rounded-lg shadow-sm flex items-start w-full">
      <div className={`rounded-full p-3 ${iconBgColor}`}>
        {icon}
      </div>
      {/* ✅ Added flex-1 to make the text container fill remaining space */}
      <div className="ml-4 flex-1"> 
        <p className="text-sm text-gray-500 truncate">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
        <div className="text-xs text-gray-400 mt-1 whitespace-nowrap">
          <span className="text-green-500">{change}</span>
          <span> | MTD: {mtd}</span>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
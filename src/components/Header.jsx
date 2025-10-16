import { BellIcon, ChevronDownIcon, Bars3Icon } from '@heroicons/react/24/outline';

const Header = ({ toggleSidebar }) => {
  return (
    <header className="flex items-center justify-between bg-white p-4 border-b">
      {/* Left Side */}
      <div className="flex items-center space-x-2 md:space-x-4">
        <button 
          onClick={toggleSidebar} 
          className="p-1 rounded-full text-gray-500 hover:bg-gray-100 focus:outline-none"
        >
          <Bars3Icon className="h-6 w-6" />
        </button>
        <div>
          <h1 className="text-lg md:text-xl font-semibold text-gray-800">Dashboard</h1>
          {/* ✅ Hide "Welcome back..." on small screens */}
          <p className="hidden md:block text-sm text-gray-500">Welcome back, Simran</p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center space-x-2 md:space-x-4">
        {/* ✅ Hide the "Trial Left" button on the smallest screens */}
        <div className="hidden sm:block bg-blue-100 text-blue-700 text-sm font-semibold px-3 py-1 rounded-full">
          Trial Left: 12 Days
        </div>
        <button className="relative">
          <BellIcon className="h-6 w-6 text-gray-500" />
          <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="flex items-center space-x-2">
          <img
            className="h-9 w-9 rounded-full"
            src="https://via.placeholder.com/150"
            alt="User avatar"
          />
          {/* ✅ Hide the user's name and role on small screens */}
          <div className="hidden md:block">
            <div className="font-semibold text-sm">Simran</div>
            <div className="text-xs text-gray-500">Basic Report</div>
          </div>
          <ChevronDownIcon className="h-4 w-4 text-gray-500" />
        </div>
      </div>
    </header>
  );
};

export default Header;
import { useState } from 'react'; // Step 1: useState import karein
import { NavLink } from 'react-router-dom';
import { 
  HomeIcon, 
  PresentationChartBarIcon, 
  UserGroupIcon, 
  ChartPieIcon, 
  Cog6ToothIcon,
  ChevronDownIcon // Dropdown arrow ke liye icon
} from '@heroicons/react/24/outline';

const Sidebar = ({ isCollapsed }) => {
  // Step 2: Open submenu ko track karne ke liye state banayein
  const [openMenu, setOpenMenu] = useState('');

  // Step 3: Menu data structure ko update karein jismein submenu (children) ho
  const menu = [
    { name: 'Dashboard', path: '/', icon: <HomeIcon className="h-6 w-6" /> },
    { 
      name: 'Offers', 
      icon: <PresentationChartBarIcon className="h-6 w-6" />,
      // Iske paas ab children hain, isliye iska apna path nahi hoga
      children: [
        // Aapke request ke hisab se "Create Offer" ab "/campaigns" par jayega
        { name: 'Create Offer', path: '/campaigns' },
         { name: 'Offer Live', path: '/offers/live' },
        { name: 'Offer Approve', path: '/offers/approve' },
         { name: 'Smart Offer', path: '/offers/smart_offer' },
      ] 
    },
    { name: 'Affiliates', path: '/affiliates', icon: <UserGroupIcon className="h-6 w-6" /> },
    { name: 'Reports', path: '/reports', icon: <ChartPieIcon className="h-6 w-6" /> },
    { name: 'Settings', path: '/settings', icon: <Cog6ToothIcon className="h-6 w-6" /> },
  ];

  // Click handle karne ke liye function
  const handleMenuClick = (name) => {
    // Agar pehle se open hai to close karo, warna open karo
    setOpenMenu(openMenu === name ? '' : name);
  };

  return (
    <aside 
      className={`bg-white shadow-lg h-full transition-[width] duration-300 ease-in-out ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className={`p-6 font-bold text-xl border-b text-center ${isCollapsed ? 'py-4' : ''}`}>
        {isCollapsed ? 'C24' : 'Click24'}
      </div>
      <nav className="mt-6">
        {menu.map((item) => (
          // Step 4: Yahan par logic add karein
          item.children ? (
            // Agar item ke paas children hain, to ek button aur submenu render karein
            <div key={item.name} className="px-3">
              <button
                onClick={() => handleMenuClick(item.name)}
                className="w-full flex items-center justify-between py-3 px-4 rounded hover:bg-gray-200"
              >
                <div className="flex items-center">
                  {item.icon}
                  {!isCollapsed && <span className="ml-4 font-medium">{item.name}</span>}
                </div>
                {!isCollapsed && (
                  <ChevronDownIcon 
                    className={`h-5 w-5 transition-transform duration-200 ${openMenu === item.name ? 'rotate-180' : ''}`} 
                  />
                )}
              </button>
              {/* Submenu ko conditionally render karein */}
              {!isCollapsed && openMenu === item.name && (
                <div className="pl-8 pt-2">
                  {item.children.map((child) => (
                    <NavLink
                      key={child.name}
                      to={child.path}
                      className={({ isActive }) => 
                        `block py-2 text-sm rounded hover:bg-gray-200 px-4 ${isActive ? 'bg-gray-200 font-semibold' : ''}`
                      }
                    >
                      {child.name}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          ) : (
            // Agar children nahi hain, to normal NavLink render karein
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center py-3 my-1 mx-3 rounded transition-colors duration-200 hover:bg-gray-200 ${
                  isActive ? 'bg-gray-200 font-semibold' : ''
                } ${isCollapsed ? 'justify-center' : 'px-4'}`
              }
              title={isCollapsed ? item.name : ''}
            >
              {item.icon}
              {!isCollapsed && <span className="ml-4">{item.name}</span>}
            </NavLink>
          )
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
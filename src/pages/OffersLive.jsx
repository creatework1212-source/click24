import { useState } from 'react';
// ✅ STEP 1: ArrowUpTrayIcon ko yahan import karein
import { PlusIcon, CalendarDaysIcon, Bars3BottomLeftIcon, ArrowUpOnSquareIcon, EnvelopeIcon, MagnifyingGlassIcon, FunnelIcon, ArrowUpTrayIcon } from '@heroicons/react/24/outline';

// Dummy data array for the offers table. You can replace this with an API call.
const dummyOffers = [
  {
    id: 1,
    logo: 'https://placehold.co/32x32/E9E9E9/949494?text=LOGO',
    name: 'Crypto App Download',
    offerId: '1025',
    targetGeo: 'USA, UK, CAN',
    revenue: '$5.00',
    payout: '$4.00',
    status: 'Active',
  },
  {
    id: 2,
    logo: 'https://placehold.co/32x32/E9E9E9/949494?text=LOGO',
    name: 'VPN Service - 1 Month Trial',
    offerId: '1026',
    targetGeo: 'Worldwide',
    revenue: '$1.50',
    payout: '$1.00',
    status: 'Paused',
  },
  {
    id: 3,
    logo: 'https://placehold.co/32x32/E9E9E9/949494?text=LOGO',
    name: 'Mobile Game - Level 5',
    offerId: '1027',
    targetGeo: 'IND, BRA',
    revenue: '$0.80',
    payout: '$0.50',
    status: 'Active',
  },
];

const OffersLive = () => {
  const [offers, setOffers] = useState(dummyOffers);
  const [searchTerm, setSearchTerm] = useState('');

  // Filtered offers based on search term
  const filteredOffers = offers.filter(offer =>
    offer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    offer.offerId.includes(searchTerm)
  );
  
  // ✅ STEP 2: 'Import' button ke liye icon ab yahan define hai
  const actionButtons = [
    { label: 'Create Offer', icon: <PlusIcon className="w-4 h-4" /> },
    { label: 'Events', icon: <CalendarDaysIcon className="w-4 h-4" /> },
    { label: 'Categories', icon: <Bars3BottomLeftIcon className="w-4 h-4" /> },
    { label: 'Top Offers', icon: <ArrowUpOnSquareIcon className="w-4 h-4" /> },
    { label: 'Offer Mailer', icon: <EnvelopeIcon className="w-4 h-4" /> },
    { label: 'Import', icon: <ArrowUpTrayIcon className="w-4 h-4" /> },
  ];

  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
        <h2 className="text-xl font-semibold text-gray-800">Offers</h2>
      </div>

      {/* Filter and Action Buttons */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
        <div className="flex flex-wrap gap-2">
          {actionButtons.map(button => (
            <button key={button.label} className="flex items-center gap-2 bg-gray-200 text-gray-700 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-300">
              {button.icon}
              {button.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative w-full">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border rounded-md p-2 pl-10 w-full"
            />
          </div>
          <select className="border rounded-md p-2 text-sm">
            <option>20</option>
            <option>50</option>
            <option>100</option>
          </select>
          <button className="p-2 border rounded-md hover:bg-gray-100">
            <FunnelIcon className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Offers Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-600">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50">
            <tr>
              <th className="px-6 py-3">Action</th>
              <th className="px-6 py-3">Logo</th>
              <th className="px-6 py-3">Offer</th>
              <th className="px-6 py-3">Target/Geo</th>
              <th className="px-6 py-3">Revenue</th>
              <th className="px-6 py-3">Payout</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Options</th>
            </tr>
          </thead>
          <tbody>
            {filteredOffers.length > 0 ? (
              filteredOffers.map(offer => (
                <tr key={offer.id} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <select className="border rounded-md p-1 text-xs">
                      <option>Action</option>
                      <option>Edit</option>
                      <option>Delete</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <img src={offer.logo} alt="logo" className="w-8 h-8 rounded-full" />
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">
                    <div>{offer.name}</div>
                    <div className="text-xs text-gray-500">ID: {offer.offerId}</div>
                  </td>
                  <td className="px-6 py-4">{offer.targetGeo}</td>
                  <td className="px-6 py-4">{offer.revenue}</td>
                  <td className="px-6 py-4">{offer.payout}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      offer.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {offer.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">...</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="text-center py-10 text-gray-500">
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OffersLive;


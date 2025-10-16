import { useState } from 'react';
import { PlusIcon, CalendarDaysIcon, Bars3BottomLeftIcon, ArrowUpOnSquareIcon, EnvelopeIcon, MagnifyingGlassIcon, FunnelIcon, ArrowUpTrayIcon, EllipsisVerticalIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

// Dummy data for offers pending approval.
const dummyPendingOffers = [
  {
    id: 1,
    logo: 'https://placehold.co/32x32/EAEAEA/A0A0A0?text=LOGO',
    name: 'New Shopping App - Sign Up',
    offerId: '21816084',
    targetGeo: 'All Countries',
    revenue: '0 AED',
    payout: '0 AED',
    status: 'Pending',
  },
  {
    id: 2,
    logo: 'https://placehold.co/32x32/EAEAEA/A0A0A0?text=LOGO',
    name: 'Smart Offer 28789',
    offerId: '21815817',
    targetGeo: 'All Countries',
    revenue: '0 USD',
    payout: '0 USD',
    status: 'Pending',
  },
];

const OffersApprove = () => {
  const [offers, setOffers] = useState(dummyPendingOffers);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOffers, setSelectedOffers] = useState([]);

  // Filtered offers based on search term
  const filteredOffers = offers.filter(offer =>
    offer.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Handle selecting all offers
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedOffers(filteredOffers.map(offer => offer.id));
    } else {
      setSelectedOffers([]);
    }
  };

  // Handle selecting a single offer
  const handleSelectOne = (e, id) => {
    if (e.target.checked) {
      setSelectedOffers([...selectedOffers, id]);
    } else {
      setSelectedOffers(selectedOffers.filter(offerId => offerId !== id));
    }
  };
  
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
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Offers Approve</h2>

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
              type="text" placeholder="Search..." value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border rounded-md p-2 pl-10 w-full"
            />
          </div>
          <select className="border rounded-md p-2 text-sm"><option>20</option></select>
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
              <th className="px-6 py-3">
                <input 
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={selectedOffers.length === filteredOffers.length && filteredOffers.length > 0}
                />
              </th>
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
                     <input 
                       type="checkbox"
                       onChange={(e) => handleSelectOne(e, offer.id)}
                       checked={selectedOffers.includes(offer.id)}
                     />
                  </td>
                  <td className="px-6 py-4">
                    <select className="border rounded-md p-1 text-xs">
                      <option>Action</option>
                      <option>Approve</option>
                      <option>Reject</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <img src={offer.logo} alt="logo" className="w-8 h-8 rounded-sm bg-gray-100" />
                  </td>
                  <td className="px-6 py-4 font-medium text-blue-600 hover:underline cursor-pointer">
                    <div>{offer.offerId} - {offer.name}</div>
                  </td>
                  <td className="px-6 py-4 flex items-center gap-2">
                    <CheckCircleIcon className="w-5 h-5 text-green-500"/>
                    {offer.targetGeo}
                  </td>
                  <td className="px-6 py-4">{offer.revenue}</td>
                  <td className="px-6 py-4">{offer.payout}</td>
                  <td className="px-6 py-4">
                    <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                      {offer.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-gray-500 hover:text-gray-700">
                      <EllipsisVerticalIcon className="w-5 h-5"/>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="text-center py-10 text-gray-500">
                  No offers pending approval.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OffersApprove;

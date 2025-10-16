import { useState } from 'react';
import { PlusIcon, MagnifyingGlassIcon, ChevronDownIcon, EllipsisHorizontalIcon } from '@heroicons/react/24/outline';

// Dummy data for the smart offers. You can replace this with data from your API.
const smartOffersData = [
  {
    id: 1,
    title: '21816249 - Smart Offer 28790',
    targetGeo: 'All Countries',
    sorting: 'Random',
    childOffers: ['Select Offer', 'Select Offer', 'Select Offer'],
  },
  {
    id: 2,
    title: '21816248 - Smart Offer 28768',
    targetGeo: 'All Countries',
    sorting: 'Random',
    childOffers: ['Select Offer', 'Select Offer'],
  },
  {
    id: 3,
    title: '21816247 - Smart Offer 28745',
    targetGeo: 'All Countries',
    sorting: 'Random',
    childOffers: ['Select Offer'],
  },
    {
    id: 4,
    title: '21815817 - Smart Offer 28789',
    targetGeo: 'All Countries',
    sorting: 'Random',
    childOffers: ['Select Offer', 'Select Offer', 'Select Offer'],
  },
];

// Reusable component for each smart offer card
const SmartOfferCard = ({ offer }) => {
  // State to manage child offers for each card individually
  const [childOffers, setChildOffers] = useState(offer.childOffers);

  const handleAddMore = () => {
    setChildOffers([...childOffers, 'Select Offer']);
  };

  return (
    <div className="bg-white border rounded-lg shadow-sm p-4 sm:p-6 mb-6">
      <div className="flex justify-between items-center border-b pb-4 mb-4">
        <h3 className="font-semibold text-gray-800">{offer.title}</h3>
        <button className="flex items-center gap-2 border rounded-md px-3 py-1 text-sm">
          <EllipsisHorizontalIcon className="w-4 h-4" /> Options
        </button>
      </div>
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <label className="text-sm font-medium text-gray-600">Target Geo</label>
          <div className="sm:col-span-2">
            <input type="text" defaultValue={offer.targetGeo} className="w-full border rounded-md p-2 text-sm" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <label className="text-sm font-medium text-gray-600">Sorting</label>
          <div className="sm:col-span-2">
             <select defaultValue={offer.sorting} className="w-full border rounded-md p-2 text-sm">
                <option>Random</option>
                <option>Sequential</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
          <label className="text-sm font-medium text-gray-600 pt-2">Child Offers</label>
          <div className="sm:col-span-2 space-y-2">
            {childOffers.map((child, index) => (
              <select key={index} className="w-full border rounded-md p-2 text-sm">
                <option>{child}</option>
              </select>
            ))}
            <button onClick={handleAddMore} className="bg-gray-200 text-gray-700 px-3 py-1 rounded-md text-xs font-medium hover:bg-gray-300">
              + Add More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


// Main component for the Smart Offers page
const SmartOffers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredOffers = smartOffersData.filter(offer => 
    offer.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 bg-gray-50 min-h-full">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Smart Offers</h2>
      
      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4 p-4 bg-white rounded-lg border">
        <div className="flex flex-wrap items-center gap-2">
          <button className="bg-blue-600 text-white flex items-center gap-2 px-3 py-2 rounded-md text-sm">
            <PlusIcon className="w-4 h-4"/> New Smart Offer
          </button>
           <button className="border rounded-md px-3 py-2 text-sm">Select Offer</button>
           <button className="border rounded-md px-3 py-2 text-sm">Enable Capping Offer</button>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
           <div className="relative w-full md:w-auto">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border rounded-md p-2 pl-10 w-full"
            />
          </div>
           <div className="flex items-center gap-1">
            <label className="text-sm">Show</label>
            <select className="border rounded-md p-2 text-sm">
                <option>20</option>
                <option>50</option>
            </select>
           </div>
        </div>
      </div>

      {/* List of Smart Offer Cards */}
      <div>
        {filteredOffers.map(offer => (
          <SmartOfferCard key={offer.id} offer={offer} />
        ))}
      </div>
      
      {/* Pagination */}
      <div className="flex justify-between items-center mt-6 text-sm text-gray-600">
        <p>Showing 1 to {filteredOffers.length} of {filteredOffers.length} entries</p>
        <div className="flex items-center">
            <button className="border rounded-l-md px-3 py-1 bg-blue-500 text-white">1</button>
            <button className="border-t border-b px-3 py-1 hover:bg-gray-100">2</button>
            <button className="border rounded-r-md px-3 py-1 hover:bg-gray-100">&raquo;</button>
        </div>
      </div>
    </div>
  );
};

export default SmartOffers;

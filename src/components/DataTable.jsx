const DataTable = ({ data }) => {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm">
      {/* ✅ Responsive Header: Stacks on mobile, row on desktop */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-4">
        <div>
          <label className="text-sm text-gray-600">Show </label>
          <select className="border rounded-md p-1 text-sm">
            <option>10</option>
            <option>25</option>
            <option>50</option>
          </select>
          <label className="text-sm text-gray-600"> entries</label>
        </div>
        <div className="flex items-center">
          <label className="text-sm text-gray-600 mr-2">Search:</label>
          <input type="text" className="border rounded-md p-1 w-full md:w-auto" />
        </div>
      </div>

      {/* ✅ Responsive Table: No more horizontal scroll on mobile */}
      <div className="overflow-hidden">
        <table className="w-full text-sm text-left text-gray-500">
          {/* Hide the header on mobile, it will be replaced by data-labels */}
          <thead className="hidden md:table-header-group text-xs text-gray-700 uppercase bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3">OfferID</th>
              <th scope="col" className="px-6 py-3">Gross Impressions</th>
              <th scope="col" className="px-6 py-3">Gross Clicks</th>
              <th scope="col" className="px-6 py-3">Conversions</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr className="bg-white border-b">
                <td colSpan="4" className="px-6 py-4 text-center">
                  No data available in table
                </td>
              </tr>
            ) : (
              data.map((item) => (
                // On mobile, each row becomes a block with a border
                <tr key={item.id} className="block md:table-row bg-white border-b mb-4 md:mb-0">
                  {/* Each cell becomes a block with its label shown before the content */}
                  <td className="block md:table-cell px-6 py-3 md:py-4 border-b md:border-none" data-label="OfferID">{item.offerId}</td>
                  <td className="block md:table-cell px-6 py-3 md:py-4 border-b md:border-none" data-label="Gross Impressions">{item.impressions}</td>
                  <td className="block md:table-cell px-6 py-3 md:py-4 border-b md:border-none" data-label="Gross Clicks">{item.clicks}</td>
                  <td className="block md:table-cell px-6 py-3 md:py-4" data-label="Conversions">{item.conversions}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end items-center mt-4">
        <button className="px-3 py-1 text-sm border rounded-md">Previous</button>
        <button className="px-3 py-1 text-sm border rounded-md ml-2">Next</button>
      </div>
    </div>
  );
};

export default DataTable;
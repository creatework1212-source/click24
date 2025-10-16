import { InformationCircleIcon } from '@heroicons/react/24/outline';

// Ek common input wrapper component code ko saaf rakhega
const InputField = ({ label, children }) => (
  <div className="w-full">
    <label className="block text-sm font-medium text-gray-600 mb-1">{label}</label>
    {children}
  </div>
);

const Step1_General = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField label="Offer Type">
          <select className="w-full border rounded-md p-2">
            <option>General</option>
          </select>
        </InputField>

        <InputField label="Offer Name">
          <input type="text" className="w-full border rounded-md p-2" />
        </InputField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <InputField label="Advertiser">
          <select className="w-full border rounded-md p-2">
            <option>Select Advertiser</option>
          </select>
        </InputField>

        <div className="flex items-end gap-4">
          <InputField label="Offer Category">
            <select className="w-full border rounded-md p-2">
              <option>Select Category</option>
            </select>
          </InputField>
          <button className="bg-gray-200 p-2 rounded-md whitespace-nowrap">+ Create</button>
        </div>
      </div>
      
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <InputField label="AppID">
          <input type="text" className="w-full border rounded-md p-2" />
        </InputField>
         <InputField label="External Offer ID">
          <input type="text" className="w-full border rounded-md p-2" />
        </InputField>
      </div>

      <InputField label="Offer URL">
        <textarea rows="3" className="w-full border rounded-md p-2"></textarea>
      </InputField>
      
      {/* Schedule and other fields can be added similarly */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
        <InputField label="Schedule Start">
          <input type="datetime-local" className="w-full border rounded-md p-2" defaultValue="2025-10-15T11:03" />
        </InputField>
        <InputField label="Schedule End">
          <input type="datetime-local" className="w-full border rounded-md p-2" defaultValue="2027-10-15T11:03" />
        </InputField>
        <InputField label="Status">
          <select className="w-full border rounded-md p-2">
            <option>Approve</option>
            <option>Pending</option>
            <option>Rejected</option>
          </select>
        </InputField>
         <div className="flex items-center">
            <input type="checkbox" id="alertAffiliates" className="h-4 w-4 rounded" />
            <label htmlFor="alertAffiliates" className="ml-2 text-sm text-gray-600">Alert to Affiliates</label>
         </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">Offer Description</label>
        {/* Note: A real rich text editor would require a library like 'react-quill' or 'draft-js' */}
        <div className="border rounded-md">
          <div className="p-2 border-b bg-gray-50 text-sm">
            {/* Placeholder for rich text editor controls */}
            Controls: B, I, U, S...
          </div>
          <textarea rows="6" className="w-full p-2 border-0 focus:ring-0"></textarea>
        </div>
      </div>
    </div>
  );
};

export default Step1_General;
import { useState } from 'react';
import { 
  UserIcon, 
  AdjustmentsHorizontalIcon, 
  PhotoIcon, 
  UsersIcon,
  PlusIcon,
  TrashIcon,
  PencilIcon,
  ArrowUpTrayIcon,
  DocumentDuplicateIcon
} from '@heroicons/react/24/outline';

// ===================================================================================
// ## STEPPER COMPONENT
// ===================================================================================
const Stepper = ({ currentStep }) => {
  const steps = [
    { number: 1, title: 'GENERAL', icon: <UserIcon className="w-5 h-5" /> },
    { number: 2, title: 'TARGETING', icon: <AdjustmentsHorizontalIcon className="w-5 h-5" /> },
    { number: 3, title: 'CREATIVES', icon: <PhotoIcon className="w-5 h-5" /> },
    { number: 4, title: 'AFFILIATES', icon: <UsersIcon className="w-5 h-5" /> },
  ];

  return (
    <div className="flex items-center border rounded-md p-2 overflow-x-auto">
      {steps.map((step, index) => (
        <div key={step.number} className="flex items-center flex-shrink-0">
          <div
            className={`flex items-center gap-2 p-2 rounded-md ${
              currentStep === step.number ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-500'
            }`}
          >
            {step.icon}
            <span className="hidden sm:inline">{step.title} - STEP {step.number}</span>
          </div>
          {index < steps.length - 1 && (
            <div className="h-px bg-gray-300 w-4 sm:w-8 mx-2"></div>
          )}
        </div>
      ))}
    </div>
  );
};


// ===================================================================================
// ## STEP COMPONENTS
// ✅ All step components are now defined outside the main Campaigns component.
// ===================================================================================
const InputField = ({ label, children }) => (
  <div className="w-full">
    <label className="block text-sm font-medium text-gray-600 mb-1">{label}</label>
    {children}
  </div>
);

// --- Step 1: General Information ---
const Step1_General = ({ formData, handleInputChange }) => {
  return (
    <div className="space-y-6">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField label="Offer Type">
          <select name="offerType" value={formData.offerType} onChange={handleInputChange} className="w-full border rounded-md p-2">
            <option>General</option>
            <option>Specific</option>
          </select>
        </InputField>
        <InputField label="Offer Name">
          <input type="text" name="offerName" value={formData.offerName} onChange={handleInputChange} className="w-full border rounded-md p-2" placeholder="Enter offer name"/>
        </InputField>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField label="Advertiser">
          <select name="advertiser" value={formData.advertiser} onChange={handleInputChange} className="w-full border rounded-md p-2">
            <option value="">Select Advertiser</option>
            <option value="adv1">Advertiser A</option>
          </select>
        </InputField>
        <div className="flex items-end gap-4">
          <InputField label="Offer Category">
            <select name="offerCategory" value={formData.offerCategory} onChange={handleInputChange} className="w-full border rounded-md p-2">
              <option value="">Select Category</option>
              <option value="cat1">Gaming</option>
            </select>
          </InputField>
          <button className="bg-gray-200 p-2 rounded-md whitespace-nowrap">+ Create</button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField label="AppID">
          <input type="text" name="appId" value={formData.appId} onChange={handleInputChange} className="w-full border rounded-md p-2"/>
        </InputField>
        <InputField label="External Offer ID">
          <input type="text" name="externalOfferId" value={formData.externalOfferId} onChange={handleInputChange} className="w-full border rounded-md p-2"/>
        </InputField>
      </div>
      <InputField label="Offer URL">
        <textarea rows="3" name="offerUrl" value={formData.offerUrl} onChange={handleInputChange} className="w-full border rounded-md p-2" placeholder="http://example.com?click_id={click_id}"></textarea>
      </InputField>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
        <InputField label="Schedule Start">
          <input type="datetime-local" name="scheduleStart" value={formData.scheduleStart} onChange={handleInputChange} className="w-full border rounded-md p-2"/>
        </InputField>
        <InputField label="Schedule End">
          <input type="datetime-local" name="scheduleEnd" value={formData.scheduleEnd} onChange={handleInputChange} className="w-full border rounded-md p-2"/>
        </InputField>
        <InputField label="Status">
          <select name="status" value={formData.status} onChange={handleInputChange} className="w-full border rounded-md p-2">
            <option>Approve</option>
            <option>Pending</option>
            <option>Rejected</option>
          </select>
        </InputField>
        <div className="flex items-center">
          <input type="checkbox" id="alertAffiliates" name="alertAffiliates" checked={formData.alertAffiliates} onChange={handleInputChange} className="h-4 w-4 rounded"/>
          <label htmlFor="alertAffiliates" className="ml-2 text-sm text-gray-600">Alert to Affiliates</label>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">Offer Description</label>
        <div className="border rounded-md">
          <div className="p-2 border-b bg-gray-50 text-sm text-gray-500">Rich Text Editor Controls</div>
          <textarea rows="6" name="description" value={formData.description} onChange={handleInputChange} className="w-full p-2 border-0 focus:ring-0"></textarea>
        </div>
      </div>
    </div>
  );
};

// --- Step 2: Targeting ---
const Step2_Targeting = ({ rules, onAddRule, onDeleteRule }) => {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [currentRule, setCurrentRule] = useState({
    ruleName: '', country: '', os: '', browser: '', deviceType: '', isp: '',
    visibility: 'Show', enabled: true,
  });

  const handleLocalInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentRule(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveRule = (e) => {
    e.preventDefault();
    onAddRule(currentRule);
    setIsFormVisible(false);
    setCurrentRule({
      ruleName: '', country: '', os: '', browser: '', deviceType: '', isp: '',
      visibility: 'Show', enabled: true,
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">Targeting Rules</h3>
        <button onClick={() => setIsFormVisible(true)} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md flex items-center gap-2">
          <PlusIcon className="w-5 h-5" /> Add Rule
        </button>
      </div>
      {isFormVisible && (
        <form onSubmit={handleSaveRule} className="p-6 border rounded-lg bg-gray-50 space-y-6 mb-6">
          <h4 className="text-md font-semibold border-b pb-2">Create Target Rule</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 items-center">
            <label className="text-sm font-medium">Rule Name</label>
            <input type="text" name="ruleName" value={currentRule.ruleName} onChange={handleLocalInputChange} className="md:col-span-2 w-full border rounded-md p-2" required/>
          </div>
          <div className="space-y-3">
            {['Country', 'OS', 'Browser', 'Device Type', 'ISP'].map(field => (
              <div key={field} className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
                <label className="text-sm font-medium">{field}</label>
                <div className="md:col-span-2 flex items-center gap-2">
                  <select className="border rounded-md p-2 w-1/3"><option>is equal</option></select>
                  <input type="text" name={field.toLowerCase().replace(' ', '')} value={currentRule[field.toLowerCase().replace(' ', '')]} onChange={handleLocalInputChange} className="w-2/3 border rounded-md p-2" placeholder={`Select ${field}`}/>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-4 border-t pt-4">
            <button type="button" onClick={() => setIsFormVisible(false)} className="bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-md">Cancel</button>
            <button type="submit" className="bg-green-600 text-white font-semibold py-2 px-4 rounded-md">Submit</button>
          </div>
        </form>
      )}
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-600 uppercase">
            <tr>
              <th className="px-6 py-3">Rule Name</th><th className="px-6 py-3">Country</th>
              <th className="px-6 py-3">OS</th><th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rules.length === 0 ? (
              <tr><td colSpan="5" className="text-center py-8 text-gray-500">No targeting rules added.</td></tr>
            ) : (
              rules.map(rule => (
                <tr key={rule.id} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{rule.ruleName}</td>
                  <td className="px-6 py-4">{rule.country || 'Any'}</td>
                  <td className="px-6 py-4">{rule.os || 'Any'}</td>
                  <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${rule.enabled ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{rule.enabled ? 'Enabled' : 'Disabled'}</span></td>
                  <td className="px-6 py-4 flex items-center gap-4">
                    <button className="text-blue-600"><PencilIcon className="w-5 h-5"/></button>
                    <button onClick={() => onDeleteRule(rule.id)} className="text-red-600"><TrashIcon className="w-5 h-5"/></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// --- Step 3: Creatives ---
const Step3_Creatives = ({ creatives, onAddCreative }) => {
  const [creativeType, setCreativeType] = useState('');

  const renderUploadForm = () => {
    switch (creativeType) {
      case 'image':
        return (
          <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 text-center">
            <ArrowUpTrayIcon className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-2 text-sm text-gray-600">Drag & drop your image banner or click to upload.</p>
            <input type="file" className="hidden" />
            <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md text-sm">Browse Files</button>
          </div>
        );
      case 'html':
      case 'zip':
        return (
          <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 text-center">
            <DocumentDuplicateIcon className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-2 text-sm text-gray-600">Upload your {creativeType.toUpperCase()} file.</p>
            <input type="file" className="hidden" />
             <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md text-sm">Browse Files</button>
          </div>
        );
      case 'link':
      case 'video':
        return (
          <InputField label={`${creativeType.charAt(0).toUpperCase() + creativeType.slice(1)} URL`}>
            <input type="text" className="w-full border rounded-md p-2" placeholder={`Enter ${creativeType} URL`} />
          </InputField>
        );
      default:
        return null;
    }
  };
  
  return (
    <div>
       <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <div className="w-full sm:max-w-xs">
           <InputField label="Upload">
            <select 
              value={creativeType}
              onChange={(e) => setCreativeType(e.target.value)}
              className="w-full border rounded-md p-2"
            >
              <option value="">Choose Creatives</option>
              <option value="image">Image Banner</option>
              <option value="html">HTML</option>
              <option value="zip">ZIP File</option>
              <option value="link">Link</option>
              <option value="video">Video</option>
            </select>
          </InputField>
        </div>
         <button className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md whitespace-nowrap self-end">
           Next: Assign Affiliate
        </button>
      </div>
      
      {creativeType && <div className="mb-6">{renderUploadForm()}</div>}

      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-sm text-left">
           <thead className="bg-gray-100 text-gray-600 uppercase">
             <tr>
               {['CreativeID', 'OfferID', 'Title', 'Dimensions', 'Size', 'Preview', 'Action'].map(head => <th key={head} className="px-6 py-3">{head}</th>)}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan="7" className="text-center py-8 text-gray-500">No creatives uploaded yet.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

// --- Step 4: Affiliates ---
const Step4_Affiliates = ({ affiliates, onToggleAffiliate }) => {
  const stats = [
    { label: 'All Affiliates', count: affiliates.length, color: 'green' },
    { label: 'Pending', count: affiliates.filter(a => a.status === 'pending').length, color: 'yellow' },
    { label: 'Approved', count: affiliates.filter(a => a.status === 'approved').length, color: 'blue' },
    { label: 'Rejected', count: affiliates.filter(a => a.status === 'rejected').length, color: 'red' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white p-4 rounded-lg shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
          <h4 className="font-semibold">Manage Affiliates</h4>
          <input type="text" placeholder="Search..." className="border rounded-md p-2 text-sm w-full sm:w-1/3"/>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left">OfferID</th>
                <th className="px-4 py-2 text-left">Affiliate</th>
                <th className="px-4 py-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {affiliates.map(affiliate => (
                <tr key={affiliate.id} className="border-b">
                  <td className="px-4 py-3">{affiliate.offerId}</td>
                  <td className="px-4 py-3">{affiliate.name}</td>
                  <td className="px-4 py-3">
                    {affiliate.status === 'pending' ? (
                      <div className="flex flex-col sm:flex-row gap-2">
                        <button onClick={() => onToggleAffiliate(affiliate.id, 'approved')} className="bg-blue-500 text-white px-3 py-1 text-xs rounded">Assign Offer</button>
                        <button onClick={() => onToggleAffiliate(affiliate.id, 'rejected')} className="bg-red-500 text-white px-3 py-1 text-xs rounded">Reject</button>
                      </div>
                    ) : (
                       <span className={`text-xs font-semibold ${affiliate.status === 'approved' ? 'text-green-600' : 'text-red-600'}`}>
                        {affiliate.status.charAt(0).toUpperCase() + affiliate.status.slice(1)}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-purple-50 p-4 rounded-lg text-center">
            <h4 className="font-semibold text-purple-800">Affiliate Tracking URL</h4>
            <p className="text-sm text-purple-600 mt-1">Share Affiliate Tracking URL</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm space-y-3">
          {stats.map(stat => (
            <div key={stat.label} className="flex justify-between items-center p-2 rounded-md bg-gray-50">
              <span className="font-medium text-gray-700">{stat.label}</span>
              <span className={`font-bold text-teal-600`}>{stat.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


// ===================================================================================
// ## MAIN CAMPAIGNS COMPONENT
// ===================================================================================
const Campaigns = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const [formData, setFormData] = useState({
    offerType: 'General', offerName: '', advertiser: '', offerCategory: '',
    appId: '', externalOfferId: '', offerUrl: '',
    scheduleStart: '2025-10-15T11:03', scheduleEnd: '2027-10-15T11:03',
    status: 'Approve', alertAffiliates: false, description: '',
    targetingRules: [], 
    creatives: [],
    affiliates: [
      { id: 1, offerId: '21816084', name: '707639 - test affiliate', status: 'pending' },
      { id: 2, offerId: '21816085', name: '707640 - another affiliate', status: 'approved' },
    ],
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleAddRule = (newRule) => {
    setFormData(prev => ({ ...prev, targetingRules: [...prev.targetingRules, { ...newRule, id: Date.now() }] }));
  };

  const handleDeleteRule = (ruleId) => {
    setFormData(prev => ({ ...prev, targetingRules: prev.targetingRules.filter(r => r.id !== ruleId) }));
  };

  const handleToggleAffiliate = (affiliateId, newStatus) => {
    setFormData(prev => ({
      ...prev,
      affiliates: prev.affiliates.map(aff => 
        aff.id === affiliateId ? { ...aff, status: newStatus } : aff
      )
    }));
  };

  const handleNext = () => {
    if (currentStep === totalSteps) {
      console.log('Final Form Data:', formData);
      alert('Offer created successfully!');
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1_General formData={formData} handleInputChange={handleInputChange} />;
      case 2:
        return <Step2_Targeting rules={formData.targetingRules} onAddRule={handleAddRule} onDeleteRule={handleDeleteRule}/>;
      case 3:
        return <Step3_Creatives creatives={formData.creatives} />;
      case 4:
        return <Step4_Affiliates affiliates={formData.affiliates} onToggleAffiliate={handleToggleAffiliate} />;
      default:
        return <Step1_General formData={formData} handleInputChange={handleInputChange} />;
    }
  };

  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm">
      <h2 className="text-xl font-semibold mb-4">Create Offer</h2>
      <Stepper currentStep={currentStep} />
      <div className="mt-8">{renderStep()}</div>
      <div className="flex justify-end mt-8 border-t pt-4 gap-4">
        {currentStep > 1 && (
          <button onClick={handlePrev} className="bg-gray-300 text-gray-700 font-semibold py-2 px-4 rounded-md">
            Previous
          </button>
        )}
        <button onClick={handleNext} className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md">
          {currentStep === totalSteps ? 'Finish Offer Create' : 'Submit & Next'}
        </button>
      </div>
    </div>
  );
};

export default Campaigns;


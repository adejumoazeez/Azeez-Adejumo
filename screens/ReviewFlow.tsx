import React, { useState } from 'react';
import { Page, Hospital, NavigateFunction } from '../types';
import Logo from '../components/Logo';
import BackButton from '../components/BackButton';

interface ReviewFlowProps {
  hospital: Hospital;
  onNavigate: NavigateFunction;
}

const SECTIONS = [
  { id: 'demographics', title: 'Demographics & Context' },
  { id: 'experience', title: 'Patient Experience' },
  { id: 'safety', title: 'Safety & Incidents' },
  { id: 'timeliness', title: 'Care Timeliness' },
  { id: 'outcomes', title: 'Outcomes & Negligence' },
  { id: 'closing', title: 'Final Thoughts' },
];

// 1-5 Scale component
const LikertScale: React.FC<{ 
  label: string; 
  value: number; 
  onChange: (val: number) => void;
  error?: string;
  lowLabel?: string;
  highLabel?: string;
}> = ({ label, value, onChange, error, lowLabel = "Strongly Disagree", highLabel = "Strongly Agree" }) => (
  <div className={`mb-6 border-b border-gray-100 pb-4 ${error ? 'bg-red-50 p-2 rounded' : ''}`}>
    <label className="block text-gray-800 font-medium mb-2">
      {label} {error && <span className="text-red-500 text-sm font-normal">- {error}</span>}
    </label>
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex space-x-2">
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => onChange(num)}
            className={`w-10 h-10 rounded-full font-bold transition-all ${
              value === num 
                ? 'bg-brand-primary text-white shadow-lg scale-110' 
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            }`}
          >
            {num}
          </button>
        ))}
      </div>
      <div className="flex justify-between w-full sm:w-auto sm:space-x-4 text-xs text-gray-500 uppercase tracking-wide font-semibold">
        <span>1 = {lowLabel}</span>
        <span>5 = {highLabel}</span>
      </div>
    </div>
  </div>
);

const ErrorMessage: React.FC<{ message?: string }> = ({ message }) => {
  if (!message) return null;
  return <div className="text-red-500 text-xs mt-1">{message}</div>;
};

const ReviewFlow: React.FC<ReviewFlowProps> = ({ hospital, onNavigate }) => {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    // Section A: Admin/Demographics/Context
    ageRange: '',
    sex: '',
    education: '',
    paymentMethod: '',
    admissionReason: '',
    admissionType: '',
    hasSurgery: '',
    icuStay: '',
    consent: false,

    // Section B: Patient Experience
    px1_doctorExplain: 0,
    px2_nurseExplain: 0,
    px3_dischargeInstr: 0,
    px4_dignity: 0,
    px5_privacy: 0,
    px6_responsiveness: 0,
    px7_painControl: 0,
    px8_cleanliness: 0,
    px9_hygieneFacilities: 0,

    // Section C: Safety
    safetyIncidents: [] as string[],
    safetyActionTaken: '',
    safetyApology: '',
    feelingSafe: 0,

    // Section D: Timeliness
    time_edWait: '',
    time_surgeryWait: '',
    time_labResults: '',
    time_painRelief: '',

    // Section E: Outcomes
    out_instructionsClear: '',
    out_negligence: '',
    out_filedComplaint: '',

    // Section F: Closing
    npsScore: -1,
    openComment: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field if it exists
    if (errors[field]) {
      setErrors(prev => {
        const newErr = { ...prev };
        delete newErr[field];
        return newErr;
      });
    }
  };

  const toggleIncident = (incident: string) => {
    const current = formData.safetyIncidents;
    let next: string[];
    
    if (incident === 'None') {
       next = current.includes('None') ? [] : ['None'];
    } else {
       const withoutNone = current.filter(i => i !== 'None');
       next = withoutNone.includes(incident)
         ? withoutNone.filter(i => i !== incident)
         : [...withoutNone, incident];
    }
    updateField('safetyIncidents', next);
  };

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};
    let isValid = true;

    if (step === 0) { // Demographics
       if (!formData.ageRange) newErrors.ageRange = 'Required';
       if (!formData.sex) newErrors.sex = 'Required';
       if (!formData.education) newErrors.education = 'Required';
       if (!formData.paymentMethod) newErrors.paymentMethod = 'Required';
       if (!formData.admissionType) newErrors.admissionType = 'Required';
       if (!formData.hasSurgery) newErrors.hasSurgery = 'Required';
       if (!formData.icuStay) newErrors.icuStay = 'Required';
       if (!formData.consent) newErrors.consent = 'You must consent to proceed';
    }

    if (step === 1) { // Experience
       ['px1_doctorExplain', 'px2_nurseExplain', 'px3_dischargeInstr', 'px4_dignity', 'px5_privacy', 'px6_responsiveness', 'px7_painControl', 'px8_cleanliness', 'px9_hygieneFacilities'].forEach(k => {
           if ((formData as any)[k] === 0) newErrors[k] = 'Please rate this item';
       });
    }

    if (step === 2) { // Safety
       if (formData.safetyIncidents.length === 0) newErrors.safetyIncidents = 'Please select an option';
       
       if (formData.safetyIncidents.length > 0 && !formData.safetyIncidents.includes('None')) {
          if (!formData.safetyActionTaken) newErrors.safetyActionTaken = 'Required';
          if (!formData.safetyApology) newErrors.safetyApology = 'Required';
       }
       
       if (formData.feelingSafe === 0) newErrors.feelingSafe = 'Required';
    }

    if (step === 3) { // Timeliness
       if (!formData.time_edWait) newErrors.time_edWait = 'Required';
       if (formData.hasSurgery === 'Yes' && !formData.time_surgeryWait) newErrors.time_surgeryWait = 'Required';
       if (!formData.time_labResults) newErrors.time_labResults = 'Required';
       if (!formData.time_painRelief) newErrors.time_painRelief = 'Required';
    }

    if (step === 4) { // Outcomes
       if (!formData.out_instructionsClear) newErrors.out_instructionsClear = 'Required';
       if (!formData.out_negligence) newErrors.out_negligence = 'Required';
       if (formData.out_negligence === 'Yes' && !formData.out_filedComplaint) newErrors.out_filedComplaint = 'Required';
    }

    if (step === 5) { // Closing
       if (formData.npsScore === -1) newErrors.npsScore = 'Required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      isValid = false;
      alert("Please fill out all required fields highlighted in red.");
    }

    return isValid;
  };

  const handleNext = () => {
    if (validateStep(currentSectionIndex)) {
      if (currentSectionIndex < SECTIONS.length - 1) {
        setCurrentSectionIndex(prev => prev + 1);
        window.scrollTo(0, 0);
      } else {
        console.log("Survey Submitted:", formData);
        setIsSubmitted(true);
      }
    }
  };

  const handleBack = () => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex(prev => prev - 1);
      window.scrollTo(0, 0);
    }
  };

  // --- RENDERERS FOR SECTIONS ---

  const renderDemographics = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-blue-50 border-l-4 border-brand-primary p-4 mb-6">
        <p className="text-sm text-blue-800">
          <strong>Confidentiality:</strong> Your answers are anonymous and used to improve healthcare quality.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Age Range *</label>
          <select 
            name="ageRange"
            className={`w-full p-3 border rounded-md ${errors.ageRange ? 'border-red-500 bg-red-50' : ''}`}
            value={formData.ageRange} 
            onChange={(e) => updateField('ageRange', e.target.value)}
          >
            <option value="">Select...</option><option>18-25</option><option>26-35</option><option>36-50</option><option>50+</option>
          </select>
          <ErrorMessage message={errors.ageRange} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Sex *</label>
          <div className="flex space-x-4 mt-2">
            {['Female', 'Male', 'Other'].map(opt => (
              <label key={opt} className="flex items-center space-x-2">
                <input 
                  type="radio" 
                  name="sex"
                  checked={formData.sex === opt} 
                  onChange={() => updateField('sex', opt)} 
                  className="text-brand-accent" 
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
          <ErrorMessage message={errors.sex} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Education Level *</label>
          <select 
            name="education"
            className={`w-full p-3 border rounded-md ${errors.education ? 'border-red-500 bg-red-50' : ''}`}
            value={formData.education} 
            onChange={(e) => updateField('education', e.target.value)}
          >
             <option value="">Select...</option><option>None</option><option>Primary</option><option>Secondary</option><option>Tertiary</option>
          </select>
          <ErrorMessage message={errors.education} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method *</label>
          <select 
            name="paymentMethod"
            className={`w-full p-3 border rounded-md ${errors.paymentMethod ? 'border-red-500 bg-red-50' : ''}`}
            value={formData.paymentMethod} 
            onChange={(e) => updateField('paymentMethod', e.target.value)}
          >
             <option value="">Select...</option><option>Out-of-pocket</option><option>NHIS/HMO</option><option>Employer</option><option>Other</option>
          </select>
          <ErrorMessage message={errors.paymentMethod} />
        </div>
      </div>

      <hr className="border-gray-200 my-4" />
      <h3 className="font-bold text-gray-800">Admission Context</h3>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Reason for admission (Optional)</label>
        <input 
          type="text" 
          className="w-full p-3 border rounded-md" 
          placeholder="e.g., Malaria, Childbirth, Surgery..." 
          value={formData.admissionReason} 
          onChange={(e) => updateField('admissionReason', e.target.value)} 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
           <label className="block text-sm font-medium text-gray-700 mb-2">Admission Type *</label>
           <select 
            name="admissionType"
            className={`w-full p-3 border rounded-md ${errors.admissionType ? 'border-red-500 bg-red-50' : ''}`}
            value={formData.admissionType} 
            onChange={(e) => updateField('admissionType', e.target.value)}
          >
            <option value="">Select...</option><option>Emergency</option><option>Elective (Planned)</option><option>Transfer</option>
          </select>
          <ErrorMessage message={errors.admissionType} />
        </div>
        <div>
           <label className="block text-sm font-medium text-gray-700 mb-2">Did you have surgery? *</label>
           <div className="flex space-x-4 mt-2">
             <label><input type="radio" checked={formData.hasSurgery === 'Yes'} onChange={() => updateField('hasSurgery', 'Yes')} /> Yes</label>
             <label><input type="radio" checked={formData.hasSurgery === 'No'} onChange={() => updateField('hasSurgery', 'No')} /> No</label>
           </div>
           <ErrorMessage message={errors.hasSurgery} />
        </div>
        <div>
           <label className="block text-sm font-medium text-gray-700 mb-2">Time in ICU? *</label>
           <div className="flex space-x-4 mt-2">
             <label><input type="radio" checked={formData.icuStay === 'Yes'} onChange={() => updateField('icuStay', 'Yes')} /> Yes</label>
             <label><input type="radio" checked={formData.icuStay === 'No'} onChange={() => updateField('icuStay', 'No')} /> No</label>
           </div>
           <ErrorMessage message={errors.icuStay} />
        </div>
      </div>
      
      <div className={`mt-4 p-4 rounded-lg flex items-start ${errors.consent ? 'bg-red-50 border border-red-200' : 'bg-gray-50'}`}>
        <input 
          type="checkbox" 
          checked={formData.consent} 
          onChange={(e) => updateField('consent', e.target.checked)} 
          className="mt-1 h-4 w-4 text-brand-accent rounded" 
        />
        <label className="ml-2 text-sm text-gray-700">I consent to answer this survey. I understand my answers are confidential. *</label>
      </div>
      <ErrorMessage message={errors.consent} />
    </div>
  );

  const renderExperience = () => (
    <div className="space-y-2 animate-fadeIn">
      <h3 className="font-bold text-lg text-gray-800 mb-4 border-b pb-2">Communication & Information</h3>
      <LikertScale 
        label="Doctors explained my condition in a way I could understand." 
        value={formData.px1_doctorExplain} 
        onChange={(v) => updateField('px1_doctorExplain', v)}
        error={errors.px1_doctorExplain}
      />
      <LikertScale 
        label="Nurses explained medications and possible side effects." 
        value={formData.px2_nurseExplain} 
        onChange={(v) => updateField('px2_nurseExplain', v)} 
        error={errors.px2_nurseExplain}
      />
      <LikertScale 
        label="I received clear instructions about what to do after discharge." 
        value={formData.px3_dischargeInstr} 
        onChange={(v) => updateField('px3_dischargeInstr', v)} 
        error={errors.px3_dischargeInstr}
      />

      <h3 className="font-bold text-lg text-gray-800 mt-8 mb-4 border-b pb-2">Respect & Dignity</h3>
      <LikertScale 
        label="Staff treated me with dignity and respect." 
        value={formData.px4_dignity} 
        onChange={(v) => updateField('px4_dignity', v)} 
        error={errors.px4_dignity}
      />
      <LikertScale 
        label="My privacy was respected during examinations." 
        value={formData.px5_privacy} 
        onChange={(v) => updateField('px5_privacy', v)} 
        error={errors.px5_privacy}
      />

      <h3 className="font-bold text-lg text-gray-800 mt-8 mb-4 border-b pb-2">Responsiveness & Environment</h3>
      <LikertScale 
        label="Nurses responded promptly when I called for help." 
        value={formData.px6_responsiveness} 
        onChange={(v) => updateField('px6_responsiveness', v)} 
        error={errors.px6_responsiveness}
      />
      <LikertScale 
        label="If I had pain, staff helped control it effectively." 
        value={formData.px7_painControl} 
        onChange={(v) => updateField('px7_painControl', v)} 
        error={errors.px7_painControl}
      />
      <LikertScale 
        label="The ward/room was clean and hygienic." 
        value={formData.px8_cleanliness} 
        onChange={(v) => updateField('px8_cleanliness', v)} 
        error={errors.px8_cleanliness}
      />
      <LikertScale 
        label="Bathrooms/Hand-washing facilities were functional." 
        value={formData.px9_hygieneFacilities} 
        onChange={(v) => updateField('px9_hygieneFacilities', v)} 
        error={errors.px9_hygieneFacilities}
      />
    </div>
  );

  const renderSafety = () => {
    const incidentsList = [
      "Wrong medication given",
      "Medication given at wrong time",
      "Given medicine I am allergic to",
      "I fell (Fall occurred)",
      "Procedure done on wrong site/person",
      "Test result lost or delayed causing issues",
      "Had to repeat tests because results lost",
      "Conflicting info from different staff",
      "Not informed about risks",
    ];

    return (
      <div className="space-y-6 animate-fadeIn">
        <div className={`bg-red-50 p-4 rounded-lg border ${errors.safetyIncidents ? 'border-red-500' : 'border-red-100'}`}>
          <p className="font-medium text-red-800 mb-3">During your stay, did you experience or notice any of the following? *</p>
          <div className="space-y-2">
            {incidentsList.map(inc => (
              <label key={inc} className="flex items-center space-x-3 p-2 bg-white rounded shadow-sm cursor-pointer hover:bg-gray-50">
                <input 
                  type="checkbox" 
                  checked={formData.safetyIncidents.includes(inc)} 
                  onChange={() => toggleIncident(inc)} 
                  className="h-5 w-5 text-red-600 rounded focus:ring-red-500" 
                />
                <span className="text-gray-700">{inc}</span>
              </label>
            ))}
            <label className="flex items-center space-x-3 p-2">
               <input type="checkbox" checked={formData.safetyIncidents.includes('None')} onChange={() => toggleIncident('None')} className="h-5 w-5 text-green-600 rounded" />
               <span className="text-gray-700 font-medium">No, I did not experience any of these.</span>
            </label>
          </div>
          <ErrorMessage message={errors.safetyIncidents} />
        </div>

        {formData.safetyIncidents.length > 0 && !formData.safetyIncidents.includes('None') && (
          <div className="space-y-4">
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">Was action taken to resolve it? *</label>
               <select 
                 className={`w-full p-3 border rounded-md ${errors.safetyActionTaken ? 'border-red-500 bg-red-50' : ''}`}
                 value={formData.safetyActionTaken} 
                 onChange={(e) => updateField('safetyActionTaken', e.target.value)}
               >
                  <option value="">Select...</option>
                  <option>Yes — promptly (within 24h)</option>
                  <option>Yes — but delayed (after 24h)</option>
                  <option>No action taken</option>
                  <option>Did not report</option>
               </select>
               <ErrorMessage message={errors.safetyActionTaken} />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">Did staff explain and apologize? *</label>
               <select 
                 className={`w-full p-3 border rounded-md ${errors.safetyApology ? 'border-red-500 bg-red-50' : ''}`}
                 value={formData.safetyApology} 
                 onChange={(e) => updateField('safetyApology', e.target.value)}
               >
                  <option value="">Select...</option>
                  <option>Yes, fully explained & apologized</option>
                  <option>Partially explained</option>
                  <option>No</option>
               </select>
               <ErrorMessage message={errors.safetyApology} />
             </div>
          </div>
        )}

        <div className="mt-8 border-t pt-6">
          <LikertScale 
            label="Overall, did you feel safe during your stay? *" 
            value={formData.feelingSafe} 
            onChange={(v) => updateField('feelingSafe', v)} 
            lowLabel="Not Safe At All"
            highLabel="Completely Safe"
            error={errors.feelingSafe}
          />
        </div>
      </div>
    );
  };

  const renderTimeliness = () => (
    <div className="space-y-6 animate-fadeIn">
      <p className="text-gray-600 italic mb-6">Please estimate the waiting times for the following services.</p>
      
      <div className={`bg-white p-4 rounded-lg border shadow-sm ${errors.time_edWait ? 'border-red-500 bg-red-50' : ''}`}>
        <label className="block font-semibold text-gray-800 mb-2">Emergency/Admission Wait Time *</label>
        <p className="text-xs text-gray-500 mb-3">Time to be seen by a clinician after arriving.</p>
        <div className="grid grid-cols-2 gap-3">
          {['< 30 mins', '30-60 mins', '1-4 hours', '> 4 hours'].map(t => (
             <button 
               type="button"
               key={t} 
               onClick={() => updateField('time_edWait', t)} 
               className={`py-2 px-4 rounded border ${formData.time_edWait === t ? 'bg-brand-secondary border-brand-primary text-brand-primary-dark font-bold' : 'hover:bg-gray-50'}`}
             >
               {t}
             </button>
          ))}
        </div>
        <ErrorMessage message={errors.time_edWait} />
      </div>

      {formData.hasSurgery === 'Yes' && (
        <div className={`bg-white p-4 rounded-lg border shadow-sm ${errors.time_surgeryWait ? 'border-red-500 bg-red-50' : ''}`}>
          <label className="block font-semibold text-gray-800 mb-2">Surgery Wait Time *</label>
          <p className="text-xs text-gray-500 mb-3">Wait from scheduled start time to actual start.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {['On time', 'Delayed < 2hrs', 'Delayed > 2hrs'].map(t => (
              <button 
                type="button"
                key={t} 
                onClick={() => updateField('time_surgeryWait', t)} 
                className={`py-2 px-4 rounded border ${formData.time_surgeryWait === t ? 'bg-brand-secondary border-brand-primary text-brand-primary-dark font-bold' : 'hover:bg-gray-50'}`}
              >
                {t}
              </button>
            ))}
          </div>
          <ErrorMessage message={errors.time_surgeryWait} />
        </div>
      )}

      <div className={`bg-white p-4 rounded-lg border shadow-sm ${errors.time_labResults ? 'border-red-500 bg-red-50' : ''}`}>
        <label className="block font-semibold text-gray-800 mb-2">Lab/Test Results *</label>
        <p className="text-xs text-gray-500 mb-3">Time to receive results after test was done.</p>
        <div className="grid grid-cols-2 gap-3">
          {['< 2 hours', '2-6 hours', '6-24 hours', '> 24 hours'].map(t => (
             <button 
               type="button"
               key={t} 
               onClick={() => updateField('time_labResults', t)} 
               className={`py-2 px-4 rounded border ${formData.time_labResults === t ? 'bg-brand-secondary border-brand-primary text-brand-primary-dark font-bold' : 'hover:bg-gray-50'}`}
             >
               {t}
             </button>
          ))}
        </div>
        <ErrorMessage message={errors.time_labResults} />
      </div>

      <div className={`bg-white p-4 rounded-lg border shadow-sm ${errors.time_painRelief ? 'border-red-500 bg-red-50' : ''}`}>
        <label className="block font-semibold text-gray-800 mb-2">Pain Relief Response *</label>
        <p className="text-xs text-gray-500 mb-3">Time taken for staff to give relief after asking.</p>
        <div className="grid grid-cols-2 gap-3">
          {['< 15 mins', '15-60 mins', '> 60 mins', 'Not given'].map(t => (
             <button 
               type="button"
               key={t} 
               onClick={() => updateField('time_painRelief', t)} 
               className={`py-2 px-4 rounded border ${formData.time_painRelief === t ? 'bg-brand-secondary border-brand-primary text-brand-primary-dark font-bold' : 'hover:bg-gray-50'}`}
             >
               {t}
             </button>
          ))}
        </div>
        <ErrorMessage message={errors.time_painRelief} />
      </div>
    </div>
  );

  const renderOutcomes = () => (
    <div className="space-y-6 animate-fadeIn">
       <div className="mb-6">
         <label className="block font-semibold text-gray-800 mb-2">At discharge, were instructions and follow-up clearly explained? *</label>
         <div className="flex space-x-4">
           <label className="flex items-center space-x-2 border p-3 rounded-md w-full cursor-pointer hover:bg-gray-50">
             <input type="radio" checked={formData.out_instructionsClear === 'Yes'} onChange={() => updateField('out_instructionsClear', 'Yes')} />
             <span>Yes</span>
           </label>
           <label className="flex items-center space-x-2 border p-3 rounded-md w-full cursor-pointer hover:bg-gray-50">
             <input type="radio" checked={formData.out_instructionsClear === 'No'} onChange={() => updateField('out_instructionsClear', 'No')} />
             <span>No</span>
           </label>
         </div>
         <ErrorMessage message={errors.out_instructionsClear} />
       </div>

       {/* Removed Post-Discharge (30 Days) Section entirely */}

       <div className="bg-gray-100 p-4 rounded-lg mt-6">
         <h4 className="font-bold text-gray-900 mb-2">Perceived Negligence</h4>
         <label className="block text-sm text-gray-700 mb-3">Do you believe something <strong>preventable</strong> happened during care that contributed to severe harm? *</label>
         <div className="flex flex-col space-y-2 mb-4">
            {['Yes', 'No', 'Unsure'].map(opt => (
               <label key={opt} className="flex items-center space-x-2">
                 <input type="radio" checked={formData.out_negligence === opt} onChange={() => updateField('out_negligence', opt)} />
                 <span>{opt}</span>
               </label>
            ))}
         </div>
         <ErrorMessage message={errors.out_negligence} />
         
         {formData.out_negligence === 'Yes' && (
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">Did you file a formal complaint? *</label>
             <select 
               className={`w-full p-2 border rounded ${errors.out_filedComplaint ? 'border-red-500' : ''}`}
               value={formData.out_filedComplaint} 
               onChange={(e) => updateField('out_filedComplaint', e.target.value)}
             >
               <option value="">Select...</option>
               <option>Yes</option>
               <option>No - Did not know how</option>
               <option>No - Afraid of consequences</option>
               <option>No - Other</option>
             </select>
             <ErrorMessage message={errors.out_filedComplaint} />
           </div>
         )}
       </div>
    </div>
  );

  const renderClosing = () => (
    <div className="space-y-6 animate-fadeIn">
       <div>
         <label className="block text-xl font-bold text-gray-800 mb-4 text-center">Would you recommend this hospital to family & friends? *</label>
         <div className={`flex justify-between items-center max-w-md mx-auto bg-gray-100 p-2 rounded-lg ${errors.npsScore ? 'ring-2 ring-red-500' : ''}`}>
            {[0,1,2,3,4,5,6,7,8,9,10].map(num => (
               <button 
                 type="button"
                 key={num} 
                 onClick={() => updateField('npsScore', num)}
                 className={`w-8 h-10 rounded hover:bg-brand-accent hover:text-white transition-colors ${formData.npsScore === num ? 'bg-brand-primary text-white font-bold shadow' : 'text-gray-600'}`}
               >
                 {num}
               </button>
            ))}
         </div>
         <div className="text-center"><ErrorMessage message={errors.npsScore} /></div>
         <div className="flex justify-between max-w-md mx-auto text-xs text-gray-500 mt-2">
           <span>0 - Not likely</span>
           <span>10 - Extremely likely</span>
         </div>
       </div>

       <div>
         <label className="block font-bold text-gray-800 mb-2">In one sentence, what single change would most improve care?</label>
         <textarea 
            name="openComment"
            rows={4} 
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-accent focus:border-transparent"
            placeholder="Your feedback drives change..."
            value={formData.openComment}
            onChange={(e) => updateField('openComment', e.target.value)}
         ></textarea>
       </div>
    </div>
  );


  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center text-center p-4">
          <svg className="w-24 h-24 text-green-500 mx-auto mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <h1 className="text-4xl font-bold text-gray-800">Thank You!</h1>
          <p className="text-lg text-gray-600 mt-4 max-w-md mx-auto">Your review has been submitted securely.</p>
          <p className="text-sm text-gray-500 mt-2">Your feedback helps build a safer, more transparent healthcare system.</p>
          <button onClick={() => onNavigate(Page.Landing)} className="mt-10 bg-brand-accent text-white font-bold py-3 px-10 rounded-full hover:bg-brand-accent-hover transition-colors shadow-lg transform hover:-translate-y-1">
            Return Home
          </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="container mx-auto px-4 py-6 max-w-3xl flex-grow">
         <div className="mb-6 flex items-center justify-between">
            <BackButton />
            <Logo className="h-6 opacity-80" />
         </div>

         <div className="bg-white rounded-xl shadow-xl overflow-hidden">
            {/* Progress Bar */}
            <div className="bg-gray-100 h-2 w-full">
               <div 
                 className="bg-brand-accent h-2 transition-all duration-500 ease-out"
                 style={{ width: `${((currentSectionIndex + 1) / SECTIONS.length) * 100}%` }}
               ></div>
            </div>

            <div className="p-6 md:p-10">
               <div className="flex items-center space-x-2 mb-1 text-sm font-bold text-brand-primary uppercase tracking-wide">
                 <span>Step {currentSectionIndex + 1} of {SECTIONS.length}</span>
                 <span className="text-gray-300">|</span>
                 <span>{SECTIONS[currentSectionIndex].title}</span>
               </div>
               <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-8">
                 {currentSectionIndex === 0 ? `Review for ${hospital.name}` : SECTIONS[currentSectionIndex].title}
               </h1>
               
               <form onSubmit={(e) => e.preventDefault()}>
                 {currentSectionIndex === 0 && renderDemographics()}
                 {currentSectionIndex === 1 && renderExperience()}
                 {currentSectionIndex === 2 && renderSafety()}
                 {currentSectionIndex === 3 && renderTimeliness()}
                 {currentSectionIndex === 4 && renderOutcomes()}
                 {currentSectionIndex === 5 && renderClosing()}

                 <div className="mt-10 pt-6 border-t flex justify-between items-center">
                    <button 
                      type="button"
                      onClick={handleBack} 
                      disabled={currentSectionIndex === 0}
                      className={`px-6 py-2 rounded-lg font-medium transition-colors ${currentSectionIndex === 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                      Back
                    </button>
                    
                    <button 
                      type="button"
                      onClick={handleNext}
                      className={`px-8 py-3 rounded-lg font-bold text-white shadow-md transition-transform transform active:scale-95 bg-brand-accent hover:bg-brand-accent-hover`}
                    >
                      {currentSectionIndex === SECTIONS.length - 1 ? 'Submit Review' : 'Next Step'}
                    </button>
                 </div>
               </form>
            </div>
         </div>
      </div>
    </div>
  );
};

export default ReviewFlow;
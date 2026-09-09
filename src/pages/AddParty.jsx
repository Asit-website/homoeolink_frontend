import React, { useState, useEffect } from 'react';

// Custom icons as inline SVGs
const CalendarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const MapPinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const BriefcaseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
  </svg>
);

const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>
);

const PaperclipIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
  </svg>
);

const UploadIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="17 8 12 3 7 8"></polyline>
    <line x1="12" y1="3" x2="12" y2="15"></line>
  </svg>
);

const DocumentPlaceholderIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <polyline points="10 9 9 9 8 9"></polyline>
  </svg>
);

const RefreshIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"></polyline>
    <polyline points="1 20 1 14 7 14"></polyline>
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
  </svg>
);

const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const SaveIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
    <polyline points="17 21 17 13 7 13 7 21"></polyline>
    <polyline points="7 3 7 8 15 8"></polyline>
  </svg>
);

const DeleteIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>
);

const AddParty = ({ editingParty, mrs = [], onSave, onCancel }) => {
  // Parse address if editingParty is provided
  let initialAddress = '';
  let initialDistrict = '';
  let initialStateName = '';
  let initialPinCode = '';
  
  if (editingParty && editingParty.address) {
    const parts = editingParty.address.split(',');
    if (parts.length >= 3) {
      initialAddress = parts.slice(0, parts.length - 2).join(',').trim();
      initialDistrict = parts[parts.length - 2].trim();
      const stateAndPin = parts[parts.length - 1].trim();
      const dashIdx = stateAndPin.lastIndexOf('-');
      if (dashIdx !== -1) {
        initialStateName = stateAndPin.substring(0, dashIdx).trim();
        initialPinCode = stateAndPin.substring(dashIdx + 1).trim();
      } else {
        initialStateName = stateAndPin;
      }
    } else {
      initialAddress = editingParty.address;
      initialDistrict = editingParty.area || '';
    }
  }

  const [partyType, setPartyType] = useState(editingParty?.partyType || 'Shop');
  const [partyName, setPartyName] = useState(editingParty?.name || '');
  const [partyName2, setPartyName2] = useState(editingParty?.name2 || '');
  const [ownedName, setOwnedName] = useState(editingParty?.ownedName || '');
  
  const [address, setAddress] = useState(initialAddress || editingParty?.address || '');
  const [pinCode, setPinCode] = useState(initialPinCode || '');
  const [district, setDistrict] = useState(initialDistrict || editingParty?.area || '');
  const [stateName, setStateName] = useState(initialStateName || '');
  const [country, setCountry] = useState(editingParty?.country || 'India');

  const [statesList, setStatesList] = useState([]);
  const [districtsList, setDistrictsList] = useState([]);

  // Fetch States and Districts on mount
  useEffect(() => {
    fetch('https://raw.githubusercontent.com/sab99r/Indian-States-And-Districts/master/states-and-districts.json')
      .then(res => res.json())
      .then(data => {
        if (data && data.states) {
          setStatesList(data.states);
          const activeState = initialStateName || editingParty?.state || 'West Bengal';
          setStateName(activeState);
          
          const found = data.states.find(s => s.state.toLowerCase() === activeState.toLowerCase());
          if (found) {
            setDistrictsList(found.districts);
            setDistrict(initialDistrict || editingParty?.area || 'Kolkata');
          }
        }
      })
      .catch(err => {
        console.error('Error fetching states/districts:', err);
        // Fallback local list
        const fallback = [
          { state: 'West Bengal', districts: ['Kolkata', 'Howrah', 'Darjeeling', 'Nadia', 'Murshidabad'] },
          { state: 'Bihar', districts: ['Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur', 'Darbhanga'] },
          { state: 'Jharkhand', districts: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro'] },
          { state: 'Odisha', districts: ['Bhubaneswar', 'Cuttack', 'Puri', 'Balasore'] },
          { state: 'Delhi', districts: ['New Delhi', 'North Delhi', 'South Delhi', 'West Delhi'] }
        ];
        setStatesList(fallback);
        const activeState = initialStateName || editingParty?.state || 'West Bengal';
        setStateName(activeState);
        const found = fallback.find(s => s.state.toLowerCase() === activeState.toLowerCase());
        if (found) {
          setDistrictsList(found.districts);
          setDistrict(initialDistrict || editingParty?.area || 'Kolkata');
        }
      });
  }, [editingParty, initialStateName, initialDistrict]);

  const handleStateChange = (selectedState) => {
    setStateName(selectedState);
    setDistrict('');
    const foundState = statesList.find(s => s.state === selectedState);
    if (foundState) {
      setDistrictsList(foundState.districts);
    } else {
      setDistrictsList([]);
    }
  };

  const [mobile1, setMobile1] = useState(editingParty?.phone && editingParty.phone !== '--' ? editingParty.phone : '');
  const [mobile2, setMobile2] = useState(editingParty?.phone2 && editingParty.phone2 !== '--' ? editingParty.phone2 : '');
  const [emailId, setEmailId] = useState(editingParty?.email && editingParty.email !== '--' ? editingParty.email : '');
  const [emailId2, setEmailId2] = useState(editingParty?.email2 && editingParty.email2 !== '--' ? editingParty.email2 : '');

  const [underMrName, setUnderMrName] = useState(editingParty?.mrName || 'MR RAHUL KUMAR (MR1258)');

  const [drugLicense, setDrugLicense] = useState(editingParty?.drugLicense && editingParty.drugLicense !== '--' ? editingParty.drugLicense : '');
  const [registrationNo, setRegistrationNo] = useState(editingParty?.registrationNo && editingParty.registrationNo !== '--' ? editingParty.registrationNo : (editingParty?.code ? 'REG-' + editingParty.code : ''));
  const [gstNo, setGstNo] = useState(editingParty?.gstNo && editingParty.gstNo !== '--' ? editingParty.gstNo : '');
  const [panNo, setPanNo] = useState(editingParty?.panNo && editingParty.panNo !== '--' ? editingParty.panNo : '');

  // Attachments State
  const [selectedDocType, setSelectedDocType] = useState('');
  const [attachments, setAttachments] = useState([]);

  // Reset form
  const handleReset = () => {
    setPartyType(editingParty?.partyType || 'Shop');
    setPartyName(editingParty?.name || '');
    setPartyName2(editingParty?.name2 || '');
    setOwnedName(editingParty?.ownedName || '');
    setAddress(initialAddress || editingParty?.address || '');
    setPinCode(initialPinCode || '');
    const resetState = initialStateName || '';
    setStateName(resetState);
    const found = statesList.find(s => s.state === resetState);
    setDistrictsList(found ? found.districts : []);
    setDistrict(initialDistrict || editingParty?.area || '');
    setCountry(editingParty?.country || 'India');
    setMobile1(editingParty?.phone && editingParty.phone !== '--' ? editingParty.phone : '');
    setMobile2(editingParty?.phone2 && editingParty.phone2 !== '--' ? editingParty.phone2 : '');
    setEmailId(editingParty?.email && editingParty.email !== '--' ? editingParty.email : '');
    setEmailId2(editingParty?.email2 && editingParty.email2 !== '--' ? editingParty.email2 : '');
    setUnderMrName(editingParty?.mrName || 'MR RAHUL KUMAR (MR1258)');
    setDrugLicense(editingParty?.drugLicense && editingParty.drugLicense !== '--' ? editingParty.drugLicense : '');
    setRegistrationNo(editingParty?.registrationNo && editingParty.registrationNo !== '--' ? editingParty.registrationNo : (editingParty?.code ? 'REG-' + editingParty.code : ''));
    setGstNo(editingParty?.gstNo && editingParty.gstNo !== '--' ? editingParty.gstNo : '');
    setPanNo(editingParty?.panNo && editingParty.panNo !== '--' ? editingParty.panNo : '');
    setAttachments(editingParty?.attachments || []);
    setSelectedDocType('');
  };

  // Handle Save
  const handleSave = (e) => {
    e.preventDefault();

    // Validation
    if (!partyName.trim()) {
      alert('Party Name 1 is required.');
      return;
    }
    if (!partyName2.trim()) {
      alert('Party Name 2 is required.');
      return;
    }
    if (mobile1.trim()) {
      const cleanMobile1 = mobile1.replace(/\D/g, '');
      if (cleanMobile1.length !== 10) {
        alert('Mobile Number 1 must be exactly 10 digits.');
        return;
      }
    }
    if (mobile2.trim()) {
      const cleanMobile2 = mobile2.replace(/\D/g, '');
      if (cleanMobile2.length !== 10) {
        alert('Mobile Number 2 must be exactly 10 digits.');
        return;
      }
    }

    // Optional email validation
    if (emailId.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailId.trim())) {
        alert('Please enter a valid Email ID.');
        return;
      }
    }
    if (emailId2.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailId2.trim())) {
        alert('Please enter a valid Email ID 2.');
        return;
      }
    }
    if (!underMrName.trim()) {
      alert('Under MR Name is required.');
      return;
    }

    const addressParts = [];
    if (address.trim()) addressParts.push(address.trim());
    if (district.trim()) addressParts.push(district.trim());
    if (stateName.trim()) addressParts.push(stateName.trim());
    const mainAddr = addressParts.join(', ');
    const fullAddress = pinCode.trim() ? `${mainAddr}${mainAddr ? ' - ' : ''}${pinCode.trim()}` : mainAddr;

    const newParty = {
      ...editingParty,
      name: partyName.toUpperCase(),
      name2: partyName2.trim() ? partyName2.toUpperCase() : '',
      code: editingParty?.code || 'P' + Math.floor(1000 + Math.random() * 9000),
      address: fullAddress || '--',
      country: country || 'India',
      state: stateName || '--',
      district: district || '--',
      pinCode: pinCode || '--',
      area: district || '--',
      phone: mobile1,
      phone2: mobile2 || '--',
      email: emailId || '--',
      email2: emailId2 || '--',
      outstanding: editingParty?.outstanding || '₹ 0.00',
      lastOrder: editingParty?.lastOrder || 'Never',
      partyType,
      ownedName: partyType === 'Shop' ? ownedName : '--',
      mrName: underMrName,
      mrCode: (underMrName.match(/\(([^)]*MR\d+)\)/i) || [])[1] || '',
      registrationNo: registrationNo || '--',
      gstNo: gstNo || '--',
      panNo: panNo || '--',
      drugLicense: drugLicense || '--',
      attachments
    };

    onSave(newParty);
  };

  // Mock document upload
  const handleChooseFiles = (e) => {
    if (!selectedDocType) {
      alert('Please select a Document Type first before uploading.');
      return;
    }
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newAttaches = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
      const today = new Date().toLocaleDateString('en-IN');
      
      newAttaches.push({
        id: Math.floor(Math.random() * 10000),
        docType: selectedDocType,
        fileName: file.name,
        fileSize: fileSizeMB,
        uploadDate: today
      });
    }

    setAttachments([...attachments, ...newAttaches]);
    // Reset file input value
    e.target.value = '';
  };

  const handleDeleteAttachment = (id) => {
    setAttachments(attachments.filter(att => att.id !== id));
  };

  return (
    <div className="add-party-wrapper">
      <style>{`
        .add-party-wrapper {
          width: 100%;
          box-sizing: border-box;
          font-family: 'Inter', -apple-system, sans-serif;
          text-align: left;
          color: #1e293b;
        }

        /* Top Header breadcrumbs */
        .add-party-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        .page-title h2 {
          font-size: 1.35rem;
          font-weight: 800;
          color: #0f172a;
          margin: 0;
        }
        .breadcrumbs {
          font-size: 0.72rem;
          color: #64748b;
          font-weight: 600;
          margin-top: 4px;
        }
        .breadcrumbs span.active {
          color: #4f46e5;
        }

        /* Form Layout sections styling */
        .form-section-card {
          background-color: #ffffff;
          border-radius: 12px;
          border: 1px solid #f1f5f9;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02), 0 2px 4px -1px rgba(0,0,0,0.01);
          margin-bottom: 24px;
          padding: 24px;
        }
        
        .section-title {
          font-size: 0.85rem;
          font-weight: 800;
          color: #3b0764;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 20px;
          border-bottom: 1.5px solid #faf5ff;
          padding-bottom: 8px;
        }
        .section-title svg {
          color: #7c3aed;
        }

        /* Input Controls layout grid */
        .fields-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        .fields-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .fields-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }
        
        .form-group-full {
          grid-column: span 3;
        }

        .form-group-double {
          grid-column: span 2;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .form-label {
          font-size: 0.72rem;
          font-weight: 700;
          color: #475569;
        }
        .required-star {
          color: #ef4444;
          margin-left: 2px;
        }

        /* Inputs elements design styling */
        .form-input, .form-select, .form-textarea {
          width: 100%;
          box-sizing: border-box;
          height: 38px;
          background-color: #fcfaf6;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 0 12px;
          font-size: 0.78rem;
          font-weight: 600;
          color: #1e293b;
          transition: all 0.2s ease;
          outline: none;
        }
        .form-textarea {
          height: 80px;
          padding: 10px 12px;
          resize: none;
          font-family: inherit;
        }
        .form-input::placeholder, .form-textarea::placeholder {
          color: #94a3b8;
          font-weight: 500;
        }
        .form-input:focus, .form-select:focus, .form-textarea:focus {
          border-color: #a78bfa;
          background-color: #ffffff;
          box-shadow: 0 0 0 3px rgba(167, 139, 250, 0.15);
        }

        /* Radio buttons styling */
        .radio-group {
          display: flex;
          align-items: center;
          gap: 20px;
          height: 38px;
        }
        .radio-option {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.78rem;
          font-weight: 700;
          color: #1e293b;
          cursor: pointer;
        }
        .radio-option input[type="radio"] {
          margin: 0;
          width: 15px;
          height: 15px;
          accent-color: #7c3aed;
          cursor: pointer;
        }

        /* Input prefixes */
        .prefix-input-group {
          display: flex;
          position: relative;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          overflow: hidden;
          background-color: #fcfaf6;
          height: 38px;
          align-items: center;
          box-sizing: border-box;
          transition: all 0.2s ease;
        }
        .prefix-input-group:focus-within {
          border-color: #a78bfa;
          background-color: #ffffff;
          box-shadow: 0 0 0 3px rgba(167, 139, 250, 0.15);
        }
        .input-prefix-box {
          background-color: #f1f5f9;
          border-right: 1px solid #cbd5e1;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.76rem;
          font-weight: 700;
          color: #475569;
          width: 48px;
          height: 100%;
          box-sizing: border-box;
        }
        .prefix-input-group .form-input {
          border: none;
          height: 100%;
          background: transparent;
          border-radius: 0;
          flex-grow: 1;
        }
        .prefix-input-group .form-input:focus {
          box-shadow: none;
          background: transparent;
        }

        /* Upload Area styling */
        .upload-section-row {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 24px;
        }
        .upload-box-container {
          border: 1.5px dashed #c084fc;
          border-radius: 12px;
          background-color: #faf5ff;
          padding: 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 120px;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
        }
        .upload-box-container:hover {
          background-color: #f5f3ff;
          border-color: #7c3aed;
        }
        .upload-box-container input[type="file"] {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          cursor: pointer;
        }
        .upload-text {
          font-size: 0.76rem;
          font-weight: 700;
          color: #475569;
          margin-top: 10px;
        }
        .upload-btn-label {
          color: #4f46e5;
          text-decoration: underline;
          cursor: pointer;
        }
        .upload-note {
          font-size: 0.62rem;
          color: #ef4444;
          font-weight: 600;
          margin-top: 8px;
        }

        /* Document details table */
        .doc-table-container {
          border: 1.5px solid #cbd5e1;
          border-radius: 12px;
          background-color: #ffffff;
          overflow: hidden;
          box-sizing: border-box;
          min-height: 172px;
        }

        .doc-table {
          width: 100%;
          border-collapse: collapse;
        }

        .doc-table th {
          background-color: #fcfaf6;
          color: #475569;
          font-weight: 700;
          font-size: 0.72rem;
          text-align: left;
          padding: 10px 12px;
          border-bottom: 1.5px solid #cbd5e1;
          white-space: nowrap;
        }

        .doc-select-custom {
          width: 100%;
          height: 36px;
          border-radius: 8px;
          border: 1.5px solid #cbd5e1;
          background-color: #ffffff;
          padding: 0 28px 0 12px;
          font-size: 0.74rem;
          font-weight: 600;
          color: #1e293b;
          outline: none;
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
          background-repeat: no-repeat;
          background-position: right 8px center;
          background-size: 14px;
          transition: border-color 0.2s;
        }
        .doc-select-custom:focus {
          border-color: #7c3aed;
        }

        .empty-state-cell {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 30px 20px;
        }

        .empty-text {
          font-size: 0.72rem;
          color: #94a3b8;
          font-weight: 600;
          margin-top: 8px;
        }

        .inner-doc-table {
          width: 100%;
          border-collapse: collapse;
        }

        .inner-doc-table td {
          padding: 10px 12px;
          border-bottom: 1px solid #f1f5f9;
          font-size: 0.72rem;
          font-weight: 600;
          color: #1e293b;
          box-sizing: border-box;
        }

        .delete-doc-btn {
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 4px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        /* Footer buttons styling */
        .add-party-footer {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 28px;
          padding-bottom: 24px;
        }
        
        .btn-outline-custom {
          background: #ffffff;
          border: 1.5px solid #cbd5e1;
          border-radius: 8px;
          height: 38px;
          padding: 0 16px;
          font-size: 0.78rem;
          font-weight: 700;
          color: #475569;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .btn-outline-custom:hover {
          background-color: #f8fafc;
          border-color: #94a3b8;
        }

        .btn-solid-purple {
          background: #6b21a8;
          border: none;
          border-radius: 8px;
          height: 38px;
          padding: 0 20px;
          font-size: 0.78rem;
          font-weight: 700;
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 4px 6px -1px rgba(107, 33, 168, 0.2);
        }
        .btn-solid-purple:hover {
          background-color: #581c87;
          box-shadow: 0 4px 12px -1px rgba(107, 33, 168, 0.3);
        }
      `}</style>

      {/* Header section breadcrumbs block */}
      <div className="add-party-header">
        <div className="page-title">
          <h2>{editingParty ? 'Edit Party' : 'Add New Party'}</h2>
          <div className="breadcrumbs">
            Dashboard &gt; Party / Customer &gt; <span className="active">{editingParty ? 'Edit Party' : 'Add New Party'}</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#475569', fontSize: '0.78rem', fontWeight: 700 }}>
          <CalendarIcon />
          <span>20/05/2025 Tuesday</span>
        </div>
      </div>

      <form onSubmit={handleSave}>
        {/* SECTION 1: Party Information */}
        <div className="form-section-card">
          <div className="section-title">
            <UserIcon /> 1. Party Information
          </div>
          <div className="fields-grid-3">
            <div className="form-group">
              <label className="form-label">Party Type<span className="required-star">*</span></label>
              <div className="radio-group">
                <label className="radio-option">
                  <input 
                    type="radio" 
                    name="partyType" 
                    value="Shop" 
                    checked={partyType === 'Shop'} 
                    onChange={e => setPartyType(e.target.value)} 
                  />
                  Shop
                </label>
                <label className="radio-option">
                  <input 
                    type="radio" 
                    name="partyType" 
                    value="Doctor" 
                    checked={partyType === 'Doctor'} 
                    onChange={e => setPartyType(e.target.value)} 
                  />
                  Doctor
                </label>
                <label className="radio-option">
                  <input 
                    type="radio" 
                    name="partyType" 
                    value="General" 
                    checked={partyType === 'General'} 
                    onChange={e => setPartyType(e.target.value)} 
                  />
                  General
                </label>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Party Name 1<span className="required-star">*</span></label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Enter Party Name 1" 
                value={partyName} 
                onChange={e => setPartyName(e.target.value)} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Party Name 2<span className="required-star">*</span></label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Enter Party Name 2" 
                value={partyName2} 
                onChange={e => setPartyName2(e.target.value)} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Owned Name (Shop Only)</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Enter Owned Name" 
                value={ownedName} 
                disabled={partyType !== 'Shop'}
                onChange={e => setOwnedName(e.target.value)} 
              />
            </div>
          </div>
        </div>

        {/* SECTION 2: Address Information */}
        <div className="form-section-card">
          <div className="section-title">
            <MapPinIcon /> 2. Address Information
          </div>
          <div className="fields-grid-4">
            <div className="form-group form-group-full">
              <label className="form-label">Address</label>
              <textarea 
                className="form-textarea" 
                placeholder="Enter Complete Address" 
                value={address} 
                onChange={e => setAddress(e.target.value)} 
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Pin Code</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Enter Pin Code" 
                value={pinCode} 
                onChange={e => setPinCode(e.target.value)} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">District</label>
              <select className="form-select" value={district} onChange={e => setDistrict(e.target.value)}>
                <option value="">Select District</option>
                {districtsList.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">State</label>
              <select className="form-select" value={stateName} onChange={e => handleStateChange(e.target.value)}>
                <option value="">Select State</option>
                {statesList.map(s => (
                  <option key={s.state} value={s.state}>{s.state}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Country</label>
              <select className="form-select" value="India" disabled style={{ backgroundColor: '#f1f5f9', cursor: 'not-allowed' }}>
                <option value="India">India</option>
              </select>
            </div>
          </div>
        </div>

        {/* SECTION 3: Contact Information */}
        <div className="form-section-card">
          <div className="section-title">
            <PhoneIcon /> 3. Contact Information
          </div>
          <div className="fields-grid-3">
            <div className="form-group">
              <label className="form-label">Mobile Number 1</label>
              <div className="prefix-input-group">
                <div className="input-prefix-box">+91</div>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Enter Mobile Number 1" 
                  value={mobile1} 
                  onChange={e => {
                    const val = e.target.value.replace(/\D/g, '');
                    if (val.length <= 10) setMobile1(val);
                  }} 
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Mobile Number 2</label>
              <div className="prefix-input-group">
                <div className="input-prefix-box">+91</div>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Enter Mobile Number 2" 
                  value={mobile2} 
                  onChange={e => {
                    const val = e.target.value.replace(/\D/g, '');
                    if (val.length <= 10) setMobile2(val);
                  }} 
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email ID</label>
              <input 
                type="email" 
                className="form-input" 
                placeholder="Enter Email ID" 
                value={emailId} 
                onChange={e => setEmailId(e.target.value)} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email ID 2</label>
              <input 
                type="email" 
                className="form-input" 
                placeholder="Enter Email ID 2" 
                value={emailId2} 
                onChange={e => setEmailId2(e.target.value)} 
              />
            </div>
          </div>
        </div>

        {/* SECTION 4: Under MR Information */}
        <div className="form-section-card">
          <div className="section-title">
            <BriefcaseIcon /> 4. Under MR Information
          </div>
          <div className="fields-grid-3">
            <div className="form-group">
              <label className="form-label">Under MR Name<span className="required-star">*</span></label>
              <select className="form-select" value={underMrName} onChange={e => setUnderMrName(e.target.value)}>
                <option value="">Select MR Name</option>
                {mrs && mrs.map(mr => (
                  <option key={mr.id} value={`${mr.name} (${mr.code})`}>
                    {mr.name} ({mr.code})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* SECTION 5: Other Details */}
        <div className="form-section-card">
          <div className="section-title">
            <InfoIcon /> 5. Other Details
          </div>
          <div className="fields-grid-4">
            <div className="form-group">
              <label className="form-label">Drug License No.</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Enter Drug License No." 
                value={drugLicense} 
                onChange={e => setDrugLicense(e.target.value)} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Registration No.</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Enter Registration No." 
                value={registrationNo} 
                onChange={e => setRegistrationNo(e.target.value)} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">GST No.</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Enter GST No." 
                value={gstNo} 
                onChange={e => setGstNo(e.target.value)} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">PAN No.</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Enter PAN No." 
                value={panNo} 
                onChange={e => setPanNo(e.target.value)} 
              />
            </div>
          </div>
        </div>

        {/* SECTION 6: Supporting Documents Attachment */}
        <div className="form-section-card">
          <div className="section-title">
            <PaperclipIcon /> 6. Supporting Documents Attachment
          </div>
          <div className="upload-section-row">
            {/* Left Upload Drag & Drop */}
            <div>
              <div className="upload-box-container">
                <UploadIcon />
                <div className="upload-text">
                  Drag & Drop files here <br /> or <span className="upload-btn-label">Choose Files</span>
                </div>
                <div className="upload-note">(PDF / JPG / PNG, Max 5MB each)</div>
                <input 
                  type="file" 
                  multiple 
                  accept=".pdf,.jpg,.jpeg,.png" 
                  onChange={handleChooseFiles} 
                />
              </div>
              <div style={{ color: '#ef4444', fontSize: '0.65rem', fontWeight: '700', marginTop: '10px' }}>
                Note : You can upload multiple supporting documents.
              </div>
            </div>

            {/* Right Select Doc Type and list table */}
            <div className="doc-table-container">
              <table className="doc-table">
                <thead>
                  <tr>
                    <th style={{ width: '25%' }}>Document Type</th>
                    <th style={{ width: '35%' }}>File Name</th>
                    <th style={{ width: '15%' }}>File Size</th>
                    <th style={{ width: '15%' }}>Upload Date</th>
                    <th style={{ width: '10%', textAlign: 'center' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ verticalAlign: 'top', padding: '12px 10px' }}>
                      <select 
                        className="doc-select-custom" 
                        value={selectedDocType} 
                        onChange={e => setSelectedDocType(e.target.value)}
                      >
                        <option value="">Select Document Type</option>
                        <option value="Drug License">Drug License</option>
                        <option value="GST Certificate">GST Certificate</option>
                        <option value="Aadhaar Card">Aadhaar Card</option>
                        <option value="PAN Card">PAN Card</option>
                        <option value="Partnership Deed">Partnership Deed</option>
                        <option value="Others">Others</option>
                      </select>
                    </td>
                    <td colSpan="4" style={{ padding: 0, verticalAlign: 'top' }}>
                      {attachments.length === 0 ? (
                        <div className="empty-state-cell" style={{ borderLeft: '1px solid #e2e8f0', minHeight: '110px' }}>
                          <DocumentPlaceholderIcon />
                          <div className="empty-text">No documents uploaded yet.</div>
                        </div>
                      ) : (
                        <div style={{ borderLeft: '1px solid #e2e8f0' }}>
                          <table className="inner-doc-table">
                            <tbody>
                              {attachments.map((att) => (
                                <tr key={att.id}>
                                  <td style={{ width: '47%', wordBreak: 'break-all', color: '#0d47a1', fontWeight: 700 }}>
                                    {att.fileName}
                                  </td>
                                  <td style={{ width: '20%', color: '#64748b' }}>{att.fileSize}</td>
                                  <td style={{ width: '20%', color: '#64748b' }}>{att.uploadDate}</td>
                                  <td style={{ width: '13%', textAlign: 'center' }}>
                                    <button 
                                      type="button" 
                                      className="delete-doc-btn"
                                      onClick={() => handleDeleteAttachment(att.id)}
                                    >
                                      <DeleteIcon />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer buttons row */}
        <div className="add-party-footer">
          <button type="button" className="btn-outline-custom" onClick={handleReset}>
            <RefreshIcon /> Reset
          </button>
          <button type="button" className="btn-outline-custom" onClick={onCancel} style={{ borderColor: '#ef4444', color: '#ef4444' }}>
            <CloseIcon /> Cancel
          </button>
          <button type="submit" className="btn-solid-purple">
            <SaveIcon /> {editingParty ? 'Update Party' : 'Save Party'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddParty;

import React, { useState, useEffect } from 'react';
import mrAvatarPlaceholder from '../assets/mr_avatar_placeholder.png';
import { API_BASE_URL } from '../config';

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
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const MapPinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const PhoneIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const BriefcaseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
  </svg>
);

const ShieldIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

const KeyIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>
  </svg>
);

const StatusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

const CameraIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
    <circle cx="12" cy="13" r="4"></circle>
  </svg>
);

const SaveIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
    <polyline points="17 21 17 13 7 13 7 21"></polyline>
    <polyline points="7 3 7 8 15 8"></polyline>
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

const PlusIconHeader = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const LockIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const EyeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const EnvelopeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

const AssignmentIndIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="8.5" cy="7" r="4"></circle>
    <line x1="20" y1="8" x2="20" y2="14"></line>
    <line x1="23" y1="11" x2="17" y2="11"></line>
  </svg>
);

const AddMr = ({ editingMr, nextMrCode, onSave, onCancel }) => {

  // Form states
  const [mrCode, setMrCode] = useState(editingMr?.code || '');
  const [mrName, setMrName] = useState(editingMr?.name || '');
  const [dob, setDob] = useState(editingMr?.dob || '');

  const [country] = useState('India');
  const [stateName, setStateName] = useState(editingMr?.state || '');
  const [district, setDistrict] = useState(editingMr?.district || '');
  const [completeAddress, setCompleteAddress] = useState(editingMr?.address || '');

  const [mobile1, setMobile1] = useState((editingMr?.phone || '').replace(/^\+91\s*/, ''));
  const [mobile2, setMobile2] = useState((editingMr?.phone2 || '').replace(/^\+91\s*/, ''));
  const [emailId, setEmailId] = useState(editingMr?.email || '');

  const [mrZone, setMrZone] = useState(editingMr?.zone || '');
  const [territory, setTerritory] = useState(editingMr?.territory || '');
  const [joiningDate, setJoiningDate] = useState(editingMr?.joiningDate || '');

  const [idProofType, setIdProofType] = useState(editingMr?.idType || editingMr?.idProofType || '');
  const [idProofNumber, setIdProofNumber] = useState(editingMr?.idNumber || editingMr?.idProofNumber || '');
  const [idFileName, setIdFileName] = useState('');
  const [idFileUrl, setIdFileUrl] = useState('');

  const [username, setUsername] = useState(editingMr?.username || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [status, setStatus] = useState(editingMr?.status || 'Active');
  const [remarks, setRemarks] = useState(editingMr?.remarks || '');
  const [photoUrl, setPhotoUrl] = useState(editingMr?.photo || null);
  const [dbTerritories, setDbTerritories] = useState([]);

  // Prefill form states if in editing mode
  useEffect(() => {
    if (editingMr) {
      setMrCode(editingMr.code || '');
      setMrName(editingMr.name || '');
      setDob(editingMr.dob || '');
      setStateName(editingMr.state || '');
      setDistrict(editingMr.district || '');
      setCompleteAddress(editingMr.address || '');
      setMobile1((editingMr.phone || '').replace(/^\+91\s*/, ''));
      setMobile2((editingMr.phone2 || '').replace(/^\+91\s*/, ''));
      setEmailId(editingMr.email || '');
      setMrZone(editingMr.zone || '');
      setTerritory(editingMr.territory || '');
      setJoiningDate(editingMr.joiningDate || '');
      setIdProofType(editingMr.idType || editingMr.idProofType || 'Aadhaar Card');
      setIdProofNumber(editingMr.idNumber || editingMr.idProofNumber || '');
      setIdFileName(editingMr.idProofFileName || '');
      setIdFileUrl(editingMr.idProofUrl || '');
      setUsername(editingMr.username || '');
      setPassword('');
      setConfirmPassword('');
      setStatus(editingMr.status || 'Active');
      setRemarks(editingMr.remarks || '');
      setPhotoUrl(editingMr.photo || editingMr.photoUrl || null);
    }
  }, [editingMr]);

  // States & Districts loaded from API
  const [statesList, setStatesList] = useState([]);
  const [districtsList, setDistrictsList] = useState([]);

  // Auto-generate code and username for new MR
  useEffect(() => {
    if (!editingMr) {
      setMrCode(nextMrCode || 'MR001');
    }
  }, [editingMr, nextMrCode]);

  // Fetch States and Districts on mount
  useEffect(() => {
    fetch('https://raw.githubusercontent.com/sab99r/Indian-States-And-Districts/master/states-and-districts.json')
      .then(res => res.json())
      .then(data => {
        if (data && data.states) {
          setStatesList(data.states);
          const activeState = editingMr?.state || 'West Bengal';
          setStateName(activeState);
          
          const found = data.states.find(s => s.state.toLowerCase() === activeState.toLowerCase());
          if (found) {
            setDistrictsList(found.districts);
            setDistrict(editingMr?.district || 'Kolkata');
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
        const activeState = editingMr?.state || 'West Bengal';
        setStateName(activeState);
        const found = fallback.find(s => s.state.toLowerCase() === activeState.toLowerCase());
        if (found) {
          setDistrictsList(found.districts);
          setDistrict(editingMr?.district || 'Kolkata');
        }
      });
  }, [editingMr]);

  // Fetch territories from Territory Master
  useEffect(() => {
    fetch(`${API_BASE_URL}/api/territories`)
      .then(res => res.ok ? res.json() : [])
      .then(data => {
        if (Array.isArray(data)) setDbTerritories(data);
      })
      .catch(() => {});
  }, []);

  // Handle State selection change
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

  // Auto-generate username when MR name changes
  useEffect(() => {
    if (!editingMr && mrName.trim()) {
      const formattedName = mrName.toLowerCase().trim().replace(/\s+/g, '.');
      const suffix = mrCode ? mrCode.toLowerCase().replace('mr', '') : '';
      setUsername(`${formattedName}${suffix ? '.' + suffix : ''}`);
    } else if (!editingMr) {
      setUsername('');
    }
  }, [mrName, mrCode, editingMr]);

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleIdProofUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIdFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setIdFileUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleReset = () => {
    if (editingMr) {
      setMrName(editingMr.name || '');
      setDob(editingMr.dob || '');
      setStateName(editingMr.state || '');
      setDistrict(editingMr.district || '');
      setCompleteAddress(editingMr.address || '');
      setMobile1((editingMr.phone || '').replace(/^\+91\s*/, ''));
      setMobile2((editingMr.phone2 || '').replace(/^\+91\s*/, ''));
      setEmailId(editingMr.email || '');
      setMrZone(editingMr.zone || 'East Zone');
      setTerritory(editingMr.territory || '');
      setJoiningDate(editingMr.joiningDate || '');
      setIdProofType(editingMr.idType || 'Aadhaar Card');
      setIdProofNumber(editingMr.idNumber || '');
      setIdFileName('');
      setUsername(editingMr.username || '');
      setPassword(editingMr.password || '');
      setConfirmPassword(editingMr.password || '');
      setStatus(editingMr.status || 'Active');
      setRemarks(editingMr.remarks || '');
      setPhotoUrl(editingMr.photo || null);
      
      // Reset district list based on state
      const found = statesList.find(s => s.state === editingMr.state);
      setDistrictsList(found ? found.districts : []);
    } else {
      setMrName('');
      setDob('');
      setStateName('West Bengal');
      setCompleteAddress('');
      setMobile1('');
      setMobile2('');
      setEmailId('');
      setMrZone('');
      setTerritory('');
      setJoiningDate('');
      setIdProofType('');
      setIdProofNumber('');
      setIdFileName('');
      setIdFileUrl('');
      setUsername('');
      setPassword('');
      setConfirmPassword('');
      setStatus('Active');
      setRemarks('');
      setPhotoUrl(null);
      setMrCode(nextMrCode || 'MR001');

      const found = statesList.find(s => s.state === 'West Bengal');
      setDistrictsList(found ? found.districts : []);
      setDistrict('Kolkata');
    }
  };

  const handleSubmit = (e, andNew = false) => {
    if (e) e.preventDefault();

    // Required fields check
    if (!mrName.trim()) {
      alert('MR Name is required');
      return;
    }
    if (!dob) {
      alert('Date of Birth is required');
      return;
    }
    if (!completeAddress.trim()) {
      alert('Complete Address is required');
      return;
    }
    if (!mobile1.trim()) {
      alert('Mobile Number 1 is required');
      return;
    }
    
    // Mobile number validation
    const cleanMobile1 = mobile1.replace(/\D/g, '');
    if (cleanMobile1.length !== 10) {
      alert('Mobile Number 1 must be exactly 10 digits.');
      return;
    }
    if (mobile2.trim()) {
      const cleanMobile2 = mobile2.replace(/\D/g, '');
      if (cleanMobile2.length !== 10) {
        alert('Mobile Number 2 must be exactly 10 digits.');
        return;
      }
    }

    if (!emailId.trim()) {
      alert('Email ID is required');
      return;
    }
    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailId.trim())) {
      alert('Please enter a valid Email ID.');
      return;
    }
    if (!joiningDate) {
      alert('Joining Date is required');
      return;
    }
    if (!username.trim()) {
      alert('Username is required');
      return;
    }
    if (!editingMr && !password.trim()) {
      alert('Password is required');
      return;
    }
    if (password && password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    const mrData = {
      ...editingMr,
      code: mrCode,
      name: mrName.toUpperCase(),
      dob,
      country,
      state: stateName,
      district,
      address: completeAddress,
      phone: mobile1,
      phone2: mobile2,
      email: emailId,
      zone: mrZone,
      territory,
      joiningDate,
      idProofType: idProofType,
      idProofNumber: idProofNumber,
      idProofUrl: idFileUrl || '',
      idProofFileName: idFileName || '',
      username,
      ...(password && { password }),
      status,
      remarks,
      photoUrl: photoUrl || ''
    };

    onSave(mrData);

    if (andNew) {
      handleReset();
    }
  };

  return (
    <div className="add-mr-wrapper">
      <style>{`
        .add-mr-wrapper {
          width: 100%;
          box-sizing: border-box;
          font-family: 'Inter', -apple-system, sans-serif;
          text-align: left;
          color: #1e293b;
        }

        /* Header section breadcrumbs */
        .add-mr-header {
          margin-bottom: 20px;
        }
        .page-title h2 {
          font-size: 1.25rem;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 4px 0;
        }
        .breadcrumbs {
          font-size: 0.72rem;
          font-weight: 600;
          color: #64748b;
        }
        .breadcrumbs .active {
          color: #b71c1c;
          font-weight: 700;
        }

        /* Form Header Bar matching screenshot */
        .form-header-bar {
          background-color: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 10px;
          padding: 8px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.02);
        }
        .form-header-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .header-icon-box {
          background-color: #4f46e5;
          color: white;
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .form-header-left span {
          font-size: 0.82rem;
          font-weight: 800;
          color: #1e1b4b;
        }

        .header-actions-bar {
          display: flex;
          gap: 8px;
        }

        /* Button styles */
        .btn-solid-blue {
          background-color: #4f46e5;
          color: white;
          border: none;
          height: 34px;
          padding: 0 14px;
          border-radius: 6px;
          font-size: 0.76rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: background 0.2s;
        }
        .btn-solid-blue:hover {
          background-color: #3b35b3;
        }

        .btn-solid-green {
          background-color: #16a34a;
          color: white;
          border: none;
          height: 34px;
          padding: 0 14px;
          border-radius: 6px;
          font-size: 0.76rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: background 0.2s;
        }
        .btn-solid-green:hover {
          background-color: #117835;
        }

        .btn-solid-orange {
          background-color: #ea580c;
          color: white;
          border: none;
          height: 34px;
          padding: 0 14px;
          border-radius: 6px;
          font-size: 0.76rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: background 0.2s;
        }
        .btn-solid-orange:hover {
          background-color: #b84307;
        }

        .btn-solid-red {
          background-color: #ef4444;
          color: white;
          border: none;
          height: 34px;
          padding: 0 14px;
          border-radius: 6px;
          font-size: 0.76rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: background 0.2s;
        }
        .btn-solid-red:hover {
          background-color: #c93535;
        }

        /* Form layout grid split */
        .form-body-split {
          display: grid;
          grid-template-columns: 2.2fr 1fr;
          gap: 20px;
        }

        .form-section-card {
          background-color: #ffffff;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02);
          margin-bottom: 20px;
          padding: 20px;
        }

        .section-title {
          font-size: 0.82rem;
          font-weight: 800;
          color: #1e1b4b;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
          border-bottom: 1.5px solid #f1f5f9;
          padding-bottom: 6px;
        }
        .section-title svg {
          color: #4f46e5;
        }

        /* Form groups and grid */
        .fields-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        .fields-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        .form-group-full {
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

        .form-input, .form-select, .form-textarea {
          width: 100%;
          box-sizing: border-box;
          height: 38px;
          background-color: #fcfaf6;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 0 12px;
          font-size: 0.78rem;
          font-weight: 600;
          color: #1e293b;
          outline: none;
          transition: all 0.2s;
        }
        .form-textarea {
          height: 70px;
          padding: 8px 12px;
          resize: none;
          font-family: inherit;
        }
        .form-input:focus, .form-select:focus, .form-textarea:focus {
          border-color: #4f46e5;
          background-color: #ffffff;
        }

        /* Read-only MR Code field with Lock */
        .form-input-readonly {
          background-color: #f1f5f9;
          color: #64748b;
          cursor: not-allowed;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 12px;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          height: 38px;
          font-size: 0.78rem;
          font-weight: 600;
        }
        .form-input-readonly svg {
          color: #94a3b8;
        }

        /* Dropdown Select with checkmark icon */
        .select-with-icon {
          position: relative;
          width: 100%;
        }
        .select-with-icon .form-select {
          padding-right: 36px;
        }
        .select-checkmark-icon {
          position: absolute;
          right: 28px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          pointer-events: none;
        }

        /* Inputs with left icon */
        .input-with-icon-left {
          position: relative;
          width: 100%;
        }
        .input-with-icon-left .input-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #64748b;
          display: flex;
          align-items: center;
          pointer-events: none;
        }
        .input-with-icon-left .form-input {
          padding-left: 36px;
        }

        /* Password Input Wrapper with toggle eye */
        .password-input-wrapper {
          display: flex;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          background-color: #fcfaf6;
          height: 38px;
          align-items: center;
          padding-right: 8px;
          padding-left: 12px;
          gap: 10px;
          width: 100%;
          box-sizing: border-box;
        }
        .password-input-wrapper .input-icon {
          color: #64748b;
          display: flex;
          align-items: center;
          pointer-events: none;
        }
        .password-input-wrapper .form-input {
          border: none;
          height: 100%;
          background: transparent;
          padding: 0;
        }
        .password-toggle-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #64748b;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* File attach block */
        .file-attach-group {
          display: flex;
          align-items: center;
          gap: 12px;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          height: 38px;
          padding: 0 12px;
          background-color: #fcfaf6;
          box-sizing: border-box;
          position: relative;
        }
        .file-attach-label {
          background-color: #f1f5f9;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          font-size: 0.7rem;
          font-weight: 700;
          padding: 4px 10px;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .file-attach-group input[type="file"] {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          cursor: pointer;
        }
        .file-name-span {
          font-size: 0.68rem;
          color: #64748b;
          font-weight: 600;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          flex-grow: 1;
        }

        /* Aadhaar card mock styles */
        .aadhaar-mock-container {
          display: flex;
          align-items: center;
          justify-content: center;
          padding-left: 10px;
        }
        .aadhaar-mock-card {
          width: 195px;
          height: 118px;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          background-color: #fffffb;
          box-shadow: 0 4px 10px rgba(0,0,0,0.04);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          position: relative;
        }
        .aadhaar-top-strip {
          height: 5px;
          background: linear-gradient(90deg, #ff9933 0%, #ffffff 50%, #128807 100%);
        }
        .aadhaar-header-text {
          font-size: 0.32rem;
          font-weight: 800;
          color: #b71c1c;
          text-align: center;
          padding: 2px 0 1px 0;
          border-bottom: 0.5px solid #e2e8f0;
          letter-spacing: 0.1px;
        }
        .aadhaar-body {
          display: flex;
          padding: 5px 6px 3px 6px;
          flex-grow: 1;
          gap: 6px;
        }
        .aadhaar-photo-box {
          width: 34px;
          height: 40px;
          border: 0.5px solid #cbd5e1;
          background-color: #f1f5f9;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 2px;
        }
        .aadhaar-info-lines {
          display: flex;
          flex-direction: column;
          gap: 1px;
          flex-grow: 1;
        }
        .aadhaar-line {
          font-size: 0.32rem;
          font-weight: 700;
          color: #334155;
          line-height: 1.1;
        }
        .aadhaar-line-bold {
          font-size: 0.34rem;
          font-weight: 800;
          color: #1e293b;
        }
        .aadhaar-number-line {
          font-size: 0.46rem;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: 0.5px;
          margin-top: 4px;
          text-align: center;
        }
        .aadhaar-bottom-strip {
          background-color: #b71c1c;
          color: white;
          font-size: 0.3rem;
          font-weight: 800;
          text-align: center;
          padding: 2px 0;
          letter-spacing: 0.2px;
          text-transform: uppercase;
        }
        .aadhaar-barcode-box {
          width: 14px;
          height: 38px;
          border-left: 0.5px dashed #cbd5e1;
          display: flex;
          flex-direction: column;
          justify-content: space-around;
          padding-left: 3px;
        }
        .barcode-line-seg {
          height: 1px;
          background-color: #000;
        }

        /* Photo Upload Container (vertical fill/align) */
        .photo-upload-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border: 1px dashed #cbd5e1;
          border-radius: 12px;
          background-color: #fcfaf6;
          padding: 30px 24px;
          text-align: center;
          box-sizing: border-box;
          height: calc(100% - 40px);
          min-height: 290px;
        }
        .avatar-placeholder-circle {
          width: 155px;
          height: 185px;
          border-radius: 12px;
          background-color: #e2e8f0;
          border: 1.5px solid #cbd5e1;
          box-shadow: 0 4px 10px rgba(0,0,0,0.06);
          overflow: hidden;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .avatar-placeholder-circle img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .upload-photo-btn {
          background-color: #f5f3ff;
          color: #4f46e5;
          border: 1px solid #c084fc;
          height: 32px;
          padding: 0 16px;
          border-radius: 6px;
          font-size: 0.72rem;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          position: relative;
          transition: background-color 0.2s;
        }
        .upload-photo-btn:hover {
          background-color: #ede9fe;
        }
        .upload-photo-btn input[type="file"] {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          cursor: pointer;
        }

        /* Form Subtext green/error styles */
        .form-subtext-success {
          font-size: 0.64rem;
          color: #16a34a;
          font-weight: 700;
          margin-top: 4px;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        /* Radio buttons status group */
        .status-radio-group {
          display: flex;
          gap: 16px;
          height: 38px;
          align-items: center;
        }
        .radio-label {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.78rem;
          font-weight: 700;
          color: #475569;
          cursor: pointer;
        }
        .radio-label input[type="radio"] {
          accent-color: #16a34a;
          cursor: pointer;
          width: 16px;
          height: 16px;
        }

        /* Footer Audit Details banner */
        .form-footer-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 14px;
          border-top: 1.5px solid #f1f5f9;
          margin-top: 10px;
          font-size: 0.72rem;
          font-weight: 700;
          width: 100%;
        }
        .footer-mandatory-text {
          color: #b45309;
          background-color: #fffbeb;
          padding: 6px 12px;
          border-radius: 6px;
          border: 1px solid #fef3c7;
        }
        .footer-audit-text {
          color: #64748b;
        }

        /* Mobile number group box */
        .prefix-input-group {
          display: flex;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          overflow: hidden;
          background-color: #fcfaf6;
          height: 38px;
          align-items: center;
          width: 100%;
          box-sizing: border-box;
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
          width: 44px;
          height: 100%;
          flex-shrink: 0;
        }
        .prefix-input-group .form-input {
          border: none;
          height: 100%;
          background: transparent;
          width: 100%;
          padding: 0 12px;
        }
      `}</style>

      {/* Header section breadcrumbs */}
      <div className="add-mr-header">
        <div className="page-title">
          <h2>Medical Representative (MR) Master</h2>
          <div className="breadcrumbs">
            Dashboard &gt; Master &gt; MR Master &gt; <span className="active">{editingMr ? 'Edit MR' : 'Add New MR'}</span>
          </div>
        </div>
      </div>

      <form onSubmit={(e) => handleSubmit(e, false)}>
        
        {/* Form Action Header Bar inside form */}
        <div className="form-header-bar">
          <div className="form-header-left">
            <div className="header-icon-box">
              <AssignmentIndIcon />
            </div>
            <span>MR Information Form</span>
          </div>
          <div className="header-actions-bar">
            <button type="button" className="btn-solid-blue" onClick={(e) => handleSubmit(e, false)}>
              <SaveIcon /> {editingMr ? 'Edit MR' : 'Save MR'}
            </button>
            {!editingMr && (
              <button type="button" className="btn-solid-green" onClick={(e) => handleSubmit(e, true)}>
                <PlusIconHeader /> Save & New
              </button>
            )}
            <button type="button" className="btn-solid-orange" onClick={handleReset}>
              <RefreshIcon /> Reset
            </button>
            <button type="button" className="btn-solid-red" onClick={onCancel}>
              <CloseIcon /> Cancel
            </button>
          </div>
        </div>

        {/* Top Split: Left Column (Personal + Address + Contact), Right Column (Photograph) */}
        <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr', gap: '20px', marginBottom: '20px' }}>
          
          {/* Left Container */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* 1. Personal Information */}
            <div className="form-section-card" style={{ marginBottom: 0 }}>
              <div className="section-title">
                <UserIcon /> 1. Personal Information
              </div>
              <div className="fields-grid-3">
                <div className="form-group">
                  <label className="form-label">MR Code (Auto)</label>
                  <div className="form-input-readonly">
                    <span>{mrCode}</span>
                    <LockIcon />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">MR Name<span className="required-star">*</span></label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="Enter MR Full Name" 
                    value={mrName} 
                    onChange={e => setMrName(e.target.value)} 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Date of Birth<span className="required-star">*</span></label>
                  <input 
                    type="date" 
                    className="form-input" 
                    value={dob} 
                    onChange={e => setDob(e.target.value)} 
                  />
                </div>
              </div>
            </div>

            {/* 2. Address Information & 3. Contact Information side-by-side */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              
              {/* 2. Address Information */}
              <div className="form-section-card" style={{ marginBottom: 0 }}>
                <div className="section-title">
                  <MapPinIcon /> 2. Address Information
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="fields-grid-3">
                    <div className="form-group">
                      <label className="form-label">Country<span className="required-star">*</span></label>
                      <div className="select-with-icon">
                        <select className="form-select" value="India" disabled style={{ backgroundColor: '#f1f5f9', cursor: 'not-allowed' }}>
                          <option value="India">India</option>
                        </select>
                        <div className="select-checkmark-icon">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </div>
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">State<span className="required-star">*</span></label>
                      <div className="select-with-icon">
                        <select className="form-select" value={stateName} onChange={e => handleStateChange(e.target.value)}>
                          <option value="">Select State</option>
                          {statesList.map(s => (
                            <option key={s.state} value={s.state}>{s.state}</option>
                          ))}
                        </select>
                        <div className="select-checkmark-icon">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </div>
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">District<span className="required-star">*</span></label>
                      <div className="select-with-icon">
                        <select className="form-select" value={district} onChange={e => setDistrict(e.target.value)}>
                          <option value="">Select District</option>
                          {districtsList.map(d => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                        <div className="select-checkmark-icon">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Complete Address<span className="required-star">*</span></label>
                    <textarea 
                      className="form-textarea" 
                      placeholder="Enter Full Address (House No., Street, Area, Landmark, etc.)"
                      value={completeAddress}
                      onChange={e => setCompleteAddress(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* 3. Contact Information */}
              <div className="form-section-card" style={{ marginBottom: 0 }}>
                <div className="section-title">
                  <PhoneIcon /> 3. Contact Information
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="fields-grid-2">
                    <div className="form-group">
                      <label className="form-label">Mobile Number 1<span className="required-star">*</span></label>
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
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email ID<span className="required-star">*</span></label>
                    <div className="input-with-icon-left">
                      <div className="input-icon">
                        <EnvelopeIcon />
                      </div>
                      <input 
                        type="email" 
                        className="form-input" 
                        placeholder="example@gmail.com" 
                        value={emailId} 
                        onChange={e => setEmailId(e.target.value)} 
                      />
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Right Container: Photograph */}
          <div className="form-section-card" style={{ marginBottom: 0, height: '100%', boxSizing: 'border-box' }}>
            <div className="section-title">
              <CameraIcon /> 14. MR Photograph
            </div>
            <div className="photo-upload-box">
              <div className="avatar-placeholder-circle" style={{ overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #cbd5e1' }}>
                {photoUrl ? (
                  <img src={photoUrl} alt="MR Avatar Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </div>
                )}
              </div>
              
              <button type="button" className="upload-photo-btn">
                <CameraIcon /> Upload Photo
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handlePhotoUpload} 
                />
              </button>
              <div style={{ color: '#64748b', fontSize: '0.65rem', fontWeight: 700, marginTop: '8px' }}>
                JPG / PNG (Max 2MB)
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Split: Spanning full width in 2-column grids */}
        
        {/* Row 3: 4. Sales Details & 5. ID Proof side-by-side */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.3fr', gap: '20px', marginBottom: '20px' }}>
          
          {/* 4. Sales / Working Details */}
          <div className="form-section-card" style={{ marginBottom: 0 }}>
            <div className="section-title">
              <BriefcaseIcon /> 4. Sales / Working Details
            </div>
            <div className="fields-grid-3">
              <div className="form-group">
                <label className="form-label">MR Zone<span className="required-star">*</span></label>
                <select className="form-select" value={mrZone} onChange={e => setMrZone(e.target.value)}>
                  <option value="East Zone">East Zone</option>
                  <option value="West Zone">West Zone</option>
                  <option value="North Zone">North Zone</option>
                  <option value="South Zone">South Zone</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Territory (Optional)</label>
                <select className="form-select" value={territory} onChange={e => setTerritory(e.target.value)}>
                  <option value="">Select Territory</option>
                  {dbTerritories.filter(t => t.status === 'Active' || !t.status).map((t, idx) => (
                    <option key={idx} value={t.name}>{t.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Joining Date<span className="required-star">*</span></label>
                <input 
                  type="date" 
                  className="form-input" 
                  value={joiningDate} 
                  onChange={e => setJoiningDate(e.target.value)} 
                />
              </div>
            </div>
          </div>

          {/* 5. Identity / ID Proof Details */}
          <div className="form-section-card" style={{ marginBottom: 0 }}>
            <div className="section-title">
              <ShieldIcon /> 5. Identity / ID Proof Details
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 0.75fr', gap: '10px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <div className="form-group">
                    <label className="form-label">ID Proof Type</label>
                    <select className="form-select" value={idProofType} onChange={e => setIdProofType(e.target.value)}>
                      <option value="Aadhaar Card">Aadhaar Card</option>
                      <option value="PAN Card">PAN Card</option>
                      <option value="Voter ID">Voter ID</option>
                      <option value="Passport">Passport</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">ID Proof Number</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="1234 5678 9876" 
                      value={idProofNumber} 
                      onChange={e => setIdProofNumber(e.target.value)} 
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Attach ID Proof</label>
                  <div className="file-attach-group" style={{ margin: 0 }}>
                    <label className="file-attach-label">
                      Choose File
                      <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleIdProofUpload} />
                    </label>
                    <span className="file-name-span">
                      {idFileName || 'No file chosen'}
                    </span>
                  </div>
                </div>
              </div>

              {/* ID proof preview display */}
              <div className="aadhaar-mock-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {idFileUrl ? (
                  <div style={{ width: '100%', height: '100%', borderRadius: '8px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed #cbd5e1', backgroundColor: '#f8fafc' }}>
                    {idFileUrl.startsWith('data:application/pdf') || (idFileName && idFileName.toLowerCase().endsWith('.pdf')) ? (
                      <div style={{ textAlign: 'center', padding: '20px' }}>
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="1.5" style={{ marginBottom: '10px' }}>
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                          <polyline points="14 2 14 8 20 8"></polyline>
                        </svg>
                        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#1e293b', maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{idFileName || 'PDF Document'}</div>
                        <div style={{ fontSize: '0.68rem', color: '#64748b', marginTop: '4px' }}>Click Choose File to replace</div>
                      </div>
                    ) : (
                      <img src={idFileUrl} alt="Attached ID Proof Document" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    )}
                  </div>
                ) : (
                  <div style={{ width: '100%', height: '100%', borderRadius: '8px', border: '2px dashed #e2e8f0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px', backgroundColor: '#f8fafc', color: '#94a3b8' }}>
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ marginBottom: '8px' }}>
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="12" y1="18" x2="12" y2="12"></line>
                      <line x1="9" y1="15" x2="15" y2="15"></line>
                    </svg>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>No Document Attached</span>
                    <span style={{ fontSize: '0.62rem', marginTop: '2px', textAlign: 'center' }}>Upload a file to see preview here</span>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Row 4: 6. Login Credentials & 7. Status & Notes side-by-side */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '20px', marginBottom: '20px' }}>
          
          {/* 6. Login Credentials */}
          <div className="form-section-card" style={{ marginBottom: 0 }}>
            <div className="section-title">
              <KeyIcon /> 6. Login Credentials
            </div>
            <div className="fields-grid-3">
              <div className="form-group">
                <label className="form-label">Username<span className="required-star">*</span></label>
                <div className="input-with-icon-left">
                  <div className="input-icon">
                    <UserIcon />
                  </div>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={username} 
                    onChange={e => setUsername(e.target.value)} 
                  />
                </div>
                {username && (
                  <div className="form-subtext-success">
                    <CheckCircleIcon /> Username is available
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Password<span className="required-star">*</span></label>
                <div className="password-input-wrapper">
                  <div className="input-icon">
                    <LockIcon />
                  </div>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    className="form-input" 
                    value={password} 
                    onChange={e => setPassword(e.target.value)} 
                  />
                  <button 
                    type="button" 
                    className="password-toggle-btn"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <EyeIcon />
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Confirm Password<span className="required-star">*</span></label>
                <div className="password-input-wrapper">
                  <div className="input-icon">
                    <LockIcon />
                  </div>
                  <input 
                    type={showConfirmPassword ? "text" : "password"} 
                    className="form-input" 
                    value={confirmPassword} 
                    onChange={e => setConfirmPassword(e.target.value)} 
                  />
                  <button 
                    type="button" 
                    className="password-toggle-btn"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <EyeIcon />
                  </button>
                </div>
                {password && confirmPassword && password === confirmPassword && (
                  <div className="form-subtext-success">
                    <CheckCircleIcon /> Passwords match
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 7. Status & Notes */}
          <div className="form-section-card" style={{ marginBottom: 0 }}>
            <div className="section-title">
              <StatusIcon /> 7. Status & Notes
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">Status<span className="required-star">*</span></label>
                <div className="status-radio-group">
                  <label className="radio-label">
                    <input 
                      type="radio" 
                      name="mr_status" 
                      value="Active" 
                      checked={status === 'Active'}
                      onChange={() => setStatus('Active')}
                    />
                    Active
                  </label>
                  <label className="radio-label">
                    <input 
                      type="radio" 
                      name="mr_status" 
                      value="Inactive" 
                      checked={status === 'Inactive'}
                      onChange={() => setStatus('Inactive')}
                    />
                    Inactive
                  </label>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Remarks (Optional)</label>
                <textarea 
                  className="form-textarea" 
                  placeholder="Enter any remarks about MR..."
                  value={remarks}
                  onChange={e => setRemarks(e.target.value)}
                  style={{ height: '38px' }}
                />
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Footer details */}
        <div className="form-footer-row">
          <div className="footer-mandatory-text">
            Note: Fields marked with * are mandatory.
          </div>
          <div className="footer-audit-text">
            Created By: Admin User &nbsp;&nbsp;|&nbsp;&nbsp; Created On: 20/05/2025 03:45 PM
          </div>
        </div>

      </form>
    </div>
  );
};

export default AddMr;

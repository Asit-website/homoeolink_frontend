import React, { useState, useEffect } from 'react';

// Icons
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

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const EyeOffIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
    <line x1="1" y1="1" x2="23" y2="23"></line>
  </svg>
);

const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const ShieldIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

const CameraIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
    <circle cx="12" cy="13" r="4"></circle>
  </svg>
);

const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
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

const AddUser = ({ editingUser, onSave, onCancel, currentUserRole }) => {
  const loggedInUser = (() => {
    try {
      const saved = sessionStorage.getItem('homoeolink_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  })();

  const effectiveRole = currentUserRole || loggedInUser?.role || '';
  const isMasterAdmin = effectiveRole === 'master_admin' || effectiveRole === 'Master Admin';

  // Form state fields
  const [userName, setUserName] = useState('');
  const [dob, setDob] = useState('');
  
  const [country] = useState('India');
  const [stateName, setStateName] = useState('');
  const [district, setDistrict] = useState('');
  const [address, setAddress] = useState('');

  // States & Districts loaded from API
  const [statesList, setStatesList] = useState([]);
  const [districtsList, setDistrictsList] = useState([]);

  // Fetch States and Districts on mount
  useEffect(() => {
    fetch('https://raw.githubusercontent.com/sab99r/Indian-States-And-Districts/master/states-and-districts.json')
      .then(res => res.json())
      .then(data => {
        if (data && data.states) {
          setStatesList(data.states);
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
      });
  }, []);

  // Prefill form states if in editing mode
  useEffect(() => {
    if (editingUser) {
      setUserName(editingUser.name || '');
      setDob(editingUser.dob || '');
      setStateName(editingUser.state || '');
      setDistrict(editingUser.district || '');
      setAddress(editingUser.address || '');
      setMobile1(editingUser.phone || '');
      setMobile2(editingUser.phone2 || '');
      setEmail(editingUser.email || '');
      
      const roleMappingRev = {
        'admin': 'Admin',
        'order_processing': 'Order Processing',
        'payment_management': 'Payment Management',
        'digital_user': 'Digital User'
      };
      setUserRole(roleMappingRev[editingUser.role] || editingUser.role || '');
      
      setDepartment(editingUser.department || '');
      setIdProofType(editingUser.idProofType || '');
      setIdProofNumber(editingUser.idProofNumber || '');
      setIdProofFileUrl(editingUser.idProofUrl || '');
      setIdProofFileName(editingUser.idProofFileName || '');
      setLoginUsername(editingUser.username || '');
      setPhotoUrl(editingUser.photoUrl || editingUser.photo || null);
      setPaymentManagementAccess(editingUser.paymentManagementAccess || false);
      setOrderManagementAccess(editingUser.orderManagementAccess || false);
    } else {
      handleReset();
    }
  }, [editingUser]);

  // Set districts when stateName changes or pre-fills
  useEffect(() => {
    if (stateName && statesList.length > 0) {
      const foundState = statesList.find(s => s.state === stateName);
      if (foundState) {
        setDistrictsList(foundState.districts);
        if (editingUser && editingUser.district && district === '') {
          setDistrict(editingUser.district);
        }
      }
    }
  }, [stateName, statesList, editingUser]);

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

  const [mobile1, setMobile1] = useState('');
  const [mobile2, setMobile2] = useState('');
  const [email, setEmail] = useState('');

  const [userRole, setUserRole] = useState('');
  const [department, setDepartment] = useState('');
  const [paymentManagementAccess, setPaymentManagementAccess] = useState(false);
  const [orderManagementAccess, setOrderManagementAccess] = useState(false);

  const [idProofType, setIdProofType] = useState('');
  const [idProofNumber, setIdProofNumber] = useState('');
  const [idProofFile, setIdProofFile] = useState(null);
  const [idProofFileUrl, setIdProofFileUrl] = useState('');
  const [idProofFileName, setIdProofFileName] = useState('');

  const [loginUsername, setLoginUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Photo state
  const [photoUrl, setPhotoUrl] = useState(null);

  // Handler for ID proof upload
  const handleIdProofUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIdProofFile(file);
      setIdProofFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setIdProofFileUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Clean form
  const handleReset = () => {
    setUserName('');
    setDob('');
    setStateName('');
    setDistrict('');
    setAddress('');
    setDistrictsList([]);
    setMobile1('');
    setMobile2('');
    setEmail('');
    setUserRole('');
    setDepartment('');
    setIdProofType('');
    setIdProofNumber('');
    setIdProofFile(null);
    setIdProofFileUrl('');
    setIdProofFileName('');
    setLoginUsername('');
    setPassword('');
    setConfirmPassword('');
    setPhotoUrl(null);
    setPaymentManagementAccess(false);
    setOrderManagementAccess(false);
  };

  // Submit handler
  const handleSubmit = (e, andNew = false) => {
    if (e) e.preventDefault();

    // Validations
    if (!userName.trim()) { alert('User Name is required.'); return; }
    if (!dob) { alert('Date of Birth is required.'); return; }
    if (!address.trim()) { alert('Address is required.'); return; }
    if (!mobile1.trim()) { alert('Mobile Number 1 is required.'); return; }
    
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

    if (!email.trim()) { alert('Email ID is required.'); return; }
    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      alert('Please enter a valid Email ID.');
      return;
    }

    if (!userRole) { alert('User Role is required.'); return; }
    if (userRole === 'Admin' && !isMasterAdmin) {
      alert('Only Master Admin can create or assign Admin user role.');
      return;
    }
    if (!department) { alert('Department is required.'); return; }
    if (!loginUsername.trim()) { alert('Login User Name is required.'); return; }
    if (!editingUser && !password) { alert('Password is required.'); return; }
    if (password && password !== confirmPassword) { alert('Passwords do not match.'); return; }

    const newUser = {
      ...(editingUser && { id: editingUser.id, status: editingUser.status }),
      name: userName.toUpperCase(),
      dob,
      role: userRole,
      department,
      email,
      phone: mobile1,
      phone2: mobile2,
      username: loginUsername,
      ...(password && { password: password }),
      idProofType,
      idProofNumber,
      idProofUrl: idProofFileUrl || '',
      idProofFileName: idProofFileName || '',
      address,
      photoUrl: photoUrl || '',
      state: stateName,
      district: district,
      paymentManagementAccess: userRole === 'Admin' ? paymentManagementAccess : false,
      orderManagementAccess: userRole === 'Admin' ? orderManagementAccess : false
    };

    onSave(newUser);

    if (andNew) {
      handleReset();
    }
  };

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

  return (
    <div className="add-user-wrapper">
      <style>{`
        .add-user-wrapper {
          width: 100%;
          box-sizing: border-box;
          font-family: 'Inter', -apple-system, sans-serif;
          text-align: left;
          color: #1e293b;
        }

        /* Header design styles */
        .add-user-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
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

        /* Action buttons bar at the top and bottom */
        .header-actions-bar {
          display: flex;
          gap: 10px;
        }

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
          background-color: #4338ca;
        }

        .btn-solid-green {
          background-color: #22c55e;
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
          background-color: #16a34a;
        }

        .btn-solid-orange {
          background-color: #ff9800;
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
          background-color: #f57c00;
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
          background-color: #dc2626;
        }

        /* Two columns body split */
        .form-body-split {
          display: grid;
          grid-template-columns: 2.2fr 1fr;
          gap: 20px;
        }

        .form-section-card {
          background-color: #ffffff;
          border-radius: 12px;
          border: 1px solid #f1f5f9;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02);
          margin-bottom: 20px;
          padding: 20px;
        }

        .section-title {
          font-size: 0.82rem;
          font-weight: 800;
          color: #3b0764;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
          border-bottom: 1.5px solid #faf5ff;
          padding-bottom: 6px;
        }
        .section-title svg {
          color: #7c3aed;
        }

        /* Input grid patterns */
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
          grid-column: span 3;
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
          border-color: #7c3aed;
          background-color: #ffffff;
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
        }
        .prefix-input-group .form-input {
          border: none;
          height: 100%;
          background: transparent;
        }

        /* Photo Upload Container */
        .photo-upload-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border: 1px dashed #cbd5e1;
          border-radius: 12px;
          background-color: #fcfaf6;
          padding: 24px;
          text-align: center;
        }
        .avatar-placeholder-circle {
          width: 140px;
          height: 140px;
          border-radius: 50%;
          background-color: #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          margin-bottom: 16px;
          border: 2px solid #ffffff;
          box-shadow: 0 4px 10px rgba(0,0,0,0.05);
        }
        .avatar-placeholder-circle img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .upload-photo-btn {
          border: 1.5px solid #4f46e5;
          color: #4f46e5;
          background-color: transparent;
          border-radius: 8px;
          height: 34px;
          padding: 0 16px;
          font-size: 0.76rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          position: relative;
          overflow: hidden;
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

        /* Password policies block layout */
        .policy-list-box {
          background-color: #f8fafc;
          border-radius: 8px;
          padding: 14px;
          border: 1px solid #e2e8f0;
        }
        .policy-title {
          font-size: 0.72rem;
          font-weight: 800;
          color: #475569;
          margin-bottom: 8px;
        }
        .policy-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.65rem;
          font-weight: 600;
          color: #16a34a;
          margin-bottom: 4px;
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
      `}</style>

      {/* Header section breadcrumbs & actions */}
      <div className="add-user-header">
        <div className="page-title">
          <h2>Internal User Master</h2>
          <div className="breadcrumbs">
            Dashboard &gt; User Management &gt; Internal User Master &gt; <span className="active">Add New User</span>
          </div>
        </div>

        <div className="header-actions-bar">
          <button type="button" className="btn-solid-blue" onClick={(e) => handleSubmit(e, false)}>
            <SaveIcon /> {editingUser ? 'Edit User' : 'Save User'}
          </button>
          <button type="button" className="btn-solid-green" onClick={(e) => handleSubmit(e, true)}>
            <PlusIcon /> Save & New
          </button>
          <button type="button" className="btn-solid-orange" onClick={handleReset}>
            <RefreshIcon /> Reset
          </button>
          <button type="button" className="btn-solid-red" onClick={onCancel}>
            <CloseIcon /> Cancel
          </button>
        </div>
      </div>

      {/* Two columns body split */}
      <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr', gap: '20px', marginBottom: '20px' }}>
        {/* Left Side: Personal Info & Address Info */}
        <div>
          {/* Section 1: Personal Info */}
          <div className="form-section-card" style={{ marginBottom: '20px' }}>
            <div className="section-title">
              <UserIcon /> 1. Personal Information
            </div>
            <div className="fields-grid-2">
              <div className="form-group">
                <label className="form-label">User Name<span className="required-star">*</span></label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Enter Full Name" 
                  value={userName} 
                  onChange={e => setUserName(e.target.value)} 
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

          {/* Section 2: Address Info */}
          <div className="form-section-card" style={{ marginBottom: 0 }}>
            <div className="section-title">
              <MapPinIcon /> 2. Address Information
            </div>
            <div className="fields-grid-3">
              <div className="form-group">
                <label className="form-label">Country<span className="required-star">*</span></label>
                <select className="form-select" value="India" disabled style={{ backgroundColor: '#f1f5f9', cursor: 'not-allowed' }}>
                  <option value="India">India</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">State<span className="required-star">*</span></label>
                <select className="form-select" value={stateName} onChange={e => handleStateChange(e.target.value)}>
                  <option value="">Select State</option>
                  {statesList.map(s => (
                    <option key={s.state} value={s.state}>{s.state}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">District<span className="required-star">*</span></label>
                <select className="form-select" value={district} onChange={e => setDistrict(e.target.value)}>
                  <option value="">Select District</option>
                  {districtsList.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div className="form-group form-group-full">
                <label className="form-label">Complete Address<span className="required-star">*</span></label>
                <textarea 
                  className="form-textarea" 
                  placeholder="Enter Complete Address" 
                  value={address} 
                  onChange={e => setAddress(e.target.value)} 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Photo Upload Box */}
        <div className="form-section-card" style={{ height: 'calc(100% - 42px)', boxSizing: 'border-box', marginBottom: 0 }}>
          <div className="section-title">
            <CameraIcon /> 14. User Photograph
          </div>
          
          <div className="photo-upload-box" style={{ height: 'calc(100% - 46px)', justifyContent: 'center' }}>
            <div className="avatar-placeholder-circle">
              {photoUrl ? (
                <img src={photoUrl} alt="User Avatar Preview" />
              ) : (
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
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

      {/* Row 2: Contact Info & Role/Access side-by-side */}
      <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr', gap: '20px', marginBottom: '20px' }}>
        {/* Section 3: Contact Info */}
        <div className="form-section-card" style={{ marginBottom: 0 }}>
          <div className="section-title">
            <PhoneIcon /> 3. Contact Information
          </div>
          <div className="fields-grid-3" style={{ gridTemplateColumns: '1.2fr 1.2fr 1.6fr' }}>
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

            <div className="form-group">
              <label className="form-label">Email ID<span className="required-star">*</span></label>
              <input 
                type="email" 
                className="form-input" 
                placeholder="Enter Email ID" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
              />
            </div>
          </div>
        </div>

        {/* Section 4: Role & Access */}
        <div className="form-section-card" style={{ marginBottom: 0 }}>
          <div className="section-title">
            <BriefcaseIcon /> 4. Role & Access
          </div>
          <div className="fields-grid-2">
            <div className="form-group">
              <label className="form-label">User Role<span className="required-star">*</span></label>
              <select className="form-select" value={userRole} onChange={e => setUserRole(e.target.value)}>
                <option value="">Select User Role</option>
                {isMasterAdmin && <option value="Admin">Admin</option>}
                <option value="Order Processing">Order Processing</option>
                <option value="Payment Management">Payment Management</option>
                <option value="Digital User">Digital User</option>
              </select>

              {userRole === 'Admin' && (
                <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input 
                      type="checkbox" 
                      id="paymentManagementAccess"
                      checked={paymentManagementAccess} 
                      onChange={e => setPaymentManagementAccess(e.target.checked)}
                      style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                    />
                    <label htmlFor="paymentManagementAccess" style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', cursor: 'pointer' }}>
                      Payment Management Access
                    </label>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input 
                      type="checkbox" 
                      id="orderManagementAccess"
                      checked={orderManagementAccess} 
                      onChange={e => setOrderManagementAccess(e.target.checked)}
                      style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                    />
                    <label htmlFor="orderManagementAccess" style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', cursor: 'pointer' }}>
                      Order Management Access
                    </label>
                  </div>
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Department<span className="required-star">*</span></label>
              <select className="form-select" value={department} onChange={e => setDepartment(e.target.value)}>
                <option value="">Select Department</option>
                <option value="IT">IT Department</option>
                <option value="Sales">Sales Department</option>
                <option value="Logistics">Logistics</option>
                <option value="Finance">Finance / Accounts</option>
                <option value="Administration">Administration</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Identity Proof Details (spans full width) */}
      <div className="form-section-card" style={{ marginBottom: '20px' }}>
        <div className="section-title">
          <ShieldIcon /> 5. Identity Proof Details
        </div>
        <div className="fields-grid-3">
          <div className="form-group">
            <label className="form-label">ID Proof Type</label>
            <select className="form-select" value={idProofType} onChange={e => setIdProofType(e.target.value)}>
              <option value="">Select ID Proof Type</option>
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
              placeholder="Enter ID Proof Number" 
              value={idProofNumber} 
              onChange={e => setIdProofNumber(e.target.value)} 
            />
          </div>

          <div className="form-group">
            <label className="form-label">Attach ID Proof</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div className="file-attach-group" style={{ flex: 1, margin: 0 }}>
                <span className="file-attach-label">Choose File</span>
                <span className="file-name-span">{idProofFileName || (idProofFile ? idProofFile.name : 'No file chosen')}</span>
                <input 
                  type="file" 
                  accept=".pdf,.jpg,.jpeg,.png" 
                  onChange={handleIdProofUpload} 
                />
              </div>
              {idProofFileUrl && (
                <div style={{ width: '80px', height: '46px', border: '1px solid #cbd5e1', borderRadius: '6px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc', flexShrink: 0 }}>
                  {idProofFileUrl.startsWith('data:application/pdf') || (idProofFileName && idProofFileName.toLowerCase().endsWith('.pdf')) ? (
                    <span style={{ fontSize: '0.62rem', fontWeight: 800, color: '#dc2626' }}>PDF DOC</span>
                  ) : (
                    <img src={idProofFileUrl} alt="ID Proof Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  )}
                </div>
              )}
            </div>
            <div style={{ color: '#64748b', fontSize: '0.62rem', fontWeight: 600, marginTop: '4px' }}>PDF / JPG / PNG (Max 2MB)</div>
          </div>
        </div>
      </div>

      {/* Row 4: Login Credentials (spans full width) */}
      <div className="form-section-card" style={{ marginBottom: '20px' }}>
        <div className="section-title">
          <ShieldIcon /> 6. Login Credentials
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="form-group">
              <label className="form-label">User Name<span className="required-star">*</span></label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Enter User Name" 
                value={loginUsername} 
                onChange={e => setLoginUsername(e.target.value)} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password<span className="required-star">*</span></label>
              <div style={{ display: 'flex', position: 'relative', alignItems: 'center' }}>
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  className="form-input" 
                  placeholder="Enter Password" 
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                />
                <button 
                  type="button" 
                  style={{ position: 'absolute', right: '10px', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#64748b' }}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Password<span className="required-star">*</span></label>
              <div style={{ display: 'flex', position: 'relative', alignItems: 'center' }}>
                <input 
                  type={showConfirmPassword ? 'text' : 'password'} 
                  className="form-input" 
                  placeholder="Confirm Password" 
                  value={confirmPassword} 
                  onChange={e => setConfirmPassword(e.target.value)} 
                />
                <button 
                  type="button" 
                  style={{ position: 'absolute', right: '10px', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#64748b' }}
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>
          </div>

          {/* Password Policy Box */}
          <div className="policy-list-box">
            <div className="policy-title">Password Policy</div>
            <div className="policy-item"><CheckIcon /> Minimum 8 characters</div>
            <div className="policy-item"><CheckIcon /> At least one uppercase letter</div>
            <div className="policy-item"><CheckIcon /> At least one lowercase letter</div>
            <div className="policy-item"><CheckIcon /> At least one number</div>
            <div className="policy-item"><CheckIcon /> At least one special character</div>
          </div>
        </div>
      </div>

      <div style={{ color: '#475569', fontSize: '0.72rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px', borderTop: '1px solid #cbd5e1', paddingTop: '16px', marginTop: '10px' }}>
        <span style={{ color: '#ef4444' }}>*</span> Note : Fields marked with * are mandatory.
      </div>

      {/* Bottom Action buttons row */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px', paddingBottom: '30px' }}>
        <button type="button" className="btn-solid-blue" onClick={(e) => handleSubmit(e, false)}>
          <SaveIcon /> {editingUser ? 'Edit User' : 'Save User'}
        </button>
        <button type="button" className="btn-solid-green" onClick={(e) => handleSubmit(e, true)}>
          <PlusIcon /> Save & New
        </button>
        <button type="button" className="btn-solid-orange" onClick={handleReset}>
          <RefreshIcon /> Reset
        </button>
        <button type="button" className="btn-solid-red" onClick={onCancel}>
          <CloseIcon /> Cancel
        </button>
      </div>
    </div>
  );
};

export default AddUser;

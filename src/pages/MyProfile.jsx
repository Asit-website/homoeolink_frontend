import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config';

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
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.5 19.5 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const BriefcaseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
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



const isValidDateOnly = (value) => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
};

const MyProfile = ({ userId, onProfileSaved, onCancel, showToast }) => {
  const [profileLoading, setProfileLoading] = useState(true);

  // Form fields state
  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('');
  const [country] = useState('India');
  const [stateName, setStateName] = useState('');
  const [district, setDistrict] = useState('');
  const [address, setAddress] = useState('');
  const [mobile1, setMobile1] = useState('');
  const [mobile2, setMobile2] = useState('');
  const [emailId, setEmailId] = useState('');
  const [department, setDepartment] = useState('');
  const [designation, setDesignation] = useState('');
  
  // Identity details
  const [idProofType, setIdProofType] = useState('Aadhar Card');
  const [idProofNumber, setIdProofNumber] = useState('');
  const [idProofFileUrl, setIdProofFileUrl] = useState('');
  const [idProofFileName, setIdProofFileName] = useState('');

  // Photo
  const [photoUrl, setPhotoUrl] = useState('');

  // Credentials
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // States & Districts list
  const [statesList, setStatesList] = useState([]);
  const [districtsList, setDistrictsList] = useState([]);

  // Fetch States list on mount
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

  // Fetch logged-in user details
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/users/${userId}`);
        if (response.ok) {
          const user = await response.json();
          setFullName(user.name || '');
          setDob(isValidDateOnly(user.dob) ? user.dob : '');
          setStateName(user.state || '');
          setDistrict(user.district || '');
          setAddress(user.address || '');
          setMobile1(user.phone || '');
          setMobile2(user.phone2 || '');
          setEmailId(user.email || '');
          setDepartment(user.department || '');
          setDesignation(user.designation || '');
          setIdProofType(user.idProofType || 'Aadhar Card');
          setIdProofNumber(user.idProofNumber || '');
          setIdProofFileUrl(user.idProofUrl || '');
          setIdProofFileName(user.idProofFileName || '');
          setPhotoUrl(user.photoUrl || '');
          setUsername(user.username || '');
          setPassword('');
          setConfirmPassword('');

          // Find state districts
          if (user.state) {
            const matchedState = statesList.find(s => s.state.toLowerCase() === user.state.toLowerCase());
            if (matchedState) {
              setDistrictsList(matchedState.districts || []);
            }
          }
        } else {
          showToast('Failed to load profile details.', 'error');
        }
      } catch (err) {
        console.error('Error fetching user profile:', err);
        showToast('Error loading profile details.', 'error');
      } finally {
        setProfileLoading(false);
      }
    };

    if (userId) {
      fetchUserProfile();
    }
  }, [userId, statesList]);

  // Load districts on state change
  const handleStateChange = (stateVal) => {
    setStateName(stateVal);
    setDistrict('');
    const matchedState = statesList.find(s => s.state === stateVal);
    if (matchedState) {
      setDistrictsList(matchedState.districts);
    } else {
      setDistrictsList([]);
    }
  };

  // Upload Photo handler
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

  // Upload ID Proof handler
  const handleIdProofUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setIdProofFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setIdProofFileUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username.trim()) {
      showToast('User ID (Username) is required.', 'warning');
      return;
    }
    if (password !== confirmPassword) {
      showToast('Passwords do not match.', 'error');
      return;
    }

    try {
      const payload = {
        name: fullName,
        // Clear legacy invalid values (for example, "0000-00-00") safely.
        dob: isValidDateOnly(dob) ? dob : null,
        country,
        state: stateName,
        district,
        address,
        phone: mobile1,
        phone2: mobile2,
        email: emailId,
        department,
        designation,
        idProofType,
        idProofNumber,
        idProofUrl: idProofFileUrl,
        idProofFileName,
        photoUrl,
        password,
        role: 'master_admin',
        status: 'Active'
      };

      const response = await fetch(`${API_BASE_URL}/api/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        showToast('Profile updated successfully!', 'success');
        if (onProfileSaved) {
          onProfileSaved(fullName, photoUrl);
        }
      } else {
        const errorData = await response.json();
        showToast(errorData.message || 'Failed to update profile.', 'error');
      }
    } catch (err) {
      console.error('Error saving profile:', err);
      showToast('Error updating profile details.', 'error');
    }
  };

  if (profileLoading) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', color: '#64748b', fontWeight: 600 }}>
        Loading Profile Details...
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <style>{`
        .add-user-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #ffffff;
          padding: 16px 24px;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.03);
          border: 1px solid #f1f5f9;
        }
        .add-user-header h2 {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.3px;
        }
        .breadcrumbs {
          font-size: 0.72rem;
          color: #64748b;
          font-weight: 600;
          margin-top: 4px;
        }
        .breadcrumbs .active {
          color: #ef4444;
          font-weight: 700;
        }
        .header-actions-bar {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .header-actions-bar button {
          border: none;
          height: 36px;
          border-radius: 8px;
          font-size: 0.75rem;
          font-weight: 750;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 0 16px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
          transition: all 0.2s ease;
        }
        .btn-solid-blue { background: #4f46e5; color: #ffffff; }
        .btn-solid-blue:hover { background: #4338ca; }
        .btn-solid-red { background: #ef4444; color: #ffffff; }
        .btn-solid-red:hover { background: #dc2626; }
        
        .form-section-card {
          background: #ffffff;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          padding: 24px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.02);
        }
        .section-title {
          font-size: 0.8rem;
          font-weight: 800;
          color: #4a148c;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 20px;
          border-bottom: 1.5px solid #f1f5f9;
          padding-bottom: 8px;
        }
        .fields-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px 20px;
        }
        .fields-grid-3 {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 16px 20px;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
          position: relative;
        }
        .form-label {
          font-size: 0.7rem;
          font-weight: 800;
          color: #475569;
          letter-spacing: 0.2px;
        }
        .required-star {
          color: #ef4444;
          margin-left: 2px;
        }
        .form-input, .form-select {
          height: 38px;
          border-radius: 8px;
          border: 1.5px solid #cbd5e1;
          padding: 0 14px;
          font-size: 0.76rem;
          font-weight: 600;
          color: #1e293b;
          outline: none;
          background: #ffffff;
        }
        .form-input:focus, .form-select:focus {
          border-color: #4f46e5;
        }
        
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
        .file-attach-group {
          border: 1.5px solid #cbd5e1;
          border-radius: 8px;
          height: 38px;
          display: flex;
          align-items: center;
          padding: 0 8px;
          background: #ffffff;
          position: relative;
          gap: 10px;
        }
        .file-attach-label {
          background: #f1f5f9;
          font-size: 0.65rem;
          font-weight: 800;
          color: #475569;
          height: 26px;
          padding: 0 12px;
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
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
          <h2>My Profile</h2>
          <div className="breadcrumbs">
            Dashboard &gt; Settings &gt; <span className="active">My Profile</span>
          </div>
        </div>

        <div className="header-actions-bar">
          <button type="button" className="btn-solid-blue" onClick={handleSubmit}>
            <SaveIcon /> Save Changes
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


          {/* Section 2: Address Info */}
          <div className="form-section-card" style={{ marginBottom: '20px' }}>
            <div className="section-title">
              <MapPinIcon /> 2. Address Information
            </div>
            <div className="fields-grid-3" style={{ marginBottom: '16px' }}>
              <div className="form-group">
                <label className="form-label">Country</label>
                <select className="form-select" value="India" disabled style={{ backgroundColor: '#f1f5f9', cursor: 'not-allowed' }}>
                  <option value="India">India</option>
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
                <label className="form-label">District</label>
                <select className="form-select" value={district} onChange={e => setDistrict(e.target.value)}>
                  <option value="">Select District</option>
                  {districtsList.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Complete Address</label>
              <textarea 
                className="form-input" 
                style={{ height: '70px', padding: '10px 14px', resize: 'none' }}
                placeholder="Enter Complete Address" 
                value={address}
                onChange={e => setAddress(e.target.value)}
              />
            </div>
          </div>

          {/* Section 3: Contact Information */}
          <div className="form-section-card">
            <div className="section-title">
              <PhoneIcon /> 3. Contact Information
            </div>
            <div className="fields-grid-3">
              <div className="form-group">
                <label className="form-label">Mobile Number 1</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Enter Mobile 1" 
                  value={mobile1}
                  onChange={e => setMobile1(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Mobile Number 2</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Enter Mobile 2" 
                  value={mobile2}
                  onChange={e => setMobile2(e.target.value)}
                />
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
            </div>
          </div>

          {/* Section 4: Identity Proof */}
          <div className="form-section-card" style={{ marginBottom: '0' }}>
            <div className="section-title">
              <BriefcaseIcon /> 4. Identity Proof Details
            </div>
            <div className="fields-grid-3" style={{ marginBottom: '16px' }}>
              <div className="form-group">
                <label className="form-label">ID Proof Type</label>
                <select className="form-select" value={idProofType} onChange={e => setIdProofType(e.target.value)}>
                  <option value="Aadhar Card">Aadhar Card</option>
                  <option value="Voter ID Card">Voter ID Card</option>
                  <option value="PAN Card">PAN Card</option>
                  <option value="Driving License">Driving License</option>
                  <option value="Passport">Passport</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">ID Proof Number</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Enter ID Number" 
                  value={idProofNumber}
                  onChange={e => setIdProofNumber(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Upload ID Proof Document</label>
                <div className="file-attach-group">
                  <span className="file-attach-label">Choose File</span>
                  <span className="file-name-span">{idProofFileName || 'No file chosen'}</span>
                  <input 
                    type="file" 
                    onChange={handleIdProofUpload} 
                  />
                </div>
                {idProofFileUrl && (
                  <div style={{ marginTop: '8px', border: '1px solid #cbd5e1', borderRadius: '8px', height: '100px', overflow: 'hidden', backgroundColor: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {idProofFileUrl.startsWith('data:application/pdf') || (idProofFileName && idProofFileName.toLowerCase().endsWith('.pdf')) ? (
                      <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#475569' }}>PDF Document Attached</span>
                    ) : (
                      <img src={idProofFileUrl} alt="ID Proof Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Photo Upload, Identity Details, Credentials */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Photo Box */}
          <div className="form-section-card">
            <div className="section-title">
              <CameraIcon /> Profile Photograph
            </div>
            <div className="photo-upload-box">
              <div className="avatar-placeholder-circle">
                {photoUrl ? (
                  <img src={photoUrl} alt="Profile Avatar" />
                ) : (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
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
            </div>
          </div>

          {/* Credentials Box */}
          <div className="form-section-card">
            <div className="section-title">
              <ShieldIcon /> Credentials
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label">User ID (Username)<span className="required-star">*</span></label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">New Password</label>
                <input 
                  type="password" 
                  className="form-input" 
                  value={password}
                  placeholder="Enter New Password"
                  autoComplete="new-password"
                  onChange={e => setPassword(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <input 
                  type="password" 
                  className="form-input" 
                  value={confirmPassword}
                  placeholder="Confirm New Password"
                  autoComplete="new-password"
                  onChange={e => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>
          </div>


        </div>
      </div>
    </div>
  );
};

export default MyProfile;

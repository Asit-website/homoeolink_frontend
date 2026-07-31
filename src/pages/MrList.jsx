import React, { useState } from 'react';

// Custom icons
const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const ToggleOnIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="#22c55e" style={{ cursor: 'pointer' }}>
    <rect x="1" y="5" width="22" height="14" rx="7" fillOpacity="0.3" />
    <circle cx="16" cy="12" r="6" />
  </svg>
);

const ToggleOffIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="#94a3b8" style={{ cursor: 'pointer' }}>
    <rect x="1" y="5" width="22" height="14" rx="7" fillOpacity="0.3" />
    <circle cx="8" cy="12" r="6" />
  </svg>
);

const EditIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
  </svg>
);

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>
);

const MrList = ({ mrs, onAddMrClick, onEditMrClick, onDeleteMrClick, onToggleStatus, mrName, mrCode, formattedDate, formattedDay, userRole }) => {
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const filteredMrs = mrs.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.code.toLowerCase().includes(search.toLowerCase()) ||
    m.zone.toLowerCase().includes(search.toLowerCase()) ||
    (m.district && m.district.toLowerCase().includes(search.toLowerCase()))
  );

  const totalPages = Math.ceil(filteredMrs.length / itemsPerPage);
  const paginated = filteredMrs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="mr-list-wrapper">
      <style>{`
        .mr-list-wrapper {
          width: 100%;
          box-sizing: border-box;
          font-family: 'Inter', -apple-system, sans-serif;
          text-align: left;
          color: #1e293b;
        }

        /* Red Banner Card style */
        .mr-banner-card {
          background: linear-gradient(135deg, #b71c1c 0%, #d32f2f 100%);
          color: white;
          border-radius: 16px;
          margin-bottom: 24px;
          padding: 24px 30px;
          box-shadow: 0 10px 25px -5px rgba(211, 47, 47, 0.25);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .banner-left {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .banner-avatar {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background-color: rgba(255,255,255,0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          font-weight: 800;
        }
        .banner-badge {
          background-color: rgba(255,255,255,0.15);
          padding: 3px 8px;
          border-radius: 4px;
          font-size: 0.68rem;
          font-weight: 700;
          display: inline-block;
          margin-top: 6px;
        }

        .banner-right {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 12px;
          padding: 12px 18px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        /* Search bar and top buttons */
        .toolbar-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          gap: 16px;
        }
        .search-input-box {
          display: flex;
          align-items: center;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          background-color: #ffffff;
          padding: 0 12px;
          height: 38px;
          flex-grow: 1;
          max-width: 400px;
        }
        .search-input-box input {
          border: none;
          outline: none;
          background: transparent;
          font-size: 0.8rem;
          font-weight: 600;
          color: #1e293b;
          margin-left: 8px;
          width: 100%;
        }

        .btn-solid-blue {
          background-color: #b71c1c;
          color: white;
          border: none;
          height: 38px;
          padding: 0 16px;
          border-radius: 8px;
          font-size: 0.78rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          transition: background 0.2s;
          box-shadow: 0 4px 6px -1px rgba(183, 28, 28, 0.2);
        }
        .btn-solid-blue:hover {
          background-color: #901212;
        }

        /* MR List table style */
        .mr-table-card {
          background-color: #ffffff;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          overflow: hidden;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02);
        }

        .mr-table {
          width: 100%;
          border-collapse: collapse;
        }
        .mr-table th {
          background-color: #b71c1c;
          color: white;
          font-weight: 800;
          font-size: 0.82rem;
          text-align: left;
          padding: 14px 18px;
        }
        .mr-table td {
          padding: 12px 18px;
          border-bottom: 1px solid #f1f5f9;
          font-size: 0.78rem;
          font-weight: 600;
          color: #334155;
        }
        .mr-table tr:hover {
          background-color: #fff5f5;
        }

        .mr-avatar-cell {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          overflow: hidden;
          background-color: #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .mr-avatar-cell img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* Status Pills styling */
        .status-pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 22px;
          padding: 0 10px;
          border-radius: 12px;
          font-size: 0.65rem;
          font-weight: 800;
          text-transform: uppercase;
        }
        .status-active {
          background-color: #dcfce7;
          color: #166534;
        }
        .status-inactive {
          background-color: #f1f5f9;
          color: #475569;
        }

        /* Pagination style */
        .pagination-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 20px;
          background-color: #ffffff;
          border-top: 1px solid #e2e8f0;
          flex-wrap: wrap;
          gap: 12px;
        }
        .pagination-info {
          font-size: 0.76rem;
          font-weight: 600;
          color: #64748b;
        }
        .pagination-buttons {
          display: flex;
          gap: 6px;
        }
        .pg-btn {
          border: 1px solid #e2e8f0;
          background-color: #ffffff;
          color: #64748b;
          font-size: 0.76rem;
          font-weight: 700;
          height: 28px;
          min-width: 28px;
          padding: 0 8px;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .pg-btn:hover:not(:disabled) {
          border-color: #cbd5e1;
          background-color: #f8fafc;
          color: #1e293b;
        }
        .pg-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .pg-btn.active {
          background-color: #b71c1c;
          color: white;
          border-color: #b71c1c;
        }

        .action-icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 6px;
          transition: background-color 0.2s;
        }
        .action-icon-btn:hover {
          background-color: #f1f5f9;
        }
      `}</style>

      {/* Banner Card */}
      <div className="mr-banner-card">
        <div className="banner-left">
          <div className="banner-avatar">
            {(mrName || 'AD').slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px', opacity: 0.9 }}>
              Welcome Back,
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 900, marginTop: '2px' }}>
              {mrName || 'Admin User'}
            </div>
            <div className="banner-badge">
              {userRole ? `Role: ${userRole}` : `MR Code: ${mrCode || 'ADMIN01'}`}
            </div>
          </div>
        </div>

        <div className="banner-right">
          <CalendarIcon />
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 800 }}>{formattedDate}</div>
            <div style={{ fontSize: '0.65rem', opacity: 0.8, fontWeight: 600 }}>{formattedDay}</div>
          </div>
        </div>
      </div>

      {/* Toolbar row */}
      <div className="toolbar-row">
        <div className="search-input-box">
          <SearchIcon />
          <input 
            type="text" 
            placeholder="Search by MR Code, Name, District, Zone..." 
            value={search}
            onChange={handleSearchChange}
          />
        </div>

        <button type="button" className="btn-solid-blue" onClick={onAddMrClick}>
          <PlusIcon /> Add New MR
        </button>
      </div>

      {/* Table Card */}
      <div className="mr-table-card">
        <table className="mr-table">
          <thead>
            <tr>
              <th style={{ width: '60px' }}>Photo</th>
              <th>MR Code</th>
              <th>MR Name</th>
              <th>Contact Details</th>
              <th>Zone / Territory</th>
              <th>Joining Date</th>
              <th>Status</th>
              <th style={{ width: '100px', textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((mr) => (
              <tr key={mr.id}>
                <td>
                  <div className="mr-avatar-cell">
                    {mr.photo ? (
                      <img src={mr.photo} alt={mr.name} />
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                    )}
                  </div>
                </td>
                <td style={{ fontWeight: 800, color: '#0f172a' }}>{mr.code}</td>
                <td style={{ fontWeight: 800, color: '#1e293b' }}>{mr.name}</td>
                <td>
                  <div style={{ fontWeight: 700 }}>{mr.phone}</div>
                  <div style={{ color: '#64748b', fontSize: '0.72rem', marginTop: '2px' }}>{mr.email}</div>
                </td>
                <td>
                  <div style={{ fontWeight: 700 }}>{mr.zone}</div>
                  <div style={{ color: '#64748b', fontSize: '0.72rem', marginTop: '2px' }}>{mr.territory || '--'}</div>
                </td>
                <td style={{ fontWeight: 700 }}>
                  {mr.joiningDate ? new Date(mr.joiningDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '--'}
                </td>
                <td>
                  <span className={`status-pill ${mr.status === 'Active' ? 'status-active' : 'status-inactive'}`}>
                    {mr.status}
                  </span>
                </td>
                <td style={{ textAlign: 'center' }}>
                  <div style={{ display: 'inline-flex', gap: '8px', alignItems: 'center' }}>
                    {/* Status toggle */}
                    <div onClick={() => onToggleStatus(mr.id)}>
                      {mr.status === 'Active' ? <ToggleOnIcon /> : <ToggleOffIcon />}
                    </div>
                    
                    {/* Edit button */}
                    <button 
                      type="button" 
                      className="action-icon-btn" 
                      onClick={() => onEditMrClick(mr)}
                      title="Edit MR"
                    >
                      <EditIcon />
                    </button>

                    {/* Delete button */}
                    {(String(userRole || '').toLowerCase() === 'master admin' || String(userRole || '').toLowerCase() === 'master_admin') && (
                      <button 
                        type="button" 
                        className="action-icon-btn" 
                        onClick={() => onDeleteMrClick(mr)}
                        title="Delete MR"
                      >
                        <TrashIcon />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {filteredMrs.length === 0 && (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '30px', color: '#64748b', fontWeight: 700 }}>
                  No Medical Representatives found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination */}
        {filteredMrs.length > 0 && (
          <div className="pagination-container">
            <div className="pagination-info">
              Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredMrs.length)} of {filteredMrs.length} entries
            </div>
            
            <div className="pagination-buttons">
              <button 
                type="button" 
                className="pg-btn" 
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => p - 1)}
              >
                &lt;
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button 
                  key={p}
                  type="button" 
                  className={`pg-btn ${currentPage === p ? 'active' : ''}`}
                  onClick={() => setCurrentPage(p)}
                >
                  {p}
                </button>
              ))}

              <button 
                type="button" 
                className="pg-btn" 
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => p + 1)}
              >
                &gt;
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MrList;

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
  <svg width="24" height="24" viewBox="0 0 24 24" fill="#22c55e">
    <rect x="1" y="5" width="22" height="14" rx="7" fillOpacity="0.3" />
    <circle cx="16" cy="12" r="6" />
  </svg>
);

const ToggleOffIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="#94a3b8">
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

const UserList = ({ users, onAddUserClick, onEditUserClick, onDeleteUserClick, onToggleStatus, mrName, mrCode, formattedDate, formattedDay, userRole }) => {
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const filteredUsers = users.filter(u => 
    u.role !== 'master_admin' && 
    u.role !== 'Master Admin' && (
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase()) ||
      u.department.toLowerCase().includes(search.toLowerCase())
    )
  );

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginated = filteredUsers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="user-list-wrapper">
      <style>{`
        .user-list-wrapper {
          width: 100%;
          box-sizing: border-box;
          font-family: 'Inter', -apple-system, sans-serif;
          text-align: left;
          color: #1e293b;
        }

        /* Red Banner Card style */
        .user-banner-card {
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
          background-color: #4f46e5;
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
          box-shadow: 0 4px 6px -1px rgba(79, 70, 229, 0.2);
        }
        .btn-solid-blue:hover {
          background-color: #4338ca;
        }

        /* User List table style */
        .user-table-card {
          background-color: #ffffff;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          overflow: hidden;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02);
        }

        .user-table {
          width: 100%;
          border-collapse: collapse;
        }
        .user-table th {
          background-color: #b71c1c;
          color: white;
          font-weight: 800;
          font-size: 0.82rem;
          text-align: left;
          padding: 14px 18px;
        }
        .user-table td {
          padding: 12px 18px;
          border-bottom: 1px solid #f1f5f9;
          font-size: 0.78rem;
          font-weight: 600;
          color: #334155;
        }
        .user-table tr:hover {
          background-color: #fff5f5;
        }

        .user-avatar-cell {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          overflow: hidden;
          background-color: #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .user-avatar-cell img {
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
          padding: 16px 20px;
          background-color: #ffffff;
          border-top: 1px solid #e2e8f0;
        }
        
        .pagination-btn {
          min-width: 32px;
          height: 32px;
          border: 1px solid #e2e8f0;
          background-color: #ffffff;
          color: #64748b;
          border-radius: 6px;
          cursor: pointer;
          font-size: 0.75rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
        }
        .pagination-btn:hover {
          background-color: #f8fafc;
        }
        .pagination-btn.active {
          background-color: #d32f2f;
          color: white;
          border-color: #d32f2f;
        }
        .pagination-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>

      {/* Red Banner Welcome */}
      <div className="user-banner-card">
        <div className="banner-left">
          <div className="banner-avatar">{(mrName || 'AD').slice(0, 2).toUpperCase()}</div>
          <div>
            <div style={{ textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.8, fontSize: '0.7rem', fontWeight: 700 }}>Welcome Back,</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 900, marginTop: '2px' }}>{mrName || 'Admin User'}</div>
            <div className="banner-badge">{userRole ? `Role: ${userRole}` : 'Role: Admin'}</div>
          </div>
        </div>

        <div className="banner-right">
          <CalendarIcon />
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.82rem' }}>{formattedDate || '20 May 2025'}</div>
            <div style={{ opacity: 0.8, fontSize: '0.68rem', fontWeight: 600 }}>{formattedDay || 'Tuesday'}</div>
          </div>
        </div>
      </div>

      {/* Toolbar strip */}
      <div className="toolbar-row">
        <div className="search-input-box">
          <SearchIcon />
          <input 
            type="text" 
            placeholder="Search by User Name / Role / Department" 
            value={search} 
            onChange={e => { setSearch(e.target.value); setCurrentPage(1); }} 
          />
        </div>
        
        <button type="button" className="btn-solid-blue" onClick={onAddUserClick}>
          <PlusIcon /> Add New User
        </button>
      </div>

      {/* Table view block */}
      <div className="user-table-card">
        <table className="user-table">
          <thead>
            <tr>
              <th style={{ width: '8%' }}>Photo</th>
              <th style={{ width: '22%' }}>User Name</th>
              <th style={{ width: '20%' }}>Role / Department</th>
              <th style={{ width: '22%' }}>Email ID</th>
              <th style={{ width: '15%' }}>Contact No.</th>
              <th style={{ width: '8%', textAlign: 'center' }}>Status</th>
              <th style={{ width: '5%', textAlign: 'center' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((user) => (
              <tr key={user.id}>
                <td>
                  <div className="user-avatar-cell">
                    {user.photoUrl || user.photo ? (
                      <img src={user.photoUrl || user.photo} alt={user.name} />
                    ) : (
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="1.5">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                    )}
                  </div>
                </td>
                <td style={{ fontWeight: 800, color: '#1e293b' }}>{user.name}</td>
                <td>
                  <div style={{ fontWeight: 700 }}>
                    {user.role === 'master_admin' ? 'Master Admin' :
                     user.role === 'admin' ? 'Admin' :
                     user.role === 'order_processing' ? 'Order Processing' :
                     user.role === 'payment_management' ? 'Payment Management' :
                     user.role === 'digital_user' ? 'Digital User' :
                     user.role}
                  </div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b', marginTop: '2px' }}>Dept: {user.department}</div>
                </td>
                <td style={{ color: '#0d47a1', fontWeight: 700 }}>{user.email}</td>
                <td style={{ color: '#475569', fontWeight: 700 }}>{user.phone}</td>
                <td style={{ textAlign: 'center' }}>
                  <span className={`status-pill ${user.status === 'Active' ? 'status-active' : 'status-inactive'}`}>
                    {user.status}
                  </span>
                </td>
                <td style={{ textAlign: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                    <button 
                      type="button" 
                      style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'inline-flex', padding: '4px' }}
                      title="Edit User"
                      onClick={() => onEditUserClick(user)}
                    >
                      <EditIcon />
                    </button>
                    <button 
                      type="button" 
                      style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'inline-flex' }}
                      title={user.status === 'Active' ? 'Deactivate User' : 'Activate User'}
                      onClick={() => onToggleStatus(user.id)}
                    >
                      {user.status === 'Active' ? <ToggleOnIcon /> : <ToggleOffIcon />}
                    </button>

                    {/* Delete button */}
                    {(String(userRole || '').toLowerCase() === 'master admin' || String(userRole || '').toLowerCase() === 'master_admin') && (
                      <button 
                        type="button" 
                        style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'inline-flex', padding: '4px' }}
                        title="Delete User"
                        onClick={() => onDeleteUserClick(user)}
                      >
                        <TrashIcon />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}

            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '40px 0', color: '#94a3b8', fontWeight: 700 }}>
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Table pagination strip */}
        {filteredUsers.length > 0 && (
          <div className="pagination-container">
            <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>
              Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredUsers.length)} of {filteredUsers.length} entries
            </span>

            <div style={{ display: 'flex', gap: '4px' }}>
              <button 
                type="button" 
                className="pagination-btn"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => p - 1)}
              >
                &lt;
              </button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button 
                  key={i} 
                  type="button" 
                  className={`pagination-btn ${currentPage === i + 1 ? 'active' : ''}`}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button 
                type="button" 
                className="pagination-btn"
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

export default UserList;

import React, { useState, useEffect } from 'react';
import { Box, Typography, Pagination, Select, MenuItem } from '@mui/material';

// Custom SVG Icons
const PlusIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const RefreshIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
    <path d="M23 4v6h-6M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
  </svg>
);

const PrintIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 6 2 18 2 18 9"></polyline>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
    <rect x="6" y="14" width="12" height="8"></rect>
  </svg>
);

const EyeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0d47a1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
  </svg>
);
const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>
);

const ChallanList = ({ challans, onAddChallanClick, onEditChallanClick, onDeleteChallanClick, userRole }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedViewChallan, setSelectedViewChallan] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, challan: null });

  // Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  // Handle Search and Filter logic
  const filteredChallans = (challans || []).filter(c => {
    if (!c) return false;
    const challanNoStr = String(c.challanNo || '');
    const partyNameStr = String(c.partyName || '');
    const mrNameStr = String(c.mrName || '');
    const statusStr = String(c.status || '');

    const matchesSearch = 
      challanNoStr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      partyNameStr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mrNameStr.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === '' || statusStr.toLowerCase() === statusFilter.toLowerCase();
    
    return matchesSearch && matchesStatus;
  });

  const paginatedChallans = filteredChallans.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleClearFilters = () => {
    setSearchTerm('');
    setStatusFilter('');
  };

  return (
    <div className="challan-list-wrapper">
      <style>{`
        .challan-list-wrapper {
          width: 100%;
          box-sizing: border-box;
          font-family: 'Inter', -apple-system, sans-serif;
          text-align: left;
        }

        /* Top Header Actions */
        .challan-top-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        .page-title-block h2 {
          font-size: 1.35rem;
          font-weight: 800;
          color: #0f172a;
          margin: 0;
          letter-spacing: -0.5px;
        }
        .page-title-block p {
          font-size: 0.8rem;
          color: #64748b;
          margin: 4px 0 0 0;
          font-weight: 500;
        }
        
        /* Buttons */
        .btn-outline-action {
          background-color: #ffffff;
          border: 1px solid #cbd5e1;
          color: #334155;
          font-size: 0.78rem;
          font-weight: 700;
          border-radius: 6px;
          padding: 8px 16px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          height: 36px;
          outline: none;
          transition: all 0.2s ease;
        }
        .btn-outline-action:hover {
          border-color: #94a3b8;
          background-color: #f8fafc;
        }
        .btn-solid-action {
          background-color: #d32f2f;
          color: #ffffff;
          border: none;
          font-size: 0.78rem;
          font-weight: 800;
          border-radius: 6px;
          padding: 8px 20px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          height: 36px;
          outline: none;
          transition: all 0.2s ease;
          box-shadow: none;
        }
        .btn-solid-action:hover {
          background-color: #b71c1c;
        }

        /* Main Container Card */
        .challan-card {
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.01), 0 2px 4px -1px rgba(0,0,0,0.01);
          margin-bottom: 24px;
        }

        /* Filters section */
        .filter-controls-row {
          display: flex;
          gap: 16px;
          align-items: center;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }
        .search-field-wrapper {
          display: flex;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          padding: 0 10px;
          align-items: center;
          height: 32px;
          background: #ffffff;
          width: 280px;
        }
        .search-field-input {
          border: none;
          outline: none;
          width: 100%;
          font-size: 0.74rem;
          font-weight: 600;
          color: #1e293b;
          margin-left: 8px;
        }
        .filter-select {
          padding: 6px 12px;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          font-size: 0.74rem;
          color: #1e293b;
          font-weight: 600;
          outline: none;
          background-color: #ffffff;
          height: 32px;
          min-width: 150px;
        }
        
        /* Table Styles */
        .table-card-container {
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          overflow-x: auto;
          width: 100%;
        }
        .challan-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        .challan-table th {
          background-color: #f8fafc;
          color: #475569;
          font-size: 0.65rem;
          font-weight: 800;
          padding: 10px 12px;
          border-bottom: 1px solid #cbd5e1;
          text-transform: uppercase;
          white-space: nowrap;
        }
        .challan-table td {
          font-size: 0.7rem;
          color: #1e293b;
          font-weight: 600;
          padding: 10px 12px;
          border-bottom: 1px solid #e2e8f0;
          white-space: nowrap;
        }
        .challan-table tr:hover td {
          background-color: #f8fafc;
        }
        .challan-table tr:last-child td {
          border-bottom: none;
        }

        /* Badges */
        .status-pill {
          padding: 3px 8px;
          border-radius: 5px;
          font-weight: 800;
          font-size: 0.62rem;
          text-transform: uppercase;
          letter-spacing: 0.3px;
          display: inline-block;
        }
        .status-generated {
          background-color: rgba(22, 163, 74, 0.08);
          color: #16a34a;
          border: 1px solid rgba(22, 163, 74, 0.15);
        }
        .status-draft {
          background-color: rgba(234, 88, 12, 0.08);
          color: #ea580c;
          border: 1px solid rgba(234, 88, 12, 0.15);
        }

        .action-icon-btn {
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 6px;
          border-radius: 4px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin: 0 4px;
          transition: all 0.2s ease;
        }
        .action-icon-btn:hover {
          background-color: #f1f5f9;
        }

        /* Modal Popup styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 20px;
        }
        .modal-container {
          background-color: #ffffff;
          border-radius: 16px;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          width: 100%;
          max-width: 900px;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border: 1px solid #cbd5e1;
        }
        .modal-header {
          padding: 20px 24px;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          background-color: #f8fafc;
        }
        .close-btn {
          background: transparent;
          border: none;
          font-size: 1.8rem;
          color: #94a3b8;
          cursor: pointer;
          line-height: 1;
          padding: 0;
          transition: color 0.2s;
        }
        .close-btn:hover {
          color: #ef4444;
        }
        .modal-body {
          padding: 24px;
          overflow-y: auto;
          flex-grow: 1;
        }
        .detail-section-title {
          font-size: 0.76rem;
          font-weight: 800;
          color: #0d47a1;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 12px;
          border-bottom: 2px solid #e2e8f0;
          padding-bottom: 4px;
          margin-top: 16px;
        }
        .detail-section-title:first-of-type {
          margin-top: 0;
        }
        .details-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 16px;
          margin-bottom: 24px;
        }
        .detail-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .detail-label {
          font-size: 0.62rem;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.2px;
        }
        .detail-val {
          font-size: 0.78rem;
          font-weight: 700;
          color: #1e293b;
        }
        .modal-footer {
          padding: 16px 24px;
          border-top: 1px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background-color: #f8fafc;
        }
        .modal-summary-text {
          font-size: 0.78rem;
          font-weight: 600;
          color: #475569;
        }
      `}</style>

      {/* Header Panel */}
      <div className="challan-top-actions">
        <div className="page-title-block">
          <h2>Challan Management List</h2>
          <p>View and manage all generated delivery challans and drafts</p>
        </div>
        <button className="btn-solid-action" onClick={onAddChallanClick}>
          <PlusIcon /> Add Challan
        </button>
      </div>

      {/* Main List Container */}
      <div className="challan-card">
        {/* Filters */}
        <div className="filter-controls-row">
          <div className="search-field-wrapper">
            <SearchIcon />
            <input 
              type="text" 
              className="search-field-input" 
              placeholder="Search by Challan No., Party, MR..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <select 
            className="filter-select" 
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Generated">Generated</option>
            <option value="Draft">Draft</option>
          </select>

          {(searchTerm || statusFilter) && (
            <button className="btn-outline-action" onClick={handleClearFilters} style={{ height: '32px', padding: '0 12px' }}>
              <RefreshIcon /> Clear
            </button>
          )}
        </div>

        {/* Challans Table Grid */}
        <div className="table-card-container">
          <table className="challan-table">
            <thead>
              <tr>
                <th>Challan No.</th>
                <th>Challan Date</th>
                <th>Party / Customer Name</th>
                <th>Territory</th>
                <th>MR Name</th>
                <th>Transporter</th>
                <th style={{ textAlign: 'center' }}>Items</th>
                <th style={{ textAlign: 'center' }}>Total Qty</th>
                <th style={{ textAlign: 'right' }}>Amount (₹)</th>
                <th>Status</th>
                <th style={{ textAlign: 'center' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedChallans.map((challan) => (
                <tr key={challan.challanNo}>
                  <td style={{ color: '#0d47a1', fontWeight: 800 }}>{challan.challanNo}</td>
                  <td>{challan.date}</td>
                  <td style={{ fontWeight: 800 }}>{challan.partyName}</td>
                  <td>{challan.territory}</td>
                  <td>{challan.mrName}</td>
                  <td>{challan.transporter || '--'}</td>
                  <td style={{ textAlign: 'center' }}>{challan.totalItems}</td>
                  <td style={{ textAlign: 'center', fontWeight: 700 }}>{challan.totalQty}</td>
                  <td style={{ textAlign: 'right', fontWeight: 800, color: '#0d47a1' }}>
                    ₹ {challan.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>
                  <td>
                    <span className={`status-pill ${challan.status === 'Generated' ? 'status-generated' : 'status-draft'}`}>
                      {challan.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <button className="action-icon-btn" title="Edit Challan" onClick={() => onEditChallanClick(challan)}>
                      <EditIcon />
                    </button>
                    <button className="action-icon-btn" title="View Details" onClick={() => setSelectedViewChallan(challan)}>
                      <EyeIcon />
                    </button>
                    {userRole === 'master_admin' && (
                      <button className="action-icon-btn" title="Delete Challan" onClick={() => setDeleteConfirm({ open: true, challan })}>
                        <TrashIcon />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filteredChallans.length === 0 && (
                <tr>
                  <td colSpan="11" style={{ textAlign: 'center', padding: '24px', color: '#64748b', fontWeight: 600 }}>
                    No challans found matching filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Pagination Row */}
          <Box sx={{ p: 2.5, bgcolor: '#ffffff', borderTop: '1px solid #cbd5e1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
            <Typography sx={{ color: '#64748b', fontSize: '0.78rem', fontWeight: 600 }}>
              Showing {filteredChallans.length > 0 ? (currentPage - 1) * rowsPerPage + 1 : 0} to {Math.min(currentPage * rowsPerPage, filteredChallans.length)} of {filteredChallans.length} entries
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Pagination
                count={Math.ceil(filteredChallans.length / rowsPerPage)}
                page={currentPage}
                onChange={(e, val) => setCurrentPage(val)}
                size="small"
                sx={{
                  '& .MuiPaginationItem-root': {
                    borderRadius: 1.5,
                    fontSize: '0.75rem',
                    fontWeight: 700
                  },
                  '& .Mui-selected': {
                    bgcolor: '#b71c1c !important',
                    color: 'white !important'
                  }
                }}
              />
              <Select
                value={rowsPerPage}
                size="small"
                onChange={(e) => {
                  setRowsPerPage(parseInt(e.target.value));
                  setCurrentPage(1);
                }}
                sx={{
                  borderRadius: 1.5,
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  height: '32px',
                  bgcolor: 'white',
                  border: '1px solid #cbd5e1',
                  '& .MuiOutlinedInput-notchedOutline': {
                    border: 'none'
                  }
                }}
              >
                <MenuItem value={10} sx={{ fontSize: '0.75rem', fontWeight: 600 }}>10 Rows</MenuItem>
                <MenuItem value={25} sx={{ fontSize: '0.75rem', fontWeight: 600 }}>25 Rows</MenuItem>
                <MenuItem value={50} sx={{ fontSize: '0.75rem', fontWeight: 600 }}>50 Rows</MenuItem>
              </Select>
            </Box>
          </Box>
        </div>
      </div>

      {/* Modal Dialog for detailed view */}
      {selectedViewChallan && (() => {
        const normalizeArr = (val) => {
          if (Array.isArray(val)) return val;
          if (typeof val === 'string') {
            try { const p = JSON.parse(val); return Array.isArray(p) ? p : (p ? [p] : []); }
            catch { return val ? [val] : []; }
          }
          if (val && typeof val === 'object') return [val];
          return [];
        };
        const viewChallan = {
          ...selectedViewChallan,
          ordersAdded: normalizeArr(selectedViewChallan.ordersAdded),
          patentAdded: normalizeArr(selectedViewChallan.patentAdded),
        };
        return (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <div>
                <span className={`status-pill ${viewChallan.status === 'Generated' ? 'status-generated' : 'status-draft'}`} style={{ marginBottom: '8px' }}>
                  {viewChallan.status}
                </span>
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 900, color: '#0f172a' }}>
                  Challan Details: {viewChallan.challanNo}
                </h3>
              </div>
              <button className="close-btn" onClick={() => setSelectedViewChallan(null)}>×</button>
            </div>
            
            <div className="modal-body">
              {/* Basic Details Grid */}
              <div className="detail-section-title">Challan Specifications</div>
              <div className="details-grid">
                <div className="detail-item">
                  <span className="detail-label">Challan Date</span>
                  <span className="detail-val">{viewChallan.date}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Party / Customer</span>
                  <span className="detail-val" style={{ color: '#0d47a1', fontWeight: 800 }}>{viewChallan.partyName}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Territory</span>
                  <span className="detail-val">{viewChallan.territory || '--'}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">MR Name</span>
                  <span className="detail-val">{viewChallan.mrName || '--'}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Transporter</span>
                  <span className="detail-val">{viewChallan.transporter || '--'}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Vehicle Number</span>
                  <span className="detail-val">{viewChallan.vehicleNo || '--'}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Driver Name</span>
                  <span className="detail-val">{viewChallan.driverName || '--'}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Driver Mobile</span>
                  <span className="detail-val">{viewChallan.driverMobile || '--'}</span>
                </div>
              </div>
              
              {viewChallan.remarks && (
                <div className="detail-item" style={{ marginTop: '12px', width: '100%', marginBottom: '16px' }}>
                  <span className="detail-label">Remarks</span>
                  <span className="detail-val" style={{ whiteSpace: 'pre-wrap' }}>{viewChallan.remarks}</span>
                </div>
              )}

              {/* Table 1: Orders Added */}
              {viewChallan.ordersAdded && viewChallan.ordersAdded.length > 0 && (
                <div style={{ marginTop: '24px' }}>
                  <div className="detail-section-title">Orders Added (Multiple Group & Packing Size)</div>
                  <div className="table-card-container">
                    <table className="challan-table">
                      <thead>
                        <tr>
                          <th>Sl.</th>
                          <th>Order ID</th>
                          <th>Group Name</th>
                          <th>Packing Size</th>
                          <th style={{ textAlign: 'center' }}>Qty</th>
                          <th>Unit</th>
                          <th>Remarks</th>
                        </tr>
                      </thead>
                      <tbody>
                        {viewChallan.ordersAdded.map((item, idx) => (
                          <tr key={idx}>
                            <td>{idx + 1}</td>
                            <td style={{ color: '#0d47a1', fontWeight: 800 }}>{item.orderId ? item.orderId.split('/')[0] : ''}</td>
                            <td>{item.groupName}</td>
                            <td>{item.packingSize}</td>
                            <td style={{ textAlign: 'center', fontWeight: 700 }}>{item.qty}</td>
                            <td>{item.unit}</td>
                            <td>{item.remarks || '--'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Table 2: Patent Added */}
              {viewChallan.patentAdded && viewChallan.patentAdded.length > 0 && (
                <div style={{ marginTop: '24px' }}>
                  <div className="detail-section-title">Patent / Non Orders Added</div>
                  <div className="table-card-container">
                    <table className="challan-table">
                      <thead>
                        <tr>
                          <th>Sl.</th>
                          <th>Group Name</th>
                          <th>Item Name</th>
                          <th>Packing Size</th>
                          <th style={{ textAlign: 'center' }}>Qty</th>
                          <th>Unit</th>
                          <th>Batch No.</th>
                          <th>Mfg Date</th>
                          <th style={{ textAlign: 'right' }}>Rate (₹)</th>
                          <th style={{ textAlign: 'right' }}>Amount (₹)</th>
                          <th>Remarks</th>
                        </tr>
                      </thead>
                      <tbody>
                        {viewChallan.patentAdded.map((item, idx) => (
                          <tr key={idx}>
                            <td>{idx + 1}</td>
                            <td>{item.groupName}</td>
                            <td style={{ color: '#0d47a1', fontWeight: 800 }}>{item.itemName}</td>
                            <td>{item.packingSize}</td>
                            <td style={{ textAlign: 'center', fontWeight: 700 }}>{item.qty}</td>
                            <td>{item.unit}</td>
                            <td>{item.batchNo || '--'}</td>
                            <td>{item.mfgDate || '--'}</td>
                            <td style={{ textAlign: 'right' }}>{item.rate ? item.rate.toFixed(2) : '0.00'}</td>
                            <td style={{ textAlign: 'right', fontWeight: 800, color: '#16a34a' }}>
                              ₹ {item.amount ? item.amount.toFixed(2) : '0.00'}
                            </td>
                            <td>{item.remarks || '--'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <div className="modal-summary-text">
                Total Items: <b>{viewChallan.totalItems || (viewChallan.ordersAdded?.length + viewChallan.patentAdded?.length) || 0}</b> | 
                Total Qty: <b>{viewChallan.totalQty}</b> | 
                Grand Total: <b style={{ color: '#16a34a' }}>₹ {viewChallan.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</b>
              </div>
              <button className="btn-solid-action" onClick={() => setSelectedViewChallan(null)} style={{ background: '#64748b' }}>
                Close
              </button>
            </div>
          </div>
        </div>
        );
      })()}

      {deleteConfirm.open && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm({ open: false, challan: null })}>
          <div className="modal-container" onClick={e => e.stopPropagation()} style={{ maxWidth: '400px', padding: '24px' }}>
            <div style={{ textAlign: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '56px', height: '56px', borderRadius: '50%', backgroundColor: '#fef2f2', color: '#ef4444', marginBottom: '16px' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  <line x1="10" y1="11" x2="10" y2="17"></line>
                  <line x1="14" y1="11" x2="14" y2="17"></line>
                </svg>
              </div>
              <h3 style={{ margin: '0 0 8px 0', fontSize: '1.1rem', fontWeight: 900, color: '#0f172a' }}>Delete Challan</h3>
              <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b', lineHeight: 1.5 }}>
                Are you sure you want to permanently delete Challan <b>{deleteConfirm.challan?.challanNo}</b>? This action cannot be undone.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button 
                className="btn-summary-cancel" 
                onClick={() => setDeleteConfirm({ open: false, challan: null })}
                style={{ flex: 1, height: '38px' }}
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  onDeleteChallanClick(deleteConfirm.challan);
                  setDeleteConfirm({ open: false, challan: null });
                }}
                style={{ flex: 1, height: '38px', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 700, cursor: 'pointer' }}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChallanList;

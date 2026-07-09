import React, { useState } from 'react';
import drScdLogoImg from '../assets/dr.scdebs-logo.png';

// Custom SVG Icons
const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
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

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0d47a1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
  </svg>
);

const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const PrintIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
    <polyline points="6 9 6 2 18 2 18 9"></polyline>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
    <rect x="6" y="14" width="12" height="8"></rect>
  </svg>
);

const SaveIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
    <polyline points="17 21 17 13 7 13 7 21"></polyline>
    <polyline points="7 3 7 8 15 8"></polyline>
  </svg>
);

const GenerateIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <polyline points="10 9 9 9 8 9"></polyline>
  </svg>
);

const ChallanEntry = () => {
  // 1. Challan Details State
  const [challanNo, setChallanNo] = useState('CHN/2025-26/000123');
  const [challanDate, setChallanDate] = useState('2026-07-08');
  const [selectedParty, setSelectedParty] = useState('SHREE MEDICAL STORE (PATNA)');
  const [selectedTerritory, setSelectedTerritory] = useState('PATNA');
  const [selectedRep, setSelectedRep] = useState('MR RAHUL KUMAR (MR1258)');
  const [transporter, setTransporter] = useState('MAA TRANSPORT');
  const [vehicleNo, setVehicleNo] = useState('BR01GE1234');
  const [driverName, setDriverName] = useState('RAJESH KUMAR');
  const [driverMobile, setDriverMobile] = useState('9876543210');
  const [remarks, setRemarks] = useState('');

  // 2. Add Orders State (Search and Items rows)
  const [searchOrderId, setSearchOrderId] = useState('');
  const [searchedOrder, setSearchedOrder] = useState({
    found: true,
    id: 'ORD890120005',
    date: '20/05/2025',
    amount: '₹ 8,450.00',
    status: 'Approved'
  });

  const [entryRows, setEntryRows] = useState([
    { groupName: 'Mother Tincture', packingSize: '30 ml', qty: 10, unit: 'Box', remarks: 'Urgent' },
    { groupName: 'Dilution', packingSize: '200 CH', qty: 20, unit: 'Box', remarks: 'Stock Refill' },
    { groupName: 'Biochemic', packingSize: '6X', qty: 30, unit: 'Pcs', remarks: '' }
  ]);

  // 3. Orders Added to Challan Table
  const [ordersAdded, setOrdersAdded] = useState([
    { sno: 1, orderId: 'ORD890120001', partyName: 'SHREE MEDICAL STORE (PATNA)', mrName: 'MR RAHUL KUMAR (MR1258)', groupName: 'Mother Tincture', packingSize: '30 ml', qty: 10, unit: 'Box', remarks: 'Urgent' },
    { sno: 2, orderId: 'ORD890120002', partyName: 'SHREE MEDICAL STORE (PATNA)', mrName: 'MR RAHUL KUMAR (MR1258)', groupName: 'Dilution', packingSize: '200 CH', qty: 20, unit: 'Box', remarks: 'Stock Refill' },
    { sno: 3, orderId: 'ORD890120002', partyName: 'SHREE MEDICAL STORE (PATNA)', mrName: 'MR RAHUL KUMAR (MR1258)', groupName: 'Biochemic', packingSize: '6X', qty: 30, unit: 'Pcs', remarks: '--' },
    { sno: 4, orderId: 'ORD890520002', partyName: 'SHREE MEDICAL STORE (PATNA)', mrName: 'MR RAHUL KUMAR (MR1258)', groupName: 'Mother Tincture', packingSize: '450 ml', qty: 15, unit: 'Box', remarks: 'Regular' },
    { sno: 5, orderId: 'ORD890520002', partyName: 'SHREE MEDICAL STORE (PATNA)', mrName: 'MR RAHUL KUMAR (MR1258)', groupName: 'Mother Tincture', packingSize: '15 ml', qty: 10, unit: 'Box', remarks: 'Regular' }
  ]);

  // 4. Patent / Non Orders Added to Challan Table
  const [patentAdded, setPatentAdded] = useState([
    { sno: 1, groupName: 'Patent Medicine', itemName: 'ORS Powder', packingSize: '21.80 gm', qty: 50, unit: 'Pcs', batchNo: 'OB00625', mfgDate: '01/05/2025', rate: 12.50, amount: 625.00 },
    { sno: 2, groupName: 'Personal Care', itemName: 'Gauze Roll', packingSize: '10 cm x 3 m', qty: 30, unit: 'Pcs', batchNo: 'GR5533', mfgDate: '15/04/2025', rate: 15.00, amount: 450.00 }
  ]);
  // Handle printing challan in a clean isolated popup window to bypass flexbox/viewports limits
  const handlePrint = () => {
    const printWindow = window.open('', '_blank', 'width=900,height=700');
    if (!printWindow) {
      alert('Please allow popups to print the delivery challan.');
      return;
    }
    
    const ordersRows = ordersAdded.map((item, idx) => `
      <tr>
        <td style="text-align: center; border: 1px solid #000000; padding: 6px 4px;">${idx + 1}</td>
        <td style="border: 1px solid #000000; padding: 6px 6px; font-weight: bold; color: #0d47a1;">${item.orderId}</td>
        <td style="border: 1px solid #000000; padding: 6px 6px;">${item.partyName}</td>
        <td style="text-align: center; border: 1px solid #000000; padding: 6px 4px;">******</td>
        <td style="border: 1px solid #000000; padding: 6px 6px;">${item.groupName}</td>
        <td style="border: 1px solid #000000; padding: 6px 6px;">${item.packingSize}</td>
        <td style="text-align: right; border: 1px solid #000000; padding: 6px 6px;">${item.qty}</td>
        <td style="text-align: center; border: 1px solid #000000; padding: 6px 4px;">${item.unit}</td>
        <td style="border: 1px solid #000000; padding: 6px 6px;">${item.remarks}</td>
      </tr>
    `).join('');

    const patentRows = patentAdded.map((item, idx) => `
      <tr>
        <td style="text-align: center; border: 1px solid #000000; padding: 6px 4px;">${idx + 1}</td>
        <td style="border: 1px solid #000000; padding: 6px 6px;">${item.groupName}</td>
        <td style="border: 1px solid #000000; padding: 6px 6px; font-weight: bold; color: #0d47a1;">${item.itemName}</td>
        <td style="border: 1px solid #000000; padding: 6px 6px;">${item.packingSize}</td>
        <td style="text-align: right; border: 1px solid #000000; padding: 6px 6px;">${item.qty}</td>
        <td style="text-align: center; border: 1px solid #000000; padding: 6px 4px;">${item.unit}</td>
        <td style="border: 1px solid #000000; padding: 6px 6px;">${item.batchNo}</td>
        <td style="text-align: center; border: 1px solid #000000; padding: 6px 4px;">${item.mfgDate}</td>
        <td style="text-align: right; border: 1px solid #000000; padding: 6px 6px;">${item.rate.toFixed(2)}</td>
        <td style="text-align: right; border: 1px solid #000000; padding: 6px 6px;">${item.amount.toFixed(2)}</td>
      </tr>
    `).join('');

    const formattedDate = challanDate.split('-').reverse().join('/');

    const content = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Delivery Challan - ${challanNo}</title>
          <style>
            @page {
              size: portrait;
              margin: 12mm 10mm;
            }
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              font-size: 11px;
              line-height: 1.4;
              color: #000000;
              margin: 0;
              padding: 0;
              background-color: #ffffff;
            }
            .challan-print-layout {
              width: 100%;
              box-sizing: border-box;
            }
            .print-header {
              display: flex;
              justify-content: space-between;
              align-items: flex-start;
              gap: 20px;
              margin-bottom: 12px;
              width: 100%;
            }
            .print-company-logo {
              display: flex;
              align-items: flex-start;
              gap: 12px;
              flex: 1.8;
            }
            .print-metadata {
              display: flex;
              flex-direction: column;
              gap: 4px;
              flex: 1;
              border-left: 1px dashed #cbd5e1;
              padding-left: 15px;
            }
            .print-customer {
              display: flex;
              flex-direction: column;
              gap: 4px;
              flex: 1.2;
              border-left: 1px dashed #cbd5e1;
              padding-left: 15px;
            }
            .print-table {
              width: 100%;
              border-collapse: collapse;
              margin: 10px 0;
              font-size: 10.5px;
            }
            .print-table th {
              background-color: #f8fafc;
              text-align: left;
              font-weight: bold;
              border: 1px solid #000000;
              padding: 8px 6px;
              font-size: 11px;
            }
            .print-table td {
              border: 1px solid #000000;
              padding: 6px 6px;
            }
          </style>
        </head>
        <body>
          <div class="challan-print-layout">
            <div class="print-header">
              <div class="print-company-logo">
                <img src="${window.location.origin}/src/assets/dr.scdebs-logo.png" alt="DR. S.C. DEB Logo" style="height: 48px; width: auto;" />
                <div>
                  <h1 style="margin: 0 0 4px 0; font-size: 13.5px; font-weight: bold; color: #000000; font-family: 'Segoe UI', sans-serif;">
                    Dr S C Deb Homoeo Research Laboratory Pvt. Ltd.
                  </h1>
                  <p style="margin: 0; font-size: 9.5px; color: #444444; line-height: 1.3;">
                    59, Old Jessore Road, Ganga Nagar, Kolkata, West Bengal - 700132.
                  </p>
                </div>
              </div>
              
              <div class="print-metadata">
                <div><b>Delivery challan no.:</b></div>
                <div style="padding-bottom: 2px; font-weight: bold;">${challanNo}</div>
                <div><b>Date:</b> ${formattedDate} &nbsp;&nbsp; <b>Time:</b> 05:09 PM</div>
                <div><b>Vehical no:</b> ${vehicleNo || '--'}</div>
                <div><b>Driver name:</b> ${driverName || '--'}</div>
              </div>
              
              <div class="print-customer">
                <div><b>Party name:</b></div>
                <div style="padding-bottom: 2px; font-weight: bold;">${selectedParty}</div>
                <div><b>Address:</b></div>
                <div>${selectedTerritory}</div>
              </div>
            </div>
            
            <hr style="border: none; border-top: 1px solid #000000; margin: 8px 0;" />
            
            <!-- Print Table 1: Orders -->
            <table class="print-table">
              <thead>
                <tr>
                  <th style="width: 5%; text-align: center;">Sl.No</th>
                  <th style="width: 15%;">Order ID</th>
                  <th style="width: 25%;">Party Name</th>
                  <th style="width: 10%; text-align: center;">MR Name</th>
                  <th style="width: 18%;">Group Name</th>
                  <th style="width: 12%;">Packing Size</th>
                  <th style="width: 6%; text-align: right;">Qty</th>
                  <th style="width: 8%; text-align: center;">Unit</th>
                  <th style="width: 10%;">Remarks</th>
                </tr>
              </thead>
              <tbody>
                ${ordersRows}
              </tbody>
            </table>
            
            <hr style="border: none; border-top: 1px solid #000000; margin: 8px 0 16px 0;" />
            
            <!-- Print Table 2: Patent Medicine -->
            <table class="print-table">
              <thead>
                <tr>
                  <th style="width: 5%; text-align: center;">Sl.No.</th>
                  <th style="width: 18%;">Group Name</th>
                  <th style="width: 18%;">Item Name</th>
                  <th style="width: 12%;">Packing Size</th>
                  <th style="width: 6%; text-align: right;">Qty</th>
                  <th style="width: 8%; text-align: center;">Unit</th>
                  <th style="width: 10%;">Batch No.</th>
                  <th style="width: 12%; text-align: center;">Mfg Date</th>
                  <th style="width: 10%; text-align: right;">MRP(₹)</th>
                  <th style="width: 11%; text-align: right;">Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                ${patentRows}
              </tbody>
            </table>
          </div>
          
          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
                window.close();
              }, 300);
            };
          </script>
        </body>
      </html>
    `;
    
    printWindow.document.write(content);
    printWindow.document.close();
  };
  // Handle searching for order
  const handleOrderSearch = () => {
    if (searchOrderId.trim().toUpperCase() === 'ORD890120005') {
      setSearchedOrder({
        found: true,
        id: 'ORD890120005',
        date: '20/05/2025',
        amount: '₹ 8,450.00',
        status: 'Approved'
      });
    } else {
      setSearchedOrder({
        found: true,
        id: searchOrderId.trim().toUpperCase() || 'ORD890120005',
        date: '08/07/2026',
        amount: '₹ 15,350.00',
        status: 'Approved'
      });
    }
  };

  // Add more item rows
  const handleAddEntryRow = () => {
    setEntryRows([...entryRows, { groupName: 'Mother Tincture', packingSize: '30 ml', qty: 10, unit: 'Box', remarks: '' }]);
  };

  // Delete item row
  const handleDeleteEntryRow = (idx) => {
    setEntryRows(entryRows.filter((_, i) => i !== idx));
  };

  // Update item row values
  const handleUpdateRowValue = (idx, field, value) => {
    const updated = entryRows.map((row, i) => {
      if (i === idx) {
        return { ...row, [field]: value };
      }
      return row;
    });
    setEntryRows(updated);
  };

  // Add items from form to challan table
  const handleAddToChallan = () => {
    const startSno = ordersAdded.length + 1;
    const newItems = entryRows.map((row, idx) => ({
      sno: startSno + idx,
      orderId: searchedOrder.id || 'ORD890120005',
      partyName: selectedParty,
      mrName: selectedRep,
      groupName: row.groupName,
      packingSize: row.packingSize,
      qty: parseInt(row.qty) || 0,
      unit: row.unit,
      remarks: row.remarks || '--'
    }));
    setOrdersAdded([...ordersAdded, ...newItems]);
  };

  // Delete item from added list
  const handleDeleteAddedItem = (sno) => {
    setOrdersAdded(ordersAdded.filter(item => item.sno !== sno).map((item, idx) => ({ ...item, sno: idx + 1 })));
  };

  // Delete item from patent list
  const handleDeletePatentItem = (sno) => {
    setPatentAdded(patentAdded.filter(item => item.sno !== sno).map((item, idx) => ({ ...item, sno: idx + 1 })));
  };

  // Summarize category totals
  // Mother Tincture Qty: Sum of Qty in ordersAdded where groupName === 'Mother Tincture'
  const getGroupTotalQty = (groupName) => {
    if (groupName === 'Patent Medicine' || groupName === 'Personal Care') {
      return patentAdded
        .filter(item => item.groupName === groupName)
        .reduce((sum, item) => sum + item.qty, 0);
    }
    return ordersAdded
      .filter(item => item.groupName === groupName)
      .reduce((sum, item) => sum + item.qty, 0);
  };

  const getGroupTotalAmount = (groupName) => {
    if (groupName === 'Patent Medicine' || groupName === 'Personal Care') {
      return patentAdded
        .filter(item => item.groupName === groupName)
        .reduce((sum, item) => sum + item.amount, 0);
    }
    // Mock values for standard order categories
    const qty = getGroupTotalQty(groupName);
    if (groupName === 'Mother Tincture') return qty * 84;
    if (groupName === 'Dilution') return qty * 92.85;
    if (groupName === 'Biochemic') return qty * 55;
    return 0;
  };

  // Total Summary values
  const totalOrders = new Set(ordersAdded.map(item => item.orderId)).size;
  const totalLines = ordersAdded.length;
  const totalPatentItems = patentAdded.length;
  const totalQty = ordersAdded.reduce((sum, item) => sum + item.qty, 0) + patentAdded.reduce((sum, item) => sum + item.qty, 0);

  const grandAmount = 
    getGroupTotalAmount('Mother Tincture') + 
    getGroupTotalAmount('Dilution') + 
    getGroupTotalAmount('Biochemic') + 
    getGroupTotalAmount('Patent Medicine') + 
    getGroupTotalAmount('Personal Care');

  const groupsList = [
    'Mother Tincture', 'Dilution', 'Biochemic', 'Patent Medicine', 'Personal Care', 
    'Combination Medicine', 'Veterinary', 'Drops', 'Ointment'
  ];

  return (
    <div className="challan-page-wrapper">
      <style>{`
        .challan-page-wrapper {
          width: 100%;
          box-sizing: border-box;
          font-family: 'Inter', -apple-system, sans-serif;
          text-align: left;
        }
        
        /* Layout Grid */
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
        .actions-right-buttons {
          display: flex;
          gap: 12px;
        }
        
        /* Grid definitions */
        .challan-grid-2 {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
          gap: 20px;
          margin-bottom: 20px;
        }
        .challan-grid-equal {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
          margin-bottom: 20px;
        }
        @media (max-width: 1100px) {
          .challan-grid-2, .challan-grid-equal {
            grid-template-columns: 1fr;
          }
        }
        
        /* Cards */
        .challan-card {
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 24px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          gap: 20px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.02);
        }
        .card-header-title {
          font-size: 0.74rem;
          font-weight: 800;
          color: #0d47a1;
          margin: 0;
          text-transform: uppercase;
          letter-spacing: 0.3px;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        
        /* Forms */
        .form-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        .form-grid-2-fields {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        @media (max-width: 600px) {
          .form-grid-3, .form-grid-2-fields {
            grid-template-columns: 1fr;
          }
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .form-label {
          font-size: 0.64rem;
          font-weight: 700;
          color: #475569;
          text-transform: uppercase;
          letter-spacing: 0.2px;
        }
        .required-star {
          color: #dc2626;
          margin-left: 2px;
        }
        .form-control {
          padding: 6px 10px;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          font-size: 0.72rem;
          color: #1e293b;
          font-weight: 600;
          outline: none;
          background-color: #ffffff;
          box-sizing: border-box;
          width: 100%;
          height: 30px;
          font-family: inherit;
        }
        .form-control:focus {
          border-color: #0d47a1;
          box-shadow: 0 0 0 1px rgba(13,71,161,0.1);
        }
        .form-control:disabled {
          background-color: #f8fafc;
          color: #64748b;
          cursor: not-allowed;
        }
        .form-textarea {
          padding: 6px 10px;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          font-size: 0.72rem;
          color: #1e293b;
          font-weight: 600;
          outline: none;
          background-color: #ffffff;
          box-sizing: border-box;
          width: 100%;
          min-height: 70px;
          resize: vertical;
          font-family: inherit;
        }
        .form-textarea:focus {
          border-color: #0d47a1;
        }
        
        /* Tab select in card */
        .card-tabs-bar {
          display: flex;
          gap: 24px;
          border-bottom: 1px solid #e2e8f0;
          margin-bottom: 4px;
        }
        .card-tab-item {
          padding-bottom: 8px;
          font-size: 0.74rem;
          font-weight: 700;
          color: #64748b;
          cursor: pointer;
          border-bottom: 2px solid transparent;
          transition: all 0.2s ease;
        }
        .card-tab-item.active {
          color: #0d47a1;
          border-bottom-color: #0d47a1;
        }
        
        /* Order Search Bar */
        .order-search-row {
          display: flex;
          align-items: flex-end;
          gap: 12px;
        }
        .search-input-wrapper {
          display: flex;
          flex-grow: 1;
          position: relative;
        }
        .btn-search {
          background-color: #0d47a1;
          color: white;
          border: none;
          border-top-right-radius: 6px;
          border-bottom-right-radius: 6px;
          width: 34px;
          height: 30px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          outline: none;
        }
        .btn-search:hover {
          background-color: #002171;
        }
        .search-info-pill {
          background-color: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          padding: 8px 14px;
          display: flex;
          gap: 16px;
          font-size: 0.68rem;
          font-weight: 600;
          color: #475569;
          align-items: center;
          box-sizing: border-box;
        }
        .status-pill-green {
          background-color: rgba(22, 163, 74, 0.08);
          color: #16a34a;
          padding: 2px 6px;
          border-radius: 4px;
          font-weight: 800;
        }
        
        /* Item Entry Rows */
        .entry-rows-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: 100%;
        }
        .entry-row-header {
          display: grid;
          grid-template-columns: 2fr 1.5fr 1fr 1.2fr 2fr 0.3fr;
          gap: 10px;
          font-size: 0.62rem;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
        }
        .entry-row-item {
          display: grid;
          grid-template-columns: 2fr 1.5fr 1fr 1.2fr 2fr 0.3fr;
          gap: 10px;
          align-items: center;
        }
        .radio-box-group {
          display: flex;
          gap: 8px;
          align-items: center;
          height: 30px;
        }
        .radio-label {
          display: flex;
          align-items: center;
          gap: 3px;
          font-size: 0.7rem;
          font-weight: 600;
          color: #1e293b;
          cursor: pointer;
        }
        .radio-input {
          cursor: pointer;
          accent-color: #0d47a1;
          transform: scale(0.9);
        }
        .btn-icon-delete {
          background: transparent;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
          border-radius: 4px;
          transition: all 0.2s ease;
        }
        .btn-icon-delete:hover {
          background-color: #fee2e2;
        }
        .add-more-link {
          font-size: 0.7rem;
          font-weight: 700;
          color: #0d47a1;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          margin-top: 4px;
          align-self: flex-start;
        }
        .add-more-link:hover {
          text-decoration: underline;
        }
        
        /* Table styles */
        .table-card-container {
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          overflow-x: auto;
          overflow-y: hidden;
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
          padding: 8px 6px;
          border-bottom: 1px solid #cbd5e1;
          text-transform: uppercase;
          white-space: nowrap;
        }
        .challan-table td {
          font-size: 0.68rem;
          color: #1e293b;
          font-weight: 700;
          padding: 8px 6px;
          border-bottom: 1px solid #e2e8f0;
          white-space: nowrap;
        }
        .challan-table tr:last-child td {
          border-bottom: none;
        }
        .table-totals-footer {
          background-color: #f8fafc;
          border-top: 1.5px solid #cbd5e1;
          padding: 10px 16px;
          display: flex;
          justify-content: space-between;
          font-size: 0.72rem;
          font-weight: 800;
          color: #475569;
        }
        
        /* Buttons general */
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
          background-color: #0d47a1;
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
        }
        .btn-solid-action:hover {
          background-color: #002171;
        }
        .btn-card-action {
          align-self: flex-end;
          margin-top: 8px;
        }
        
        /* Summary bar bottom */
        .summary-bar-container {
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 16px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
          margin-bottom: 20px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.02);
        }
        .summary-blocks-group {
          display: flex;
          gap: 32px;
          flex-wrap: wrap;
        }
        .summary-info-block {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .summary-info-title {
          font-size: 0.65rem;
          font-weight: 800;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.3px;
        }
        .summary-info-value {
          font-size: 1.15rem;
          font-weight: 900;
          color: #0f172a;
        }
        .grand-amount-highlight {
          color: #16a34a;
          font-size: 1.25rem;
        }
        .btn-summary-clear {
          background: transparent;
          border: none;
          color: #dc2626;
          font-size: 0.78rem;
          font-weight: 800;
          cursor: pointer;
          outline: none;
          padding: 8px 12px;
          border-radius: 6px;
        }
        .btn-summary-clear:hover {
          background-color: #fef2f2;
        }
        .btn-summary-cancel {
          background: transparent;
          border: 1px solid #cbd5e1;
          color: #475569;
          font-size: 0.78rem;
          font-weight: 700;
          border-radius: 6px;
          padding: 8px 20px;
          cursor: pointer;
          outline: none;
          height: 36px;
        }
        .btn-summary-cancel:hover {
          background-color: #f8fafc;
        }
        .btn-summary-generate {
          background-color: #0d47a1;
          color: white;
          border: none;
          font-size: 0.78rem;
          font-weight: 800;
          border-radius: 6px;
          padding: 8px 24px;
          cursor: pointer;
          outline: none;
          height: 36px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .btn-summary-generate:hover {
          background-color: #002171;
        }
        
        /* Print Layout Screen Styling */
        .challan-print-layout {
          display: none;
        }
      `}</style>

      {/* Top Header Actions */}
      <div className="challan-top-actions">
        <div className="page-title-block">
          <h2>Order Entry in Challan</h2>
        </div>
        <div className="actions-right-buttons">
          <button className="btn-outline-action" onClick={handlePrint}><PrintIcon /> Print Challan</button>
          <button className="btn-outline-action"><SaveIcon /> Save Draft</button>
          <button className="btn-solid-action"><GenerateIcon /> Generate Challan</button>
        </div>
      </div>

      {/* Grid: 1. Challan Details & 2. Add Items */}
      <div className="challan-grid-2">
        {/* Card 1: Challan Details */}
        <div className="challan-card">
          <h3 className="card-header-title">1. Challan Details</h3>
          
          <div className="form-grid-2-fields">
            <div className="form-group">
              <label className="form-label">Challan Number (Auto Generated)</label>
              <input type="text" className="form-control" value={challanNo} disabled />
            </div>
            <div className="form-group">
              <label className="form-label">Challan Date<span className="required-star">*</span></label>
              <input type="date" className="form-control" value={challanDate} onChange={e => setChallanDate(e.target.value)} />
            </div>
          </div>

          <div className="form-grid-2-fields">
            <div className="form-group">
              <label className="form-label">Party / Customer<span className="required-star">*</span></label>
              <select className="form-control" value={selectedParty} onChange={e => setSelectedParty(e.target.value)}>
                <option value="SHREE MEDICAL STORE (PATNA)">SHREE MEDICAL STORE (PATNA)</option>
                <option value="JANATA MEDICAL HALL (PATNA)">JANATA MEDICAL HALL (PATNA)</option>
                <option value="NEW LIFE MEDICALS (PATNA)">NEW LIFE MEDICALS (PATNA)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Territory<span className="required-star">*</span></label>
              <select className="form-control" value={selectedTerritory} onChange={e => setSelectedTerritory(e.target.value)}>
                <option value="PATNA">PATNA</option>
                <option value="MUZAFFARPUR">MUZAFFARPUR</option>
                <option value="BHAGALPUR">BHAGALPUR</option>
              </select>
            </div>
          </div>

          <div className="form-grid-2-fields">
            <div className="form-group">
              <label className="form-label">Sales Representative (MR)<span className="required-star">*</span></label>
              <select className="form-control" value={selectedRep} onChange={e => setSelectedRep(e.target.value)}>
                <option value="MR RAHUL KUMAR (MR1258)">MR RAHUL KUMAR (MR1258)</option>
                <option value="MR AMIT KUMAR (MR1259)">MR AMIT KUMAR (MR1259)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Transporter<span className="required-star">*</span></label>
              <select className="form-control" value={transporter} onChange={e => setTransporter(e.target.value)}>
                <option value="MAA TRANSPORT">MAA TRANSPORT</option>
                <option value="SCD LOGISTICS">SCD LOGISTICS</option>
              </select>
            </div>
          </div>

          <div className="form-grid-3">
            <div className="form-group">
              <label className="form-label">Vehicle Number</label>
              <input type="text" className="form-control" value={vehicleNo} onChange={e => setVehicleNo(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Driver Name</label>
              <input type="text" className="form-control" value={driverName} onChange={e => setDriverName(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Driver Mobile</label>
              <input type="text" className="form-control" value={driverMobile} onChange={e => setDriverMobile(e.target.value)} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Remarks</label>
            <textarea className="form-textarea" placeholder="Enter remarks (optional)" value={remarks} onChange={e => setRemarks(e.target.value)} />
          </div>
        </div>

        {/* Card 2: Add Items to Challan */}
        <div className="challan-card">
          <div className="card-tabs-bar">
            <div className="card-tab-item active">Orders (By Order ID)</div>
            <div className="card-tab-item">Patent / Non Orders (Manual Entry)</div>
          </div>

          {/* Search bar */}
          <div className="order-search-row">
            <div className="form-group" style={{ flexGrow: 1 }}>
              <label className="form-label">Order Search</label>
              <div className="search-input-wrapper">
                <input 
                  type="text" 
                  className="form-control" 
                  style={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
                  placeholder="Enter Order ID" 
                  value={searchOrderId}
                  onChange={e => setSearchOrderId(e.target.value)}
                />
                <button className="btn-search" onClick={handleOrderSearch}><SearchIcon /></button>
              </div>
            </div>

            <div className="form-group">
              <div className="search-info-pill">
                <span>Order Date: <b>{searchedOrder.date}</b></span>
                <span>Order Amount: <b>{searchedOrder.amount}</b></span>
                <span>Order Status: <span className="status-pill-green">{searchedOrder.status}</span></span>
              </div>
            </div>
          </div>

          {/* Order Entry table list */}
          <div className="form-group" style={{ gap: '12px' }}>
            <label className="form-label">Order Entry (Multiple Group & Packing Size)</label>
            <div className="entry-rows-container">
              <div className="entry-row-header">
                <div>Group Name<span className="required-star">*</span></div>
                <div>Packing Size<span className="required-star">*</span></div>
                <div>Quantity<span className="required-star">*</span></div>
                <div>Unit<span className="required-star">*</span></div>
                <div>Remarks</div>
                <div style={{ textAlign: 'center' }}>Action</div>
              </div>

              {entryRows.map((row, idx) => (
                <div className="entry-row-item" key={idx}>
                  <select 
                    className="form-control" 
                    value={row.groupName}
                    onChange={e => handleUpdateRowValue(idx, 'groupName', e.target.value)}
                  >
                    <option value="Mother Tincture">Mother Tincture</option>
                    <option value="Dilution">Dilution</option>
                    <option value="Biochemic">Biochemic</option>
                  </select>

                  <select 
                    className="form-control" 
                    value={row.packingSize}
                    onChange={e => handleUpdateRowValue(idx, 'packingSize', e.target.value)}
                  >
                    {row.groupName === 'Mother Tincture' && (
                      <>
                        <option value="30 ml">30 ml</option>
                        <option value="15 ml">15 ml</option>
                        <option value="450 ml">450 ml</option>
                      </>
                    )}
                    {row.groupName === 'Dilution' && (
                      <>
                        <option value="200 CH">200 CH</option>
                        <option value="30 CH">30 CH</option>
                        <option value="1M">1M</option>
                      </>
                    )}
                    {row.groupName === 'Biochemic' && (
                      <>
                        <option value="6X">6X</option>
                        <option value="12X">12X</option>
                        <option value="30X">30X</option>
                      </>
                    )}
                  </select>

                  <input 
                    type="number" 
                    className="form-control" 
                    value={row.qty} 
                    onChange={e => handleUpdateRowValue(idx, 'qty', parseInt(e.target.value) || 0)} 
                  />

                  <div className="radio-box-group">
                    <label className="radio-label">
                      <input 
                        type="radio" 
                        className="radio-input" 
                        name={`unit_${idx}`} 
                        checked={row.unit === 'Box'}
                        onChange={() => handleUpdateRowValue(idx, 'unit', 'Box')}
                      /> Box
                    </label>
                    <label className="radio-label">
                      <input 
                        type="radio" 
                        className="radio-input" 
                        name={`unit_${idx}`} 
                        checked={row.unit === 'Pcs'}
                        onChange={() => handleUpdateRowValue(idx, 'unit', 'Pcs')}
                      /> Pcs
                    </label>
                  </div>

                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="--"
                    value={row.remarks} 
                    onChange={e => handleUpdateRowValue(idx, 'remarks', e.target.value)} 
                  />

                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <button className="btn-icon-delete" onClick={() => handleDeleteEntryRow(idx)}><TrashIcon /></button>
                  </div>
                </div>
              ))}
            </div>

            <div className="add-more-link" onClick={handleAddEntryRow}><PlusIcon /> Add More Group</div>
          </div>

          <button className="btn-solid-action btn-card-action" onClick={handleAddToChallan}>Add To Challan</button>
        </div>
      </div>

      {/* Grid: 3. Orders Added Table & 4. Patent Added Table */}
      <div className="challan-grid-equal">
        {/* Table 3: Orders Added */}
        <div className="challan-card">
          <h3 className="card-header-title">Orders Added to Challan (Multiple Group & Packing Size)</h3>
          
          <div className="table-card-container">
            <table className="challan-table">
              <thead>
                <tr>
                  <th>S.No.</th>
                  <th>Order ID</th>
                  <th>Party Name</th>
                  <th>MR Name</th>
                  <th>Group Name</th>
                  <th>Packing Size</th>
                  <th>Qty</th>
                  <th>Unit</th>
                  <th>Remarks</th>
                  <th style={{ textAlign: 'center' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {ordersAdded.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.sno}</td>
                    <td style={{ color: '#0d47a1' }}>{item.orderId}</td>
                    <td>{item.partyName.split(' ')[0]}</td>
                    <td>{item.mrName.split(' ')[1]}</td>
                    <td>{item.groupName}</td>
                    <td>{item.packingSize}</td>
                    <td>{item.qty}</td>
                    <td>{item.unit}</td>
                    <td>{item.remarks}</td>
                    <td style={{ textAlign: 'center' }}>
                      <button className="btn-icon-delete" onClick={() => handleDeleteAddedItem(item.sno)}><TrashIcon /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            <div className="table-totals-footer">
              <span>Total Orders: <b>{totalOrders}</b></span>
              <span>Total Lines: <b>{totalLines}</b></span>
              <span>Total Qty: <b>{ordersAdded.reduce((sum, item) => sum + item.qty, 0)}</b></span>
            </div>
          </div>
        </div>

        {/* Table 4: Patent Items Added */}
        <div className="challan-card">
          <h3 className="card-header-title">Patent / Non Orders Added to Challan</h3>
          
          <div className="table-card-container">
            <table className="challan-table">
              <thead>
                <tr>
                  <th>S.No.</th>
                  <th>Group Name</th>
                  <th>Item Name</th>
                  <th>Packing Size</th>
                  <th>Qty</th>
                  <th>Unit</th>
                  <th>Batch No.</th>
                  <th>Mfg Date</th>
                  <th>Rate (₹)</th>
                  <th>Amount (₹)</th>
                  <th style={{ textAlign: 'center' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {patentAdded.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.sno}</td>
                    <td>{item.groupName}</td>
                    <td style={{ color: '#0d47a1' }}>{item.itemName}</td>
                    <td>{item.packingSize}</td>
                    <td>{item.qty}</td>
                    <td>{item.unit}</td>
                    <td>{item.batchNo}</td>
                    <td>{item.mfgDate}</td>
                    <td>{item.rate.toFixed(2)}</td>
                    <td>{item.amount.toFixed(2)}</td>
                    <td style={{ textAlign: 'center' }}>
                      <button className="btn-icon-delete" onClick={() => handleDeletePatentItem(item.sno)}><TrashIcon /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="table-totals-footer">
              <span>Total Patent Items: <b>{totalPatentItems}</b></span>
              <span style={{ color: '#16a34a' }}>Patent Items Amount: <b>₹ {patentAdded.reduce((sum, item) => sum + item.amount, 0).toFixed(2)}</b></span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 5: Product Category Summary */}
      <div className="challan-card" style={{ marginBottom: '20px' }}>
        <h3 className="card-header-title">Product Category Summary (Group Wise)</h3>
        
        <div className="table-card-container">
          <table className="challan-table">
            <thead>
              <tr>
                <th>Group Name</th>
                {groupsList.map(g => <th key={g} style={{ textAlign: 'right' }}>{g}</th>)}
                <th style={{ textAlign: 'right' }}>Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><b>Total Quantity</b></td>
                {groupsList.map(g => <td key={g} style={{ textAlign: 'right' }}>{getGroupTotalQty(g)}</td>)}
                <td style={{ textAlign: 'right', color: '#0d47a1' }}><b>{totalQty}</b></td>
              </tr>
              <tr>
                <td><b>Amount (₹)</b></td>
                {groupsList.map(g => <td key={g} style={{ textAlign: 'right' }}>{getGroupTotalAmount(g).toFixed(2)}</td>)}
                <td style={{ textAlign: 'right', color: '#16a34a' }}><b>₹ {grandAmount.toFixed(2)}</b></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Summary Bar */}
      <div className="summary-bar-container">
        <div className="summary-blocks-group">
          <div className="summary-info-block">
            <span className="summary-info-title">Total Orders</span>
            <span className="summary-info-value">{totalOrders}</span>
          </div>
          <div className="summary-info-block">
            <span className="summary-info-title">Total Lines (Order Items)</span>
            <span className="summary-info-value">{totalLines}</span>
          </div>
          <div className="summary-info-block">
            <span className="summary-info-title">Total Patent Items</span>
            <span className="summary-info-value">{totalPatentItems}</span>
          </div>
          <div className="summary-info-block">
            <span className="summary-info-title">Total Quantity</span>
            <span className="summary-info-value" style={{ color: '#0d47a1' }}>{totalQty}</span>
          </div>
          <div className="summary-info-block">
            <span className="summary-info-title">Grand Amount</span>
            <span className="summary-info-value grand-amount-highlight">₹ {grandAmount.toFixed(2)}</span>
          </div>
        </div>

        <div className="actions-right-buttons">
          <button className="btn-summary-clear" onClick={() => setOrdersAdded([])}>Clear All</button>
          <button className="btn-summary-cancel">Cancel</button>
          <button className="btn-summary-generate"><GenerateIcon /> Generate Challan</button>
        </div>
      </div>

    </div>
  );
};

export default ChallanEntry;

import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config';
import drScdLogoImg from '../assets/dr.scdebs-logo.png';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import CustomNotification from '../components/CustomNotification';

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

const ChallanEntry = ({ challans = [], setChallans, editingChallan, setEditingChallan, orders = [], fetchChallans, onBack }) => {
  // 1. Challan Details State
  const [notification, setNotification] = useState({ open: false, title: '', message: '', type: 'success' });
  const showNotification = (title, message, type = 'success') => {
    setNotification({ open: true, title, message, type });
  };
  const closeNotification = () => {
    setNotification(prev => ({ ...prev, open: false }));
    if (notification.type === 'success' && onBack) {
      onBack();
    }
  };

  const [challanNo, setChallanNo] = useState('');
  const [challanDate, setChallanDate] = useState('');
  const [selectedParty, setSelectedParty] = useState('');
  const [partyAddress, setPartyAddress] = useState('');
  const [selectedTerritory, setSelectedTerritory] = useState('');
  const [selectedRep, setSelectedRep] = useState('');
  const [transporter, setTransporter] = useState('');
  const [vehicleNo, setVehicleNo] = useState('');
  const [driverName, setDriverName] = useState('');
  const [driverMobile, setDriverMobile] = useState('');
  const [remarks, setRemarks] = useState('');

  const [dbParties, setDbParties] = useState([]);
  const [dbMrs, setDbMrs] = useState([]);
  const [dbTransporters, setDbTransporters] = useState([]);
  const [dbTerritories, setDbTerritories] = useState([]);

  useEffect(() => {
    if (editingChallan) {
      // Save full challenge object to sessionStorage so refresh can restore it
      try {
        sessionStorage.setItem('editingChallan', JSON.stringify(editingChallan));
        sessionStorage.setItem('editingChallanId', editingChallan.dbId || editingChallan.id);
      } catch (e) { /* ignore quota */ }
      applyChallanData(editingChallan);
    } else {
      // Check sessionStorage in case of page refresh
      const saved = sessionStorage.getItem('editingChallan');
      if (saved) {
        try {
          const data = JSON.parse(saved);
          applyChallanData(data);
        } catch (e) {
          sessionStorage.removeItem('editingChallan');
          resetToNew();
        }
      } else {
        const savedId = sessionStorage.getItem('editingChallanId');
        if (savedId) {
          fetch(`${API_BASE_URL}/api/challans/${savedId}`)
            .then(res => res.ok ? res.json() : null)
            .then(data => {
              if (data) {
                applyChallanData(data);
              } else {
                sessionStorage.removeItem('editingChallanId');
                resetToNew();
              }
            })
            .catch(() => {
              sessionStorage.removeItem('editingChallanId');
              resetToNew();
            });
        } else {
          resetToNew();
        }
      }
    }
  }, [editingChallan]);

  const applyChallanData = (challan) => {
    setChallanNo(challan.challanNo);
    setChallanDate(challan.date);
    setSelectedParty(challan.partyName);
    setPartyAddress(challan.partyAddress || '');
    setSelectedTerritory(challan.territory || '');
    setSelectedRep(challan.mrName || '');
    setTransporter(challan.transporter || '');
    setVehicleNo(challan.vehicleNo || '');
    setDriverName(challan.driverName || '');
    setDriverMobile(challan.driverMobile || '');
    setRemarks(challan.remarks || '');
    setOrdersAdded(Array.isArray(challan.ordersAdded) ? challan.ordersAdded : (typeof challan.ordersAdded === 'string' ? JSON.parse(challan.ordersAdded) : []));
    setPatentAdded(Array.isArray(challan.patentAdded) ? challan.patentAdded : (typeof challan.patentAdded === 'string' ? JSON.parse(challan.patentAdded) : []));
  };

  const resetToNew = () => {
    let maxSeq = 0;
    const currentFY = (() => {
      const today = new Date();
      const year = today.getFullYear();
      const month = today.getMonth();
      if (month >= 3) {
        return `${year}-${String(year + 1).slice(2)}`;
      } else {
        return `${year - 1}-${String(year).slice(2)}`;
      }
    })();

    if (Array.isArray(challans)) {
      challans.forEach(c => {
        if (c && c.challanNo) {
          if (c.challanNo.startsWith('SCD/CHNO/')) {
            const parts = c.challanNo.split('/');
            if (parts.length === 4) {
              const seq = parseInt(parts[2], 10);
              if (!isNaN(seq) && seq > maxSeq) {
                maxSeq = seq;
              }
            }
          }
        }
      });
    }

    const nextSeqStr = String(maxSeq + 1).padStart(3, '0');
    setChallanNo(`SCD/CHNO/${nextSeqStr}/${currentFY}`);
    setChallanDate(new Date().toISOString().split('T')[0]);
    setSelectedParty('');
    setPartyAddress('');
    setSelectedTerritory('');
    setSelectedRep('');
    setTransporter('');
    setVehicleNo('');
    setDriverName('');
    setDriverMobile('');
    setRemarks('');
    setOrdersAdded([]);
    setPatentAdded([]);
    setPatentRows([{ selected: false, itemName: '', packingSize: '', qty: 0, unit: 'Pcs', batchNo: '', mfgDate: '', rate: 0, remarks: '' }]);
  };


  // 2. Add Orders State (Search and Items rows)
  const [searchOrderId, setSearchOrderId] = useState('');
  const [searchedOrder, setSearchedOrder] = useState({
    found: false,
    id: '',
    date: '--',
    amount: '₹ 0.00',
    status: '--',
    partyName: '',
    partyCode: '',
    partyAddress: '',
    asmName: ''
  });

  const [entryRows, setEntryRows] = useState([]);

  // 3. Orders Added to Challan Table
  const [ordersAdded, setOrdersAdded] = useState([]);

  // 4. Patent / Non Orders Added to Challan Table
  const [patentAdded, setPatentAdded] = useState([]);

  const [activeChallanTab, setActiveChallanTab] = useState('orders');
  const [allProducts, setAllProducts] = useState([]);
  const [dbPatents, setDbPatents] = useState([]);
  const [dbGroupItems, setDbGroupItems] = useState([]);

  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const [patRes, dilRes, tinctRes, bioRes, partyRes, mrRes, groupItemRes, transRes, terrRes] = await Promise.all([
          fetch(`${API_BASE_URL}/api/patents`),
          fetch(`${API_BASE_URL}/api/dilutions`),
          fetch(`${API_BASE_URL}/api/tinctures`),
          fetch(`${API_BASE_URL}/api/bios`),
          fetch(`${API_BASE_URL}/api/parties`),
          fetch(`${API_BASE_URL}/api/mrs`),
          fetch(`${API_BASE_URL}/api/group-items`),
          fetch(`${API_BASE_URL}/api/transporters`),
          fetch(`${API_BASE_URL}/api/territories`)
        ]);
        
        let patents = [];
        let list = [];
        if (patRes.ok) {
          const data = await patRes.json();
          patents = data.filter(p => p.status === 'Active' || !p.status);
          list = list.concat(patents.map(p => ({ ...p, type: 'Patent' })));
        }
        setDbPatents(patents);
        list.sort((a, b) => a.name.localeCompare(b.name));
        setAllProducts(list);

        if (partyRes.ok) {
          const data = await partyRes.json();
          setDbParties(data);
        }
        if (mrRes.ok) {
          const data = await mrRes.json();
          setDbMrs(data);
        }
        if (groupItemRes.ok) {
          const data = await groupItemRes.json();
          setDbGroupItems(data.filter(g => g.status === 'Active' || !g.status));
        }
        if (transRes.ok) {
          const data = await transRes.json();
          setDbTransporters(data);
        }
        if (terrRes.ok) {
          const data = await terrRes.json();
          setDbTerritories(data);
        }
      } catch (err) {
        console.error('Error fetching products/parties/MRs/GroupItems in ChallanEntry:', err);
      }
    };
    fetchAllProducts();
  }, []);

  // Patent input rows state
  const [patentRows, setPatentRows] = useState([
    { selected: false, itemName: '', packingSize: '', qty: 0, unit: 'Pcs', batchNo: '', mfgDate: '', rate: 0, remarks: '' }
  ]);

  const handleAddPatentRow = () => {
    setPatentRows([...patentRows, { selected: false, itemName: '', packingSize: '', qty: 0, unit: 'Pcs', batchNo: '', mfgDate: '', rate: 0, remarks: '' }]);
  };

  const handleDeletePatentRow = (idx) => {
    setPatentRows(patentRows.filter((_, i) => i !== idx));
  };

  const handleUpdatePatentRowValue = (idx, fieldOrUpdates, value) => {
    setPatentRows(prevRows =>
      prevRows.map((row, i) => {
        if (i === idx) {
          if (typeof fieldOrUpdates === 'object' && fieldOrUpdates !== null) {
            return { ...row, ...fieldOrUpdates };
          }
          return { ...row, [fieldOrUpdates]: value };
        }
        return row;
      })
    );
  };

  const getItemOptionsForSelect = (currentRow) => {
    const names = allProducts.map(p => p.name);
    if (currentRow.itemName && !names.includes(currentRow.itemName)) {
      return [currentRow.itemName, ...names];
    }
    return names;
  };

  const getPartyOptions = () => {
    const names = dbParties.map(p => p.name);
    if (selectedParty && !names.includes(selectedParty)) {
      return [selectedParty, ...names];
    }
    return names;
  };

  const getMrOptions = () => {
    const mrStrings = dbMrs.map(mr => `${mr.user ? mr.user.name : mr.name} (${mr.code})`);
    if (selectedRep && !mrStrings.includes(selectedRep)) {
      return [selectedRep, ...mrStrings];
    }
    return mrStrings;
  };

  const totalPatentRowsCount = patentRows.filter(row => row.itemName.trim() !== '').length;
  const totalPatentRowsAmount = patentRows.reduce((sum, row) => sum + (parseInt(row.qty) || 0) * (parseFloat(row.rate) || 0), 0);

  const selectedPatentCount = patentRows.filter(row => row.selected).length;
  const allPatentRowsSelected = patentRows.length > 0 && patentRows.every(row => row.selected);

  const handleToggleAllPatentRows = (checked) => {
    setPatentRows(prevRows => prevRows.map(row => ({ ...row, selected: checked })));
  };

  const handleAddToChallanPatent = () => {
    const selectedRows = patentRows.filter(row => row.selected);
    if (selectedRows.length === 0) {
      showNotification('No Rows Selected', 'Please select at least one row to add in challan.', 'info');
      return;
    }
    const validRows = selectedRows.filter(row => row.itemName.trim() !== '');
    if (validRows.length === 0) {
      showNotification('Validation Error', 'Selected rows must have a valid item name.', 'info');
      return;
    }
    
    const startSno = patentAdded.length + 1;
    const newPatentItems = validRows.map((row, idx) => ({
      sno: startSno + idx,
      groupName: 'Patent Medicine',
      itemName: row.itemName,
      packingSize: row.packingSize,
      qty: parseInt(row.qty) || 0,
      unit: row.unit || 'Pcs',
      batchNo: row.batchNo || '--',
      mfgDate: row.mfgDate ? row.mfgDate.split('-').reverse().join('/') : '--',
      rate: parseFloat(row.rate) || 0,
      amount: (parseInt(row.qty) || 0) * (parseFloat(row.rate) || 0),
      remarks: row.remarks || '--'
    }));
    
    setPatentAdded([...patentAdded, ...newPatentItems]);
    const remainingRows = patentRows.filter(row => !row.selected);
    if (remainingRows.length === 0) {
      setPatentRows([{ selected: false, itemName: '', packingSize: '', qty: 0, unit: 'Pcs', batchNo: '', mfgDate: '', rate: 0, remarks: '' }]);
    } else {
      setPatentRows(remainingRows);
    }
  };

  // Handle printing challan in a clean isolated popup window to bypass flexbox/viewports limits
  const handlePrint = () => {
    const printWindow = window.open('', '_blank', 'width=900,height=700');
    if (!printWindow) {
      showNotification('Popup Blocked', 'Please allow popups to print the delivery challan.', 'warning');
      return;
    }
    
    const ordersRows = ordersAdded.map((item, idx) => `
      <tr>
        <td style="text-align: center; border: 1px solid #000000; padding: 6px 4px;">${idx + 1}</td>
        <td style="border: 1px solid #000000; padding: 6px 6px; font-weight: bold; color: #0d47a1;">${item.orderId ? item.orderId.split('/')[0] : ''}</td>
        <td style="border: 1px solid #000000; padding: 6px 6px;">${item.partyName}</td>
        <td style="text-align: center; border: 1px solid #000000; padding: 6px 4px;">${item.mrName || '--'}</td>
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
        <td style="border: 1px solid #000000; padding: 6px 6px;">${item.remarks || '--'}</td>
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
              size: landscape;
              margin: 10mm;
            }
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              font-size: 9px;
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
              font-size: 9px;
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
              font-size: 9px;
            }
            .print-customer {
              display: flex;
              flex-direction: column;
              gap: 4px;
              flex: 1.2;
              border-left: 1px dashed #cbd5e1;
              padding-left: 15px;
              font-size: 9px;
            }
            .print-table {
              width: 100%;
              border-collapse: collapse;
              margin: 10px 0;
              font-size: 9px;
            }
            .print-table th {
              background-color: #f8fafc;
              text-align: left;
              font-weight: bold;
              border: 1px solid #000000;
              padding: 8px 6px;
              font-size: 9px;
            }
            .print-table td {
              border: 1px solid #000000;
              padding: 6px 6px;
              font-size: 9px;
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
                  <th style="width: 15%;">Group Name</th>
                  <th style="width: 15%;">Item Name</th>
                  <th style="width: 10%;">Packing Size</th>
                  <th style="width: 5%; text-align: right;">Qty</th>
                  <th style="width: 6%; text-align: center;">Unit</th>
                  <th style="width: 9%;">Batch No.</th>
                  <th style="width: 9%; text-align: center;">Mfg Date</th>
                  <th style="width: 8%; text-align: right;">Rate(₹)</th>
                  <th style="width: 8%;">Remarks</th>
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
    const query = searchOrderId.trim().toUpperCase();
    if (!query) {
      showNotification('Order ID Required', 'Please enter an Order ID to search.', 'info');
      return;
    }
    
    const matched = orders.find(o => {
      if (o.id && o.id.toUpperCase() === query) return true;
      if (o.orderNo && o.orderNo.toUpperCase().includes(query)) return true;
      if (o.dbId && o.dbId.toString() === query) return true;
      return false;
    });
    
    if (matched) {
      let totalAmount = 0;
      if (Array.isArray(matched.items)) {
        totalAmount = matched.items.reduce((sum, item) => {
          return sum + (parseInt(item.qty) || 0) * (parseFloat(item.rate) || parseFloat(item.mrp) || 10.0);
        }, 0);
      }

      const matchedParty = matched.partyName ? dbParties.find(p => p.name.toUpperCase() === matched.partyName.toUpperCase()) : null;
      let asmName = matched.mrName || '';
      if (matched.mrName) {
        const matchedMr = dbMrs.find(mr => {
          const name = mr.user ? mr.user.name : mr.name;
          return name && name.toUpperCase() === matched.mrName.toUpperCase();
        });
        if (matchedMr) {
          asmName = `${matchedMr.user ? matchedMr.user.name : matchedMr.name} (${matchedMr.code})`;
        }
      }

      setSearchedOrder({
        found: true,
        id: matched.orderNo || matched.id,
        date: matched.date,
        amount: `₹ ${totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        status: matched.status,
        originalOrder: matched,
        partyName: matched.partyName || '',
        partyCode: matched.partyCode || (matchedParty ? matchedParty.code : '') || '',
        partyAddress: (matchedParty && matchedParty.address) || matched.partyAddress || '',
        asmName
      });

      // NOTE: Party Name / ASM Name are intentionally NOT autofilled into Challan Details.

      // Populate entry rows from order groups
      const orderGroups = Array.isArray(matched.groups) ? matched.groups : [];
      if (orderGroups.length > 0) {
        const rows = orderGroups.map(g => {
          // Map group code to a matching group item name from dbGroupItems
          // g.name is like "D" (Dilution), "M" (Mother Tincture), "B" (Bio), "DD" etc.
          const code = (g.name || '').toUpperCase().trim();
          const packSize = g.size || '';

          // Try to find a matching dbGroupItem by packing size and category prefix
          let matchedItem = null;
          if (packSize) {
            matchedItem = dbGroupItems.find(gi => {
              const gn = gi.name.toUpperCase();
              const ps = (gi.packSize || '').toUpperCase();
              const sizeMatch = ps === packSize.toUpperCase() || gn.includes(packSize.toUpperCase());
              if (code === 'DD' || code === 'D') return sizeMatch && gn.includes('DILUTION');
              if (code === 'M') return sizeMatch && (gn.includes('MOTHER TINCTURE') || gn.includes('TINCTURE'));
              if (code === 'B') return sizeMatch && (gn.includes('BIO') || gn.includes('BIOCHEMIC'));
              return false;
            });
          }
          // Fallback: match by category code only (first matching item)
          if (!matchedItem) {
            matchedItem = dbGroupItems.find(gi => {
              const gn = gi.name.toUpperCase();
              if (code === 'DD' || code === 'D') return gn.includes('DILUTION');
              if (code === 'M') return gn.includes('MOTHER TINCTURE') || gn.includes('TINCTURE');
              if (code === 'B') return gn.includes('BIO') || gn.includes('BIOCHEMIC');
              return false;
            });
          }

          const groupName = matchedItem ? matchedItem.name : g.name;
          const packingSize = packSize || (matchedItem ? matchedItem.packSize : '');

          return {
            selected: false,
            groupName,
            packingSize,
            qty: parseInt(g.count) || 0,
            unit: 'Box',
            remarks: g.remarks || ''
          };
        });
        setEntryRows(rows);
      } else {
        setEntryRows([{ selected: false, groupName: '', packingSize: '', qty: 0, unit: 'Box', remarks: '' }]);
      }
      
    } else {
      showNotification('Order Not Found', `Order "${query}" was not found in the database.`, 'info');
      setSearchedOrder({
        found: false,
        id: '',
        date: '--',
        amount: '₹ 0.00',
        status: 'Not Found'
      });
    }
  };

  // Add more item rows
  const handleAddEntryRow = () => {
    setEntryRows([...entryRows, { selected: false, groupName: '', groupNameInput: '', packingSize: '', packingSizeInput: '', qty: 0, unit: 'Box', remarks: '' }]);
  };

  // Delete item row
  const handleDeleteEntryRow = (idx) => {
    setEntryRows(entryRows.filter((_, i) => i !== idx));
  };

  // Update item row values
  const handleUpdateRowValue = (idx, fieldOrUpdates, value) => {
    setEntryRows(prevRows =>
      prevRows.map((row, i) => {
        if (i === idx) {
          if (typeof fieldOrUpdates === 'object' && fieldOrUpdates !== null) {
            return { ...row, ...fieldOrUpdates };
          }
          return { ...row, [fieldOrUpdates]: value };
        }
        return row;
      })
    );
  };

  const selectedEntryCount = entryRows.filter(row => row.selected).length;
  const allEntryRowsSelected = entryRows.length > 0 && entryRows.every(row => row.selected);

  const handleToggleAllEntryRows = (checked) => {
    setEntryRows(prevRows => prevRows.map(row => ({ ...row, selected: checked })));
  };

  // Add single item row from form to challan table
  const handlePutRowInChallan = (idx) => {
    const row = entryRows[idx];
    const startSno = ordersAdded.length + 1;
    const newItem = {
      sno: startSno,
      orderId: searchedOrder.id || '',
      partyName: selectedParty,
      mrName: selectedRep,
      groupName: row.groupName,
      packingSize: row.packingSize,
      qty: parseInt(row.qty) || 0,
      unit: row.unit,
      remarks: row.remarks || '--'
    };
    
    setOrdersAdded([...ordersAdded, newItem]);
    setEntryRows(entryRows.filter((_, i) => i !== idx));
  };

  // Add selected item rows from form to challan table
  const handlePutSelectedRowsInChallan = () => {
    if (!searchedOrder.found) return;

    const rowsToAdd = entryRows.filter(row => row.selected);
    if (rowsToAdd.length === 0) {
      showNotification('No Rows Selected', 'Please select at least one group row to add in challan.', 'info');
      return;
    }

    const startSno = ordersAdded.length + 1;
    const newItems = rowsToAdd.map((row, idx) => ({
      sno: startSno + idx,
      orderId: searchedOrder.id || '',
      partyName: selectedParty,
      mrName: selectedRep,
      groupName: row.groupName,
      packingSize: row.packingSize,
      qty: parseInt(row.qty) || 0,
      unit: row.unit,
      remarks: row.remarks || '--'
    }));

    setOrdersAdded([...ordersAdded, ...newItems]);
    setEntryRows(entryRows.filter(row => !row.selected));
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
  // Map any group item name to its summary category column
  const resolveCategory = (groupName) => {
    if (!groupName) return null;
    const n = groupName.toUpperCase();
    if (n.includes('DILUTION')) return 'Dilution';
    if (n.includes('MOTHER TINCTURE') || n.includes('TINCTURE') || n.startsWith('M-')) return 'Mother Tincture';
    if (n.includes('BIO') || n.includes('BIOCHEMIC')) return 'Biochemic';
    if (n.includes('PATENT') || n.includes('MEDICINE')) return 'Patent Medicine';
    if (n.includes('PERSONAL CARE') || n.includes('COSMETIC')) return 'Personal Care';
    if (n.includes('COMBINATION') || n.includes('COMBO')) return 'Combination Medicine';
    if (n.includes('VETERINARY') || n.includes('VET')) return 'Veterinary';
    if (n.includes('DROP')) return 'Drops';
    if (n.includes('OINTMENT') || n.includes('CREAM') || n.includes('GEL')) return 'Ointment';
    return null;
  };

  const getGroupTotalQty = (categoryLabel) => {
    if (categoryLabel === 'Patent Medicine' || categoryLabel === 'Personal Care') {
      return patentAdded
        .filter(item => item.groupName === categoryLabel)
        .reduce((sum, item) => sum + item.qty, 0);
    }
    return ordersAdded
      .filter(item => resolveCategory(item.groupName) === categoryLabel)
      .reduce((sum, item) => sum + item.qty, 0);
  };


  // Total Summary values
  const totalOrders = new Set(ordersAdded.map(item => item.orderId)).size;
  const totalLines = ordersAdded.length;
  const totalPatentItems = patentAdded.length;
  const totalQty = ordersAdded.reduce((sum, item) => sum + item.qty, 0) + patentAdded.reduce((sum, item) => sum + item.qty, 0);

  const groupsList = [
    'Mother Tincture', 'Dilution', 'Biochemic', 'Patent Medicine', 'Personal Care', 
    'Combination Medicine', 'Veterinary', 'Drops', 'Ointment'
  ];

  const getEffectiveEditingChallan = () => {
    if (editingChallan) return editingChallan;
    try {
      const saved = sessionStorage.getItem('editingChallan');
      if (saved) return JSON.parse(saved);
    } catch (e) { /* ignore */ }
    return null;
  };

  const handleSaveDraft = async () => {
    if (!challanNo) {
      showNotification('Validation Error', 'Challan number is required.', 'info');
      return;
    }
    if (!selectedParty) {
      showNotification('Validation Error', 'Please select a Party / Customer.', 'info');
      return;
    }
    if (driverMobile.trim()) {
      const cleanMobile = driverMobile.replace(/\D/g, '');
      if (cleanMobile.length !== 10) {
        showNotification('Validation Error', 'Driver Mobile Number must be exactly 10 digits.', 'info');
        return;
      }
    }
    const payload = {
      challanNo,
      date: challanDate,
      partyName: selectedParty,
      partyAddress,
      territory: selectedTerritory,
      mrName: selectedRep,
      transporter,
      vehicleNo,
      driverName,
      driverMobile,
      remarks,
      ordersAdded,
      patentAdded,
      totalItems: ordersAdded.length + patentAdded.length,
      totalQty: ordersAdded.reduce((sum, item) => sum + (parseInt(item.qty) || 0), 0) + patentAdded.reduce((sum, item) => sum + (parseInt(item.qty) || 0), 0),
      amount: patentAdded.reduce((sum, item) => sum + (item.amount || 0), 0),
      status: 'Draft'
    };

    try {
      const effectiveEditing = getEffectiveEditingChallan();
      let response;
      if (effectiveEditing) {
        const id = effectiveEditing.id || effectiveEditing.dbId;
        response = await fetch(`${API_BASE_URL}/api/challans/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        response = await fetch(`${API_BASE_URL}/api/challans`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      if (response.ok) {
        showNotification('Draft Saved!', 'Challan has been saved as Draft successfully.', 'success');
        if (fetchChallans) await fetchChallans();
        if (setEditingChallan) setEditingChallan(null);
        sessionStorage.removeItem('editingChallan');
        sessionStorage.removeItem('editingChallanId');
      } else {
        const err = await response.json();
        showNotification('Save Failed', err.message || 'Failed to save Challan draft.', 'info');
      }
    } catch (error) {
      console.error('Error saving challan draft:', error);
      showNotification('Connection Error', 'Error connecting to backend. Please try again.', 'info');
    }
  };

  const handleGenerateChallan = async () => {
    if (!challanNo) {
      showNotification('Validation Error', 'Challan number is required.', 'info');
      return;
    }
    if (!selectedParty) {
      showNotification('Validation Error', 'Please select a Party / Customer.', 'info');
      return;
    }
    if (driverMobile.trim()) {
      const cleanMobile = driverMobile.replace(/\D/g, '');
      if (cleanMobile.length !== 10) {
        showNotification('Validation Error', 'Driver Mobile Number must be exactly 10 digits.', 'info');
        return;
      }
    }
    const payload = {
      challanNo,
      date: challanDate,
      partyName: selectedParty,
      partyAddress,
      territory: selectedTerritory,
      mrName: selectedRep,
      transporter,
      vehicleNo,
      driverName,
      driverMobile,
      remarks,
      ordersAdded,
      patentAdded,
      totalItems: ordersAdded.length + patentAdded.length,
      totalQty: ordersAdded.reduce((sum, item) => sum + (parseInt(item.qty) || 0), 0) + patentAdded.reduce((sum, item) => sum + (parseInt(item.qty) || 0), 0),
      amount: patentAdded.reduce((sum, item) => sum + (item.amount || 0), 0),
      status: 'Generated'
    };

    try {
      const effectiveEditing = getEffectiveEditingChallan();
      let response;
      if (effectiveEditing) {
        const id = effectiveEditing.id || effectiveEditing.dbId;
        response = await fetch(`${API_BASE_URL}/api/challans/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        response = await fetch(`${API_BASE_URL}/api/challans`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      if (response.ok) {
        showNotification('Challan Generated!', 'Challan has been generated successfully.', 'success');
        if (fetchChallans) await fetchChallans();
        if (setEditingChallan) setEditingChallan(null);
        sessionStorage.removeItem('editingChallan');
        sessionStorage.removeItem('editingChallanId');
      } else {
        const err = await response.json();
        showNotification('Generate Failed', err.message || 'Failed to generate Challan.', 'info');
      }
    } catch (error) {
      console.error('Error generating challan:', error);
      showNotification('Connection Error', 'Error connecting to backend. Please try again.', 'info');
    }
  };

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
          grid-template-columns: 0.7fr 3.5fr 2fr 1fr 1.5fr 2.5fr 1.2fr;
          gap: 10px;
          font-size: 0.62rem;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          align-items: center;
        }
        .entry-row-item {
          display: grid;
          grid-template-columns: 0.7fr 3.5fr 2fr 1fr 1.5fr 2.5fr 1.2fr;
          gap: 10px;
          align-items: center;
        }
        .checkbox-select-all {
          display: flex;
          align-items: center;
          gap: 5px;
          cursor: pointer;
          font-size: 0.62rem;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          white-space: nowrap;
        }
        .checkbox-cell {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .checkbox-input {
          cursor: pointer;
          accent-color: #0d47a1;
          transform: scale(1.1);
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
          <button className="btn-outline-action" onClick={handleSaveDraft}><SaveIcon /> Save Draft</button>
          <button className="btn-solid-action" onClick={handleGenerateChallan}><GenerateIcon /> Generate Challan</button>
          <button className="btn-outline-action" onClick={onBack} style={{ borderColor: '#cbd5e1', color: '#64748b' }}>Cancel</button>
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
              <select 
                className="form-control" 
                value={selectedParty} 
                onChange={e => {
                  const val = e.target.value;
                  setSelectedParty(val);
                  const matchedParty = dbParties.find(p => p.name === val);
                  if (matchedParty) {
                    setPartyAddress(matchedParty.address || '');
                    setSelectedTerritory(matchedParty.district || matchedParty.area || 'PATNA');
                    if (matchedParty.mrName) {
                      const matchedMr = dbMrs.find(mr => (mr.user ? mr.user.name : mr.name).toUpperCase() === matchedParty.mrName.toUpperCase());
                      if (matchedMr) {
                        setSelectedRep(`${matchedMr.user ? matchedMr.user.name : matchedMr.name} (${matchedMr.code})`);
                      } else {
                        setSelectedRep(matchedParty.mrName);
                      }
                    }
                  }
                }}
              >
                <option value="">-- Select Party --</option>
                {getPartyOptions().map((name, idx) => (
                  <option key={idx} value={name}>{name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Party Address</label>
              <input type="text" className="form-control" placeholder="Enter party address" value={partyAddress} onChange={e => setPartyAddress(e.target.value)} />
            </div>
          </div>

          <div className="form-grid-2-fields">
            <div className="form-group">
              <label className="form-label">Territory</label>
              <select className="form-control" value={selectedTerritory} onChange={e => setSelectedTerritory(e.target.value)}>
                <option value="">-- Select Territory --</option>
                {dbTerritories.filter(t => t.status === 'Active' || !t.status).map((t, idx) => (
                  <option key={idx} value={t.name}>{t.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-grid-2-fields">
            <div className="form-group">
              <label className="form-label">Sales Representative (MR)</label>
              <select className="form-control" value={selectedRep} onChange={e => setSelectedRep(e.target.value)}>
                <option value="">-- Select MR --</option>
                {getMrOptions().map((mrStr, idx) => (
                  <option key={idx} value={mrStr}>{mrStr}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Transporter</label>
              <select className="form-control" value={transporter} onChange={e => setTransporter(e.target.value)}>
                <option value="">-- Select Transporter --</option>
                {dbTransporters.filter(t => t.status === 'Active' || !t.status).map((t, idx) => (
                  <option key={idx} value={t.name}>{t.name}</option>
                ))}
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
              <input 
                type="text" 
                className="form-control" 
                value={driverMobile} 
                onChange={e => {
                  const val = e.target.value.replace(/\D/g, '');
                  if (val.length <= 10) setDriverMobile(val);
                }} 
              />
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
            <div 
              className={`card-tab-item ${activeChallanTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveChallanTab('orders')}
            >
              Orders (By Order ID)
            </div>
            <div 
              className={`card-tab-item ${activeChallanTab === 'patent' ? 'active' : ''}`}
              onClick={() => setActiveChallanTab('patent')}
            >
              Patent / Non Orders (Manual Entry)
            </div>
          </div>

          {activeChallanTab === 'orders' ? (
            <>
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

              {searchedOrder.found && (
                <div className="search-info-pill" style={{ marginTop: '10px' }}>
                  <span>Party Name: <b>{searchedOrder.partyCode ? `${searchedOrder.partyName} (${searchedOrder.partyCode})` : searchedOrder.partyName}</b></span>
                  <span>ASM Name: <b>{searchedOrder.asmName || '--'}</b></span>
                  <span>Party Address: <b>{searchedOrder.partyAddress || '--'}</b></span>
                </div>
              )}

              {/* Order Entry table list */}
              <div className="form-group" style={{ gap: '12px', marginTop: '12px' }}>
                <label className="form-label">Order Entry (Multiple Group & Packing Size)</label>
                <div className="entry-rows-container">
                  <div className="entry-row-header">
                    <label className="checkbox-select-all">
                      <input
                        type="checkbox"
                        className="checkbox-input"
                        checked={allEntryRowsSelected}
                        onChange={(e) => handleToggleAllEntryRows(e.target.checked)}
                      />
                      Select All
                    </label>
                    <div>Group Name<span className="required-star">*</span></div>
                    <div>Packing Size<span className="required-star">*</span></div>
                    <div>Quantity<span className="required-star">*</span></div>
                    <div>Unit<span className="required-star">*</span></div>
                    <div>Remarks</div>
                    <div style={{ textAlign: 'center' }}>Action</div>
                  </div>

                  {entryRows.map((row, idx) => (
                    <div className="entry-row-item" key={idx}>
                      <div className="checkbox-cell">
                        <input
                          type="checkbox"
                          className="checkbox-input"
                          checked={!!row.selected}
                          onChange={(e) => handleUpdateRowValue(idx, 'selected', e.target.checked)}
                        />
                      </div>
                      <Autocomplete
                        size="small"
                        options={dbGroupItems.map(g => g.name)}
                        selectOnFocus
                        clearOnEscape
                        slotProps={{
                          paper: {
                            sx: {
                              width: 'max-content',
                              minWidth: 350
                            }
                          }
                        }}
                        filterOptions={(options, state) => {
                          if (state.inputValue === row.groupName) {
                            return options;
                          }
                          return options.filter(opt => 
                            opt.toLowerCase().includes(state.inputValue.toLowerCase())
                          );
                        }}
                        value={row.groupName || null}
                        onChange={(event, newValue) => {
                          const val = newValue || '';
                          const matchedItem = dbGroupItems.find(g => g.name.toUpperCase() === val.toUpperCase());
                          const updates = { groupName: val };
                          if (matchedItem && matchedItem.packSize) {
                            updates.packingSize = matchedItem.packSize;
                          }
                          handleUpdateRowValue(idx, updates);
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            placeholder="Select Group Item"
                            size="small"
                            inputProps={{
                              ...params.inputProps,
                              onClick: (e) => {
                                e.target.select();
                              }
                            }}
                            sx={{
                              bgcolor: 'white',
                              '& .MuiOutlinedInput-root': {
                                borderRadius: '6px',
                                fontSize: '0.78rem',
                                '& fieldset': { borderColor: '#cbd5e1' }
                              }
                            }}
                          />
                        )}
                        fullWidth
                      />

                      <Autocomplete
                        size="small"
                        options={['10 ml', '15 ml', '30 ml', '100 ml', '450 ml', '200 CH', '30 CH', '1M', 'Q', '6X', '12X', '25 gm', '100 gm', '450 gm', '500 gm']}
                        freeSolo
                        selectOnFocus
                        clearOnEscape
                        slotProps={{
                          paper: {
                            sx: {
                              width: 'max-content',
                              minWidth: 200
                            }
                          }
                        }}
                        filterOptions={(options, state) => {
                          if (state.inputValue === row.packingSize) {
                            return options;
                          }
                          return options.filter(opt => 
                            opt.toLowerCase().includes(state.inputValue.toLowerCase())
                          );
                        }}
                        value={row.packingSize || null}
                        onChange={(event, newValue) => {
                          handleUpdateRowValue(idx, 'packingSize', newValue || '');
                        }}
                        onInputChange={(event, newInputValue) => {
                          handleUpdateRowValue(idx, 'packingSize', newInputValue || '');
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            placeholder="Size"
                            size="small"
                            inputProps={{
                              ...params.inputProps,
                              onClick: (e) => {
                                e.target.select();
                              }
                            }}
                            sx={{
                              bgcolor: 'white',
                              '& .MuiOutlinedInput-root': {
                                borderRadius: '6px',
                                fontSize: '0.78rem',
                                '& fieldset': { borderColor: '#cbd5e1' }
                              }
                            }}
                          />
                        )}
                        fullWidth
                      />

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

                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center' }}>
                        <button 
                          className="btn-solid-action" 
                          style={{ 
                            height: '24px', 
                            padding: '0 8px', 
                            fontSize: '0.65rem', 
                            borderRadius: '4px', 
                            whiteSpace: 'nowrap',
                            opacity: !searchedOrder.found ? 0.55 : 1,
                            cursor: !searchedOrder.found ? 'not-allowed' : 'pointer'
                          }}
                          disabled={!searchedOrder.found}
                          onClick={() => handlePutRowInChallan(idx)}
                        >
                          Put in Challan
                        </button>
                        <button className="btn-icon-delete" onClick={() => handleDeleteEntryRow(idx)}><TrashIcon /></button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="add-more-link" onClick={handleAddEntryRow}><PlusIcon /> Add More Group</div>
              </div>
            </>
          ) : (
            <>
              {/* Patent / Non Orders Manual Entry Table */}
              <div className="form-group" style={{ gap: '12px', marginTop: '12px' }}>
                <label className="form-label">Patent / Non Orders (Manual Entry)</label>
                <div className="table-card-container" style={{ margin: 0 }}>
                  <table className="challan-table" style={{ width: '100%' }}>
                    <thead>
                      <tr>
                        <th style={{ width: '4%', textAlign: 'center' }}>
                          <input
                            type="checkbox"
                            className="checkbox-input"
                            title="Select All"
                            checked={allPatentRowsSelected}
                            onChange={(e) => handleToggleAllPatentRows(e.target.checked)}
                          />
                        </th>
                        <th style={{ width: '4%' }}>S.No.</th>
                        <th style={{ width: '20%' }}>Item Name<span className="required-star">*</span></th>
                        <th style={{ width: '12%' }}>Packing Size<span className="required-star">*</span></th>
                        <th style={{ width: '8%' }}>Quantity<span className="required-star">*</span></th>
                        <th style={{ width: '10%' }}>(Pcs/Box)<span className="required-star">*</span></th>
                        <th style={{ width: '10%' }}>Batch No.</th>
                        <th style={{ width: '10%' }}>Mfg Date<span className="required-star">*</span></th>
                        <th style={{ width: '10%' }}>Rate (₹)<span className="required-star">*</span></th>
                        <th style={{ width: '12%' }}>Remarks</th>
                        <th style={{ width: '4%', textAlign: 'center' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {patentRows.map((row, idx) => {
                        return (
                          <tr key={idx}>
                            <td style={{ textAlign: 'center', verticalAlign: 'middle' }}>
                              <input
                                type="checkbox"
                                className="checkbox-input"
                                checked={!!row.selected}
                                onChange={(e) => handleUpdatePatentRowValue(idx, 'selected', e.target.checked)}
                              />
                            </td>
                            <td>{idx + 1}</td>
                            <td style={{ minWidth: '220px' }}>
                              <Autocomplete
                                size="small"
                                options={dbPatents.map(p => p.name)}
                                value={row.itemName || null}
                                filterOptions={(options, state) => {
                                  if (state.inputValue === row.itemName) return options;
                                  return options.filter(opt =>
                                    opt.toLowerCase().includes(state.inputValue.toLowerCase())
                                  );
                                }}
                                onChange={(event, newValue) => {
                                  const val = newValue || '';
                                  const selectedProd = dbPatents.find(p => p.name === val);
                                  const updates = { itemName: val };
                                  if (selectedProd) {
                                    if (selectedProd.packSize) updates.packingSize = selectedProd.packSize;
                                    const rate = parseFloat(selectedProd.mrp) || parseFloat(selectedProd.rate) || 0;
                                    if (rate) updates.rate = rate;
                                  }
                                  handleUpdatePatentRowValue(idx, updates);
                                }}
                                slotProps={{
                                  paper: {
                                    sx: { width: 'max-content', minWidth: 320 }
                                  }
                                }}
                                renderInput={(params) => (
                                  <TextField
                                    {...params}
                                    placeholder="Search Item..."
                                    size="small"
                                    inputProps={{
                                      ...params.inputProps,
                                      onClick: (e) => e.target.select()
                                    }}
                                    sx={{
                                      bgcolor: 'white',
                                      '& .MuiOutlinedInput-root': {
                                        borderRadius: '4px',
                                        fontSize: '0.78rem',
                                        '& fieldset': { borderColor: '#cbd5e1' }
                                      }
                                    }}
                                  />
                                )}
                                fullWidth
                              />
                            </td>
                            <td style={{ minWidth: '150px' }}>
                              <Autocomplete
                                size="small"
                                freeSolo
                                options={['10 ml', '30 ml', '100 ml', '450 ml', '25 gm', '100 gm', '450 gm', '500 gm', '10 cm x 3 m']}
                                value={row.packingSize || null}
                                filterOptions={(options, state) => {
                                  if (state.inputValue === row.packingSize) return options;
                                  return options.filter(opt =>
                                    opt.toLowerCase().includes(state.inputValue.toLowerCase())
                                  );
                                }}
                                onChange={(event, newValue) => {
                                  handleUpdatePatentRowValue(idx, 'packingSize', newValue || '');
                                }}
                                onInputChange={(event, newInputValue) => {
                                  handleUpdatePatentRowValue(idx, 'packingSize', newInputValue || '');
                                }}
                                slotProps={{
                                  paper: { sx: { width: 'max-content', minWidth: 150 } }
                                }}
                                renderInput={(params) => (
                                  <TextField
                                    {...params}
                                    placeholder="Size"
                                    size="small"
                                    inputProps={{
                                      ...params.inputProps,
                                      onClick: (e) => e.target.select()
                                    }}
                                    sx={{
                                      bgcolor: 'white',
                                      '& .MuiOutlinedInput-root': {
                                        borderRadius: '4px',
                                        fontSize: '0.78rem',
                                        '& fieldset': { borderColor: '#cbd5e1' }
                                      }
                                    }}
                                  />
                                )}
                                fullWidth
                              />
                            </td>
                            <td>
                              <input 
                                type="number" 
                                className="form-control" 
                                placeholder="Qty"
                                value={row.qty || ''}
                                onChange={e => handleUpdatePatentRowValue(idx, 'qty', parseInt(e.target.value) || 0)}
                                style={{ height: '28px', padding: '2px 6px' }}
                              />
                            </td>
                            <td>
                              <select 
                                className="form-control" 
                                value={row.unit}
                                onChange={e => handleUpdatePatentRowValue(idx, 'unit', e.target.value)}
                                style={{ height: '28px', padding: '2px 6px' }}
                              >
                                <option value="Pcs">Pcs</option>
                                <option value="Box">Box</option>
                              </select>
                            </td>
                            <td>
                              <input 
                                type="text" 
                                className="form-control" 
                                placeholder="Batch No."
                                value={row.batchNo}
                                onChange={e => handleUpdatePatentRowValue(idx, 'batchNo', e.target.value)}
                                style={{ height: '28px', padding: '2px 6px' }}
                              />
                            </td>
                            <td>
                              <input 
                                type="month" 
                                className="form-control" 
                                value={row.mfgDate}
                                onChange={e => handleUpdatePatentRowValue(idx, 'mfgDate', e.target.value)}
                                style={{ height: '28px', padding: '2px 6px' }}
                              />
                            </td>
                            <td>
                              <input 
                                type="number" 
                                step="0.01"
                                className="form-control" 
                                placeholder="Rate"
                                value={row.rate || ''}
                                onChange={e => handleUpdatePatentRowValue(idx, 'rate', parseFloat(e.target.value) || 0)}
                                style={{ height: '28px', padding: '2px 6px' }}
                              />
                            </td>
                            <td>
                              <input 
                                type="text" 
                                className="form-control" 
                                placeholder="Remarks"
                                value={row.remarks || ''}
                                onChange={e => handleUpdatePatentRowValue(idx, 'remarks', e.target.value)}
                                style={{ height: '28px', padding: '2px 6px' }}
                              />
                            </td>
                            <td style={{ textAlign: 'center', verticalAlign: 'middle' }}>
                              <button className="btn-icon-delete" onClick={() => handleDeletePatentRow(idx)}><TrashIcon /></button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                  <div>
                    <div className="add-more-link" onClick={handleAddPatentRow}><PlusIcon /> Add Row</div>
                  </div>
                  <div style={{ display: 'flex', gap: '24px', fontSize: '0.74rem', fontWeight: 700, color: '#475569' }}>
                    <span>Total Patent Items: <b>{totalPatentRowsCount}</b></span>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeChallanTab === 'orders' && (
            <button 
              className="btn-solid-action btn-card-action" 
              onClick={handlePutSelectedRowsInChallan}
            >
              Add To Challan{selectedEntryCount > 0 ? ` (${selectedEntryCount} Selected)` : ''}
            </button>
          )}

          {activeChallanTab === 'patent' && (
            <button 
              className="btn-solid-action btn-card-action" 
              onClick={handleAddToChallanPatent}
            >
              Add To Challan{selectedPatentCount > 0 ? ` (${selectedPatentCount} Selected)` : ''}
            </button>
          )}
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
                    <td style={{ color: '#0d47a1' }}>{item.orderId ? item.orderId.split('/')[0] : ''}</td>
                    <td>{item.partyName ? item.partyName.split(' ')[0] : '--'}</td>
                    <td>{item.mrName || '--'}</td>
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
                  <th>Remarks</th>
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
                    <td>{item.remarks || '--'}</td>
                    <td style={{ textAlign: 'center' }}>
                      <button className="btn-icon-delete" onClick={() => handleDeletePatentItem(item.sno)}><TrashIcon /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="table-totals-footer">
              <span>Total Patent Items: <b>{totalPatentItems}</b></span>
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
                {groupsList.map(g => {
                  let amt = 0;
                  if (g === 'Patent Medicine' || g === 'Personal Care') {
                    amt = patentAdded
                      .filter(item => item.groupName === g)
                      .reduce((sum, item) => sum + (item.amount || 0), 0);
                  }
                  return (
                    <td key={g} style={{ textAlign: 'right', color: amt > 0 ? '#16a34a' : '#94a3b8' }}>
                      {amt > 0 ? amt.toFixed(2) : '—'}
                    </td>
                  );
                })}
                <td style={{ textAlign: 'right', color: '#16a34a', fontWeight: 700 }}>
                  ₹ {patentAdded.reduce((sum, item) => sum + (item.amount || 0), 0).toFixed(2)}
                </td>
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
            <span className="summary-info-value grand-amount-highlight">₹ {patentAdded.reduce((sum, item) => sum + (item.amount || 0), 0).toFixed(2)}</span>
          </div>
        </div>

        <div className="actions-right-buttons">
          <button className="btn-summary-clear" onClick={resetToNew}>Clear All</button>
          <button className="btn-summary-cancel" onClick={onBack}>Cancel</button>
          <button className="btn-summary-generate" onClick={handleGenerateChallan}><GenerateIcon /> Generate Challan</button>
        </div>
      </div>

      <CustomNotification
        open={notification.open}
        onClose={closeNotification}
        title={notification.title}
        message={notification.message}
        type={notification.type}
      />
    </div>
  );
};

export default ChallanEntry;

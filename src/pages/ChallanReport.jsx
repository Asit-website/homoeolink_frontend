import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config';
import * as XLSX from 'xlsx';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { IconButton } from '@mui/material';
import CustomNotification from '../components/CustomNotification';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';

const INDIA_STATES = {
  'West Bengal': { slug: 'west-bengal', center: [87.5, 23.0], scale: 3000 },
  'Bihar': { slug: 'bihar', center: [85.5, 25.85], scale: 4200 },
  'Jharkhand': { slug: 'jharkhand', center: [85.3, 23.5], scale: 3400 },
  'Uttar Pradesh': { slug: 'uttar-pradesh', center: [80.5, 27.0], scale: 2000 },
  'Odisha': { slug: 'odisha', center: [84.5, 20.5], scale: 3000 },
  'Delhi': { slug: 'delhi', center: [77.1, 28.6], scale: 8000 },
  'Madhya Pradesh': { slug: 'madhya-pradesh', center: [78.5, 23.5], scale: 2200 },
  'Maharashtra': { slug: 'maharashtra', center: [76.0, 19.0], scale: 2200 },
  'Rajasthan': { slug: 'rajasthan', center: [74.0, 26.5], scale: 1800 },
  'Gujarat': { slug: 'gujarat', center: [71.0, 22.25], scale: 2200 },
  'Karnataka': { slug: 'karnataka', center: [75.4, 14.6], scale: 2600 },
  'Tamil Nadu': { slug: 'tamil-nadu', center: [78.0, 10.5], scale: 2600 },
  'Andhra Pradesh': { slug: 'andhra-pradesh', center: [79.74, 15.91], scale: 2500 },
  'Telangana': { slug: 'telangana', center: [79.3, 17.6], scale: 3400 },
  'Kerala': { slug: 'kerala', center: [76.0, 10.8], scale: 3800 },
  'Chhattisgarh': { slug: 'chhattisgarh', center: [82.0, 21.27], scale: 3000 },
  'Haryana': { slug: 'haryana', center: [76.0, 29.0], scale: 3400 },
  'Punjab': { slug: 'punjab', center: [75.2, 30.7], scale: 3400 },
  'Uttarakhand': { slug: 'uttarakhand', center: [79.0, 30.0], scale: 3800 },
  'Assam': { slug: 'assam', center: [92.93, 26.20], scale: 2500 }
};

// SVG Icons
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

const ExportIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

const EyeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0d47a1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const normalizeArr = (val) => {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') {
    try {
      const p = JSON.parse(val);
      return Array.isArray(p) ? p : (p ? [p] : []);
    } catch {
      return val ? [val] : [];
    }
  }
  if (val && typeof val === 'object') return [val];
  return [];
};

const ChallanReport = () => {
  const [challans, setChallans] = useState([]);
  const [parties, setParties] = useState([]);
  const [mrs, setMrs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedState, setSelectedState] = useState('Bihar');
  const [hoveredGeo, setHoveredGeo] = useState(null);

  // Custom Notifications
  const [notification, setNotification] = useState({ open: false, title: '', message: '', type: 'success' });
  const showNotification = (title, message, type = 'success') => {
    setNotification({ open: true, title, message, type });
  };
  const closeNotification = () => setNotification(prev => ({ ...prev, open: false }));

  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [selectedParty, setSelectedParty] = useState(null);
  const [selectedMr, setSelectedMr] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');

  // Detailed modal view
  const [selectedViewChallan, setSelectedViewChallan] = useState(null);

  // Fetch initial data
  const fetchData = async () => {
    setLoading(true);
    try {
      const [challanRes, partyRes, mrRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/challans`),
        fetch(`${API_BASE_URL}/api/parties`),
        fetch(`${API_BASE_URL}/api/mrs`)
      ]);

      if (challanRes.ok) {
        const data = await challanRes.json();
        setChallans(data);
      }
      if (partyRes.ok) {
        const data = await partyRes.json();
        setParties(data);
      }
      if (mrRes.ok) {
        const data = await mrRes.json();
        setMrs(data);
      }
    } catch (error) {
      console.error('Error fetching report data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleClearFilters = () => {
    setSearchTerm('');
    setFromDate('');
    setToDate('');
    setSelectedParty(null);
    setSelectedMr(null);
    setStatusFilter('');
  };

  // Filter Logic
  const filteredChallans = challans.filter(c => {
    if (!c) return false;

    // Search Box Match
    const challanNoStr = String(c.challanNo || '').toLowerCase();
    const partyNameStr = String(c.partyName || '').toLowerCase();
    const mrNameStr = String(c.mrName || '').toLowerCase();
    const searchLower = searchTerm.toLowerCase();

    const matchesSearch = !searchTerm || 
      challanNoStr.includes(searchLower) ||
      partyNameStr.includes(searchLower) ||
      mrNameStr.includes(searchLower);

    // Date Range Match
    let matchesDate = true;
    if (c.date) {
      const challanDateObj = new Date(c.date);
      if (fromDate) {
        const fromDateObj = new Date(fromDate);
        fromDateObj.setHours(0, 0, 0, 0);
        if (challanDateObj < fromDateObj) matchesDate = false;
      }
      if (toDate) {
        const toDateObj = new Date(toDate);
        toDateObj.setHours(23, 59, 59, 999);
        if (challanDateObj > toDateObj) matchesDate = false;
      }
    }

    // Party Match
    const matchesParty = !selectedParty || String(c.partyName || '').toLowerCase() === String(selectedParty.name || '').toLowerCase();

    // MR Match
    let matchesMr = true;
    if (selectedMr) {
      const selectedMrName = selectedMr.user?.name || selectedMr.name || '';
      matchesMr = String(c.mrName || '').toLowerCase().includes(selectedMrName.toLowerCase());
    }

    // Status Match
    const matchesStatus = !statusFilter || String(c.status || '').toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesDate && matchesParty && matchesMr && matchesStatus;
  });

  // Calculate Metrics
  const totalChallansCount = filteredChallans.length;
  const generatedChallansCount = filteredChallans.filter(c => c.status === 'Generated').length;
  const draftChallansCount = filteredChallans.filter(c => c.status === 'Draft').length;
  const totalQtyDispatched = filteredChallans.reduce((sum, c) => sum + (c.totalQty || 0), 0);
  const totalAmountValue = filteredChallans.reduce((sum, c) => sum + (c.amount || 0), 0);

  // Chart Data calculations
  const pieData = [
    { name: 'Generated', value: generatedChallansCount },
    { name: 'Draft', value: draftChallansCount }
  ];
  const COLORS = ['#16a34a', '#ea580c'];

  const getTrendData = () => {
    const groups = {};
    filteredChallans.forEach(c => {
      if (!c.date) return;
      groups[c.date] = (groups[c.date] || 0) + (c.totalQty || 0);
    });
    return Object.keys(groups).map(date => ({
      date,
      Quantity: groups[date]
    })).sort((a, b) => new Date(a.date) - new Date(b.date)).slice(-7);
  };
  const trendData = getTrendData();

  const getTopPartiesData = () => {
    const partiesMap = {};
    filteredChallans.forEach(c => {
      const name = c.partyName || 'Unknown';
      partiesMap[name] = (partiesMap[name] || 0) + (c.amount || 0);
    });
    return Object.keys(partiesMap).map(name => ({
      name,
      amount: partiesMap[name]
    })).sort((a, b) => b.amount - a.amount).slice(0, 5);
  };
  const topPartiesData = getTopPartiesData();

  // Export to Excel
  const handleExportExcel = () => {
    if (filteredChallans.length === 0) {
      showNotification('Export Failed', 'There is no data available to export with the current filters.', 'info');
      return;
    }

    let totalAllQty = 0;
    let totalAllAmount = 0;
    let totalAllItems = 0;

    let rowsHtml = '';

    filteredChallans.forEach((c) => {
      const ordersList = normalizeArr(c.ordersAdded);
      const patentList = normalizeArr(c.patentAdded);
      const totalChallanItems = ordersList.length + patentList.length;
      
      totalAllItems += totalChallanItems;
      totalAllQty += (c.totalQty || 0);
      totalAllAmount += (c.amount || 0);

      // Challan Meta Row 1
      rowsHtml += `
        <tr style="height: 28px;">
          <td colspan="2" style="background-color: #e2e8f0; font-weight: bold; border: 1px solid #cbd5e1; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">CHALLAN NO: ${c.challanNo}</td>
          <td colspan="2" style="background-color: #f1f5f9; border: 1px solid #cbd5e1; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Date: ${c.date}</td>
          <td colspan="2" style="background-color: #f1f5f9; border: 1px solid #cbd5e1; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Status: ${c.status}</td>
          <td colspan="2" style="background-color: #f1f5f9; border: 1px solid #cbd5e1; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Party: ${c.partyName}</td>
          <td colspan="2" style="background-color: #f1f5f9; border: 1px solid #cbd5e1; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Territory: ${c.territory || '--'}</td>
        </tr>
      `;

      // Challan Meta Row 2
      rowsHtml += `
        <tr style="height: 28px;">
          <td colspan="2" style="background-color: #f8fafc; border: 1px solid #cbd5e1; color: #475569; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">MR Name: ${c.mrName || '--'}</td>
          <td colspan="2" style="background-color: #f8fafc; border: 1px solid #cbd5e1; color: #475569; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Transporter: ${c.transporter || '--'}</td>
          <td colspan="2" style="background-color: #f8fafc; border: 1px solid #cbd5e1; color: #475569; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Vehicle: ${c.vehicleNo || '--'}</td>
          <td colspan="4" style="background-color: #f8fafc; border: 1px solid #cbd5e1; color: #475569; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Driver: ${c.driverName || '--'} ${c.driverMobile ? `(${c.driverMobile})` : ''}</td>
        </tr>
      `;

      // Add orders section if there are order items
      if (ordersList.length > 0) {
        rowsHtml += `
          <tr style="height: 26px; background-color: #0d47a1; color: #ffffff; font-weight: bold; text-align: left;">
            <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Type</th>
            <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Order ID</th>
            <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Group Name</th>
            <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Packing Size</th>
            <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif; text-align: center;">Qty</th>
            <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Unit</th>
            <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;" colspan="4">Remarks</th>
          </tr>
        `;

        ordersList.forEach((item) => {
          rowsHtml += `
            <tr style="height: 24px; background-color: #ffffff;">
              <td style="border: 1px solid #e2e8f0; padding: 5px; color: #64748b; font-weight: 500; font-family: 'Segoe UI', Arial, sans-serif;">Order Item</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; font-weight: bold; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif;">${item.orderId ? item.orderId.split('/')[0] : "--"}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; font-family: 'Segoe UI', Arial, sans-serif;">${item.groupName || "--"}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; font-family: 'Segoe UI', Arial, sans-serif;">${item.packingSize || "--"}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; text-align: center; font-weight: 700; font-family: 'Segoe UI', Arial, sans-serif;">${item.qty || 0}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; font-family: 'Segoe UI', Arial, sans-serif;">${item.unit || "--"}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; color: #64748b; font-family: 'Segoe UI', Arial, sans-serif;" colspan="4">${item.remarks || "--"}</td>
            </tr>
          `;
        });
      }

      // Add patent section if there are patent items
      if (patentList.length > 0) {
        rowsHtml += `
          <tr style="height: 26px; background-color: #d32f2f; color: #ffffff; font-weight: bold; text-align: left;">
            <th style="border: 1px solid #b71c1c; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Type</th>
            <th style="border: 1px solid #b71c1c; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Group Name</th>
            <th style="border: 1px solid #b71c1c; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Item Name</th>
            <th style="border: 1px solid #b71c1c; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Packing Size</th>
            <th style="border: 1px solid #b71c1c; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif; text-align: center;">Qty</th>
            <th style="border: 1px solid #b71c1c; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Unit</th>
            <th style="border: 1px solid #b71c1c; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Batch No.</th>
            <th style="border: 1px solid #b71c1c; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Mfg Date</th>
            <th style="border: 1px solid #b71c1c; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif; text-align: right;">Rate (₹)</th>
            <th style="border: 1px solid #b71c1c; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif; text-align: right;">Amount (₹)</th>
          </tr>
        `;

        patentList.forEach((item) => {
          rowsHtml += `
            <tr style="height: 24px; background-color: #ffffff;">
              <td style="border: 1px solid #e2e8f0; padding: 5px; color: #b45309; font-weight: 500; font-family: 'Segoe UI', Arial, sans-serif;">Patent Item</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; font-family: 'Segoe UI', Arial, sans-serif;">${item.groupName || "--"}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; font-weight: 600; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif;">${item.itemName || ""}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; font-family: 'Segoe UI', Arial, sans-serif;">${item.packingSize || "--"}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; text-align: center; font-weight: 700; font-family: 'Segoe UI', Arial, sans-serif;">${item.qty || 0}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; font-family: 'Segoe UI', Arial, sans-serif;">${item.unit || "--"}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; text-align: center; font-family: 'Segoe UI', Arial, sans-serif;">${item.batchNo || ""}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; text-align: center; font-family: 'Segoe UI', Arial, sans-serif;">${item.mfgDate || ""}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; text-align: right; font-family: 'Segoe UI', Arial, sans-serif;">${item.rate ? item.rate.toFixed(2) : ""}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; text-align: right; font-weight: bold; color: #16a34a; font-family: 'Segoe UI', Arial, sans-serif;">${item.amount ? item.amount.toFixed(2) : ""}</td>
            </tr>
          `;
        });
      }

      // Challan Summary Row
      rowsHtml += `
        <tr style="height: 26px; background-color: #f8fafc; font-weight: bold;">
          <td style="border: 1px solid #cbd5e1; padding: 5px; color: #0f172a; font-family: 'Segoe UI', Arial, sans-serif;">SUMMARY:</td>
          <td style="border: 1px solid #cbd5e1; padding: 5px; color: #475569; font-family: 'Segoe UI', Arial, sans-serif;" colspan="3">Total Items: ${totalChallanItems}</td>
          <td style="border: 1px solid #cbd5e1; padding: 5px; text-align: center; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif;">Total Qty: ${c.totalQty}</td>
          <td style="border: 1px solid #cbd5e1; padding: 5px; text-align: right; color: #16a34a; font-family: 'Segoe UI', Arial, sans-serif;" colspan="4">${patentList.length > 0 ? `Total Amount: ₹ ${c.amount.toFixed(2)}` : ''}</td>
        </tr>
        <tr style="height: 15px;"><td colspan="10" style="border: none;"></td></tr>
      `;
    });

    // Grand Totals Banner
    const grandTotalsHtml = `
      <tr style="height: 28px; background-color: #ecfdf5; font-weight: bold;">
        <td style="border: 2px solid #10b981; padding: 6px; color: #065f46; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">GRAND TOTALS:</td>
        <td style="border: 2px solid #10b981; padding: 6px; color: #065f46; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">Total Challans: ${filteredChallans.length}</td>
        <td style="border: 2px solid #10b981; padding: 6px; color: #065f46; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">Total Items: ${totalAllItems}</td>
        <td style="border: 2px solid #10b981; padding: 6px; text-align: center; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif;">Total Qty: ${totalAllQty}</td>
        <td style="border: 2px solid #10b981; padding: 6px; text-align: right; color: #047857; font-family: 'Segoe UI', Arial, sans-serif;" colspan="3">Grand Total Amount: ₹ ${totalAllAmount.toFixed(2)}</td>
      </tr>
    `;

    const htmlTemplate = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <!--[if gte mso 9]>
        <xml>
          <x:ExcelWorkbook>
            <x:ExcelWorksheets>
              <x:ExcelWorksheet>
                <x:Name>Challan Detailed Log</x:Name>
                <x:WorksheetOptions>
                  <x:DisplayGridlines/>
                </x:WorksheetOptions>
              </x:ExcelWorksheet>
            </x:ExcelWorksheets>
          </x:ExcelWorkbook>
        </xml>
        <![endif]-->
        <style>
          table { border-collapse: collapse; font-family: 'Segoe UI', Calibri, Arial, sans-serif; }
          th, td { font-size: 10pt; vertical-align: middle; }
        </style>
      </head>
      <body>
        <table>
          <!-- Main Title Banner -->
          <tr style="height: 45px;">
            <td colspan="10" style="font-size: 16pt; font-weight: 800; text-align: center; color: #0d47a1; border: none; font-family: 'Segoe UI', Arial, sans-serif;">
              DR S C DEB HOMOEO LABORATORY PVT. LTD. - CHALLAN DETAILED LOG REPORT
            </td>
          </tr>
          <tr style="height: 20px;">
            <td colspan="10" style="font-size: 9.5pt; text-align: center; color: #64748b; border: none; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif;">
              Report Generated On: ${new Date().toLocaleString('en-GB')}
            </td>
          </tr>
          <tr style="height: 20px;"><td colspan="10" style="border: none;"></td></tr>
          
          ${rowsHtml}
          ${grandTotalsHtml}
        </table>
      </body>
      </html>
    `;

    // Download file
    const blob = new Blob([htmlTemplate], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Detailed_Challan_Report_${new Date().toISOString().split('T')[0]}.xls`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadPDF = () => {
    if (filteredChallans.length === 0) {
      showNotification('Export Failed', 'There is no data available to export with the current filters.', 'info');
      return;
    }

    let rowsHtml = '';
    let totalAllQty = 0;
    let totalAllAmount = 0;
    let totalAllItems = 0;

    filteredChallans.forEach((c, idx) => {
      const ordersList = normalizeArr(c.ordersAdded);
      const patentList = normalizeArr(c.patentAdded);
      const totalChallanItems = ordersList.length + patentList.length;
      
      totalAllItems += totalChallanItems;
      totalAllQty += (c.totalQty || 0);
      totalAllAmount += (c.amount || 0);

      rowsHtml += `
        <tbody style="page-break-inside: avoid;">
          <!-- Challan Header / Meta Block -->
          <tr style="background-color: #f8fafc;">
            <td colspan="10" style="border: 1px solid #cbd5e1; padding: 6px 10px; font-size: 8.5pt;">
              <div style="display: flex; flex-wrap: wrap; gap: 15px; font-weight: 600;">
                <div><strong>CHALLAN NO:</strong> <span style="color: #0d47a1;">${c.challanNo}</span></div>
                <div><strong>DATE:</strong> ${c.date}</div>
                <div><strong>STATUS:</strong> <span style="text-transform: uppercase;">${c.status}</span></div>
                <div><strong>PARTY:</strong> ${c.partyName}</div>
                <div><strong>TERRITORY:</strong> ${c.territory || '--'}</div>
              </div>
              <div style="display: flex; flex-wrap: wrap; gap: 15px; margin-top: 4px; font-size: 8pt; color: #475569;">
                <div><strong>MR:</strong> ${c.mrName || '--'}</div>
                <div><strong>TRANSPORTER:</strong> ${c.transporter || '--'}</div>
                <div><strong>VEHICLE:</strong> ${c.vehicleNo || '--'}</div>
                <div><strong>DRIVER:</strong> ${c.driverName || '--'} ${c.driverMobile ? `(${c.driverMobile})` : ''}</div>
              </div>
            </td>
          </tr>
      `;

      if (ordersList.length > 0) {
        rowsHtml += `
          <tr>
            <td colspan="10" style="border: 1px solid #cbd5e1; padding: 6px 10px 4px 10px;">
              <div style="font-size: 8pt; font-weight: 800; color: #475569; text-transform: uppercase; margin-bottom: 4px;">Orders List:</div>
              <table style="width: 100%; border-collapse: collapse; font-size: 8pt; text-align: left;">
                <thead>
                  <tr style="background-color: #f1f5f9;">
                    <th style="padding: 4px 6px; font-weight: bold; width: 30px; border: 1px solid #cbd5e1;">Sl.</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Order ID</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Group Name</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Packing Size</th>
                    <th style="padding: 4px 6px; font-weight: bold; text-align: center; width: 50px; border: 1px solid #cbd5e1;">Qty</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Unit</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  ${ordersList.map((item, iIdx) => `
                    <tr>
                      <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${iIdx + 1}</td>
                      <td style="padding: 4px 6px; font-weight: bold; color: #0d47a1; border: 1px solid #e2e8f0;">${item.orderId ? item.orderId.split('/')[0] : '--'}</td>
                      <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${item.groupName || '--'}</td>
                      <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${item.packingSize || '--'}</td>
                      <td style="padding: 4px 6px; text-align: center; font-weight: bold; border: 1px solid #e2e8f0;">${item.qty || 0}</td>
                      <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${item.unit || '--'}</td>
                      <td style="padding: 4px 6px; color: #64748b; border: 1px solid #e2e8f0;">${item.remarks || '--'}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </td>
          </tr>
        `;
      }

      if (patentList.length > 0) {
        rowsHtml += `
          <tr>
            <td colspan="10" style="border: 1px solid #cbd5e1; padding: 6px 10px 4px 10px;">
              <div style="font-size: 8pt; font-weight: 800; color: #475569; text-transform: uppercase; margin-bottom: 4px;">Patent Items:</div>
              <table style="width: 100%; border-collapse: collapse; font-size: 8pt; text-align: left;">
                <thead>
                  <tr style="background-color: #f1f5f9;">
                    <th style="padding: 4px 6px; font-weight: bold; width: 30px; border: 1px solid #cbd5e1;">Sl.</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Group Name</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Item Name</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Packing Size</th>
                    <th style="padding: 4px 6px; font-weight: bold; text-align: center; width: 50px; border: 1px solid #cbd5e1;">Qty</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Unit</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Batch No.</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Mfg Date</th>
                    <th style="padding: 4px 6px; font-weight: bold; text-align: right; border: 1px solid #cbd5e1;">Rate</th>
                    <th style="padding: 4px 6px; font-weight: bold; text-align: right; border: 1px solid #cbd5e1;">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  ${patentList.map((item, pIdx) => `
                    <tr>
                      <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${pIdx + 1}</td>
                      <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${item.groupName || '--'}</td>
                      <td style="padding: 4px 6px; font-weight: bold; border: 1px solid #e2e8f0;">${item.itemName || ''}</td>
                      <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${item.packingSize || '--'}</td>
                      <td style="padding: 4px 6px; text-align: center; font-weight: bold; border: 1px solid #e2e8f0;">${item.qty || 0}</td>
                      <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${item.unit || '--'}</td>
                      <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${item.batchNo || '--'}</td>
                      <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${item.mfgDate || '--'}</td>
                      <td style="padding: 4px 6px; text-align: right; border: 1px solid #e2e8f0;">&#8377; ${(item.rate || 0).toFixed(2)}</td>
                      <td style="padding: 4px 6px; text-align: right; font-weight: bold; border: 1px solid #e2e8f0;">&#8377; ${(item.amount || 0).toFixed(2)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </td>
          </tr>
        `;
      }

      rowsHtml += `
          <!-- Summary Row for this Challan -->
          <tr style="background-color: #fafafa;">
            <td colspan="10" style="border: 1px solid #cbd5e1; padding: 6px 10px; font-size: 8.5pt; font-weight: 700; text-align: right;">
              Total Items: <span style="color: #0d47a1;">${totalChallanItems}</span> | 
              Total Qty: <span style="color: #0d47a1;">${c.totalQty}</span>
              ${patentList.length > 0 ? ` | Total Amount: <span style="color: #16a34a;">&#8377; ${c.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>` : ''}
            </td>
          </tr>
          <tr style="height: 12px;"><td colspan="10" style="border: none;"></td></tr>
        </tbody>
      `;
    });

    const reportTitle = 'Challan Summary Report';
    const filename = `Challan_Report_${new Date().toISOString().split('T')[0]}.pdf`;

    const element = document.createElement('div');
    element.innerHTML = `
      <div style="width: 720px; font-family: 'Segoe UI', Calibri, Arial, sans-serif; color: #1e293b; padding: 10px; box-sizing: border-box;">
        <!-- Company Header -->
        <div style="display: flex; align-items: flex-start; gap: 15px; margin-bottom: 20px;">
          <img src="${window.location.origin}/src/assets/dr.scdebs-logo.png" alt="Logo" style="height: 48px; width: auto;" />
          <div>
            <div style="font-size: 13.5px; font-weight: bold; color: #000000; margin: 0;">Dr S C Deb Homoeo Research Laboratory Pvt. Ltd.</div>
            <div style="font-size: 9.5px; color: #444444; margin: 0; font-weight: 500; line-height: 1.4;">59, Old Jessore Road, Ganga Nagar, Kolkata, West Bengal - 700132.</div>
          </div>
        </div>

        <div style="font-size: 13pt; font-weight: 800; text-align: center; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 1px; color: #1e293b; border-bottom: 2px solid #0f172a; padding-bottom: 5px;">${reportTitle}</div>

        <!-- Meta Table -->
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8pt; font-weight: 700; color: #475569; background-color: #f8fafc; text-transform: uppercase; width: 22%;">Generated On</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt; font-weight: 600;">${new Date().toLocaleString('en-GB')}</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8pt; font-weight: 700; color: #475569; background-color: #f8fafc; text-transform: uppercase; width: 22%;">Total Challans</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt; font-weight: 600;">${filteredChallans.length}</td>
          </tr>
        </table>

        <!-- Main Body -->
        <div style="font-size: 10pt; font-weight: 800; color: #1e293b; text-transform: uppercase; letter-spacing: 0.5px; margin: 20px 0 8px 0; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 3px;">Detailed Challans Log</div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          ${rowsHtml}
        </table>

        <!-- Grand Total Banner -->
        <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
          <tr style="background-color: #f8fafc; font-weight: bold;">
            <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 9.5pt;">Total Challans: ${filteredChallans.length}</td>
            <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 9.5pt;">Total Items: ${totalAllItems}</td>
            <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 9.5pt;">Total Qty: ${totalAllQty}</td>
            <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 9.5pt; text-align: right;">Grand Total: &#8377; ${totalAllAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
          </tr>
        </table>

        <table style="width: 100%; margin-top: 60px; border: none;">
          <tr>
            <td style="text-align: right; padding-right: 40px; font-size: 9.5pt; font-weight: bold; color: #475569;">
              <div style="width: 170px; border-bottom: 1.5px solid #94a3b8; margin: 0 0 8px auto;"></div>
              Signature &amp; Stamp
            </td>
          </tr>
        </table>
      </div>
    `;

    const runPdfExport = () => {
      const opt = {
        margin: [10, 10, 10, 10],
        filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };
      window.html2pdf().set(opt).from(element).save();
    };

    if (window.html2pdf) {
      runPdfExport();
    } else {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
      script.onload = runPdfExport;
      document.body.appendChild(script);
    }
  };

  const handlePrintChallan = (challan) => {
    const ordersList = normalizeArr(challan.ordersAdded);
    const patentList = normalizeArr(challan.patentAdded);
    const totalItems = ordersList.length + patentList.length;

    const iframe = document.createElement('iframe');
    iframe.style.position = 'absolute';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = 'none';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(`
      <html>
      <head>
        <title>Challan - ${challan.challanNo}</title>
        <style>
          body { font-family: 'Segoe UI', Calibri, Arial, sans-serif; margin: 0; padding: 25px; color: #1e293b; font-size: 9px; }
          .logo-area { display: flex; align-items: flex-start; gap: 15px; margin-bottom: 25px; font-size: 9px; }
          .company-title { font-size: 9px; font-weight: bold; color: #000000; margin: 0; text-transform: none; font-family: 'Segoe UI', sans-serif; text-align: left; }
          .company-subtitle { font-size: 8px; color: #444444; margin: 0; font-weight: 500; line-height: 1.3; font-family: 'Segoe UI', sans-serif; text-align: left; }
          .doc-title { font-size: 9px; font-weight: 800; text-align: center; margin-top: 15px; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 1px; color: #1e293b; border-bottom: 2px solid #0f172a; padding-bottom: 5px; }
          
          .meta-table { width: 100%; border-collapse: collapse; margin-bottom: 25px; }
          .meta-table td { border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9px; vertical-align: middle; }
          .meta-label { font-weight: 700; color: #475569; width: 18%; background-color: #f8fafc; text-transform: uppercase; font-size: 9px; letter-spacing: 0.3px; }
          .meta-val { color: #0f172a; font-weight: 600; font-size: 9px; }
          
          .section-title { font-size: 9px; font-weight: 800; color: #0d47a1; text-transform: uppercase; letter-spacing: 0.5px; margin: 25px 0 8px 0; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 3px; }
          
          .data-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
          .data-table th { background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9px; font-weight: 800; text-transform: uppercase; color: #475569; text-align: left; letter-spacing: 0.3px; }
          .data-table td { border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9px; color: #1e293b; }
          
          .summary-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          .summary-table td { border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 9px; font-weight: bold; background-color: #f8fafc; }
          
          .footer-signs { width: 100%; margin-top: 65px; border: none; }
          .sign-cell { width: 50%; text-align: center; font-size: 9px; font-weight: bold; color: #475569; }
          .sign-line { width: 170px; border-bottom: 1.5px solid #94a3b8; margin: 0 auto 8px auto; }
          
          @media print {
            body { padding: 5px; }
            .meta-table td, .data-table th, .data-table td, .summary-table td { border-color: #000 !important; }
            .company-title { color: #000 !important; }
            .section-title { color: #000 !important; border-bottom-color: #000 !important; }
            @page { size: landscape; margin: 10mm; }
          }
        </style>
      </head>
      <body>
        <div class="logo-area">
          <img src="${window.location.origin}/src/assets/dr.scdebs-logo.png" alt="DR. S.C. DEB Logo" style="height: 48px; width: auto;" />
          <div>
            <div class="company-title">Dr S C Deb Homoeo Research Laboratory Pvt. Ltd.</div>
            <div class="company-subtitle">59, Old Jessore Road, Ganga Nagar, Kolkata, West Bengal - 700132.</div>
          </div>
        </div>
        
        <div class="doc-title">Delivery Challan</div>
        
        <table class="meta-table">
          <tr>
            <td class="meta-label">Challan No.</td>
            <td class="meta-val" style="color: #0d47a1; font-weight: 800;">${challan.challanNo}</td>
            <td class="meta-label">Date</td>
            <td class="meta-val">${challan.date}</td>
          </tr>
          <tr>
            <td class="meta-label">Party Name</td>
            <td class="meta-val" colspan="3" style="font-weight: bold; color: #0d47a1;">${challan.partyName}</td>
          </tr>
          <tr>
            <td class="meta-label">Territory</td>
            <td class="meta-val">${challan.territory || '--'}</td>
            <td class="meta-label">MR Name</td>
            <td class="meta-val">${challan.mrName || '--'}</td>
          </tr>
          <tr>
            <td class="meta-label">Transporter</td>
            <td class="meta-val">${challan.transporter || '--'}</td>
            <td class="meta-label">Vehicle No.</td>
            <td class="meta-val">${challan.vehicleNo || '--'}</td>
          </tr>
          <tr>
            <td class="meta-label">Driver Name</td>
            <td class="meta-val">${challan.driverName || '--'}</td>
            <td class="meta-label">Driver Mobile</td>
            <td class="meta-val">${challan.driverMobile || '--'}</td>
          </tr>
          ${challan.remarks ? `
          <tr>
            <td class="meta-label">Remarks</td>
            <td class="meta-val" colspan="3">${challan.remarks}</td>
          </tr>
          ` : ''}
        </table>

        <!-- Orders Table -->
        ${ordersList.length > 0 ? `
          <div class="section-title">Orders Included</div>
          <table class="data-table">
            <thead>
              <tr>
                <th style="width: 40px; text-align: center;">Sl.</th>
                <th>Order ID</th>
                <th>Group Name</th>
                <th>Packing Size</th>
                <th style="width: 60px; text-align: center;">Qty</th>
                <th style="width: 60px;">Unit</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              ${ordersList.map((item, idx) => `
                <tr>
                  <td style="text-align: center;">${idx + 1}</td>
                  <td style="font-weight: bold; color: #0d47a1;">${item.orderId ? item.orderId.split('/')[0] : ''}</td>
                  <td>${item.groupName}</td>
                  <td>${item.packingSize}</td>
                  <td style="text-align: center; font-weight: bold;">${item.qty}</td>
                  <td>${item.unit}</td>
                  <td>${item.remarks || '--'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        ` : ''}

        <!-- Patent Table -->
        ${patentList.length > 0 ? `
          <div class="section-title">Patent / Non-Order Items Included</div>
          <table class="data-table">
            <thead>
              <tr>
                <th style="width: 40px; text-align: center;">Sl.</th>
                <th>Group Name</th>
                <th>Item Name</th>
                <th>Packing Size</th>
                <th style="width: 50px; text-align: center;">Qty</th>
                <th style="width: 50px;">Unit</th>
                <th>Batch No.</th>
                <th>Mfg Date</th>
                <th style="width: 70px; text-align: right;">Rate (₹)</th>
                <th style="width: 80px; text-align: right;">Amount (₹)</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              ${patentList.map((item, idx) => `
                <tr>
                  <td style="text-align: center;">${idx + 1}</td>
                  <td>${item.groupName}</td>
                  <td style="font-weight: bold; color: #0d47a1;">${item.itemName || item.item || item.name || ''}</td>
                  <td>${item.packingSize}</td>
                  <td style="text-align: center; font-weight: bold;">${item.qty}</td>
                  <td>${item.unit}</td>
                  <td style="text-align: center;">${item.batchNo || '--'}</td>
                  <td style="text-align: center;">${item.mfgDate || '--'}</td>
                  <td style="text-align: right;">${item.rate ? item.rate.toFixed(2) : '0.00'}</td>
                  <td style="text-align: right; font-weight: bold; color: #16a34a;">₹ ${item.amount ? item.amount.toFixed(2) : '0.00'}</td>
                  <td>${item.remarks || '--'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        ` : ''}

        <table class="summary-table">
          <tr>
            <td>Total Items: <span style="color: #0d47a1;">${totalItems}</span></td>
            <td style="text-align: center;">Total Qty: <span style="color: #0d47a1;">${challan.totalQty}</span></td>
            <td style="text-align: right;">Grand Total: <span style="color: #16a34a;">₹ ${challan.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span></td>
          </tr>
        </table>

        <table class="footer-signs">
          <tr>
            <td class="sign-cell" style="text-align: right; padding-right: 40px;">
              <div class="sign-line" style="margin-left: auto; margin-right: 0;"></div>
              Signature & Stamp
            </td>
          </tr>
        </table>
      </body>
      </html>
    `);
    doc.close();

    iframe.contentWindow.focus();
    setTimeout(() => {
      iframe.contentWindow.print();
      document.body.removeChild(iframe);
    }, 500);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px', flexDirection: 'column', gap: '16px' }}>
        <div style={{ width: '40px', height: '40px', border: '4px solid #cbd5e1', borderTopColor: '#0d47a1', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
        <div style={{ fontSize: '0.88rem', color: '#64748b', fontWeight: 700 }}>Loading challan summary report...</div>
        <style>{`
          @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        `}</style>
      </div>
    );
  }

  return (
    <div className="challan-report-wrapper">
      <style>{`
        .challan-report-wrapper {
          width: 100%;
          box-sizing: border-box;
          font-family: 'Inter', -apple-system, sans-serif;
          text-align: left;
        }
        .report-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        .report-title-block h2 {
          font-size: 1.35rem;
          font-weight: 800;
          color: #0f172a;
          margin: 0;
          letter-spacing: -0.5px;
        }
        .report-title-block p {
          font-size: 0.8rem;
          color: #64748b;
          margin: 4px 0 0 0;
          font-weight: 500;
        }
        .report-actions {
          display: flex;
          gap: 12px;
        }
        
        /* Summary KPIs Cards */
        .kpi-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
          margin-bottom: 24px;
        }
        .kpi-card {
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .kpi-label {
          font-size: 0.68rem;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.3px;
        }
        .kpi-value {
          font-size: 1.4rem;
          font-weight: 800;
          color: #0f172a;
        }

        /* Filter Controls */
        .report-card {
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.01), 0 2px 4px -1px rgba(0,0,0,0.01);
          margin-bottom: 24px;
        }
        .filters-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 16px;
          margin-bottom: 16px;
          align-items: center;
        }
        .filter-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .filter-label {
          font-size: 0.7rem;
          font-weight: 700;
          color: #475569;
        }
        .input-date-field {
          height: 38px;
          border: 1px solid #cbd5e1;
          border-radius: 4px;
          padding: 0 10px;
          font-size: 0.76rem;
          font-weight: 600;
          color: #1e293b;
          background-color: white;
          outline: none;
        }
        .select-field {
          height: 38px;
          border: 1px solid #cbd5e1;
          border-radius: 4px;
          padding: 0 10px;
          font-size: 0.76rem;
          font-weight: 600;
          color: #1e293b;
          background-color: white;
          outline: none;
        }

        /* Table CSS */
        .table-card-container {
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          overflow-x: auto;
          width: 100%;
          background: white;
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

        /* Status Pills */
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
          height: 38px;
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
          height: 38px;
          outline: none;
          transition: all 0.2s ease;
        }
        .btn-solid-action:hover {
          background-color: #b71c1c;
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

      {/* Header */}
      <div className="report-header-row">
        <div className="report-title-block">
          <h2>Challan Summary Report</h2>
          <p>Analyze delivery challan logs, filter by date/party/MR, and export data sheets to Excel.</p>
        </div>
        <div className="report-actions">
          <button className="btn-outline-action" onClick={fetchData}>
            <RefreshIcon /> Refresh
          </button>
          <button className="btn-outline-action" onClick={handleDownloadPDF}>
            <ExportIcon /> Export PDF
          </button>
          <button className="btn-solid-action" onClick={handleExportExcel}>
            <ExportIcon /> Export Excel
          </button>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="kpi-cards-grid">
        <div className="kpi-card" style={{ borderLeft: '4px solid #475569' }}>
          <span className="kpi-label">Total Challans</span>
          <span className="kpi-value">{totalChallansCount}</span>
        </div>
        <div className="kpi-card" style={{ borderLeft: '4px solid #16a34a' }}>
          <span className="kpi-label">Generated</span>
          <span className="kpi-value" style={{ color: '#16a34a' }}>{generatedChallansCount}</span>
        </div>
        <div className="kpi-card" style={{ borderLeft: '4px solid #ea580c' }}>
          <span className="kpi-label">Drafts</span>
          <span className="kpi-value" style={{ color: '#ea580c' }}>{draftChallansCount}</span>
        </div>
        <div className="kpi-card" style={{ borderLeft: '4px solid #0d47a1' }}>
          <span className="kpi-label">Total Qty Dispatched</span>
          <span className="kpi-value" style={{ color: '#0d47a1' }}>{totalQtyDispatched}</span>
        </div>
        <div className="kpi-card" style={{ borderLeft: '4px solid #16a34a' }}>
          <span className="kpi-label">Grand Total Amount</span>
          <span className="kpi-value" style={{ color: '#16a34a' }}>
            ₹ {totalAmountValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      {/* Visual Analytics Dashboard Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginBottom: '24px' }}>
        
        {/* Trend Analysis Card */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', minHeight: '280px' }}>
          <h4 style={{ margin: '0 0 16px 0', fontSize: '0.8rem', fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Challan Qty Trend (Last 7 Days)
          </h4>
          <div style={{ height: '220px', width: '100%', flexGrow: 1 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={9} fontWeight={600} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={9} fontWeight={600} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="Quantity" stroke="#0d47a1" strokeWidth={2.5} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution Donut Card */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', minHeight: '280px' }}>
          <h4 style={{ margin: '0 0 16px 0', fontSize: '0.8rem', fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Challan Status Distribution
          </h4>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexGrow: 1, gap: '20px', flexWrap: 'wrap' }}>
            <div style={{ height: '150px', width: '150px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {pieData.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.74rem', fontWeight: 700, color: '#475569' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '3px', backgroundColor: COLORS[idx % COLORS.length] }} />
                  <span>{item.name}: {item.value} ({totalChallansCount > 0 ? Math.round(item.value / totalChallansCount * 100) : 0}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Territory-wise GeoJSON Map Card */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', minHeight: '280px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h4 style={{ margin: 0, fontSize: '0.8rem', fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Territory-Wise Analysis
            </h4>
            <select 
              value={selectedState} 
              onChange={e => setSelectedState(e.target.value)}
              style={{
                height: '28px',
                border: '1px solid #cbd5e1',
                borderRadius: '6px',
                padding: '0 8px',
                fontSize: '0.72rem',
                fontWeight: 700,
                color: '#475569',
                backgroundColor: 'white',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              {Object.keys(INDIA_STATES).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'row', gap: '15px', alignItems: 'center', justifyContent: 'center', flexGrow: 1, flexWrap: 'wrap' }}>
            <div style={{ width: '100%', height: '180px', maxWidth: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {(() => {
                const st = INDIA_STATES[selectedState] || INDIA_STATES['Bihar'];
                return (
                  <ComposableMap projection="geoMercator" width={300} height={260} style={{ width: '100%', height: '100%' }} projectionConfig={{ center: st.center, scale: st.scale }}>
                    <Geographies geography={`https://cdn.jsdelivr.net/gh/udit-001/india-maps-data@ef25ebc/geojson/states/${st.slug}.geojson`}>
                      {({ geographies }) =>
                        geographies.map((geo, i) => {
                          const districtName = geo.properties.district || geo.properties.NAME_2 || geo.properties.NAME_1 || geo.properties.name || `Region ${i + 1}`;
                          
                          // Check active challan count
                          const challansInGeo = filteredChallans.filter(c => {
                            const cityVal = String(c.city || '').trim().toLowerCase();
                            const terrVal = String(c.territory || '').trim().toLowerCase();
                            const dist = districtName.toLowerCase();
                            
                            const matchCity = cityVal && cityVal !== '-' && cityVal !== '--' && cityVal !== 'n/a' && 
                              (cityVal.includes(dist) || dist.includes(cityVal));
                            const matchTerr = terrVal && terrVal !== '-' && terrVal !== '--' && terrVal !== 'n/a' && 
                              (terrVal.includes(dist) || dist.includes(terrVal));
                            
                            return matchCity || matchTerr;
                          });
                          const count = challansInGeo.length;
                          
                          // Check status presence
                          const hasGenerated = challansInGeo.some(c => c.status === 'Generated');
                          const hasDraft = challansInGeo.some(c => c.status === 'Draft');
                          
                          // Color Coding
                          let fillColor = '#e2e8f0';
                          if (hasGenerated) fillColor = '#16a34a'; // Green for Generated
                          else if (hasDraft) fillColor = '#ea580c'; // Orange for Draft

                          return (
                            <Geography 
                              key={geo.rsmKey} 
                              geography={geo} 
                              fill={fillColor} 
                              stroke="#ffffff" 
                              strokeWidth={0.6} 
                              style={{
                                default: { outline: 'none' },
                                hover: { fill: '#3b82f6', outline: 'none', cursor: 'pointer' },
                                pressed: { outline: 'none' }
                              }}
                              onMouseEnter={(e) => {
                                const draftCount = challansInGeo.filter(c => c.status === 'Draft').length;
                                const generatedCount = challansInGeo.filter(c => c.status === 'Generated').length;
                                setHoveredGeo({
                                  name: districtName,
                                  count,
                                  draftCount,
                                  generatedCount,
                                  x: e.clientX,
                                  y: e.clientY
                                });
                              }}
                              onMouseMove={(e) => {
                                setHoveredGeo(prev => prev ? { ...prev, x: e.clientX, y: e.clientY } : null);
                              }}
                              onMouseLeave={() => {
                                setHoveredGeo(null);
                              }}
                            />
                          );
                        })
                      }
                    </Geographies>
                  </ComposableMap>
                );
              })()}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[{ label: 'Generated', color: '#16a34a' }, { label: 'Draft', color: '#ea580c' }, { label: 'No Activity', color: '#e2e8f0' }].map(leg => (
                <div key={leg.label} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.68rem', fontWeight: 700, color: '#64748b' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '2px', backgroundColor: leg.color }} />
                  <span>{leg.label}</span>
                </div>
              ))}
            </div>
        </div>
      </div>

        {/* Top 5 Parties Table Card */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', minHeight: '280px' }}>
          <h4 style={{ margin: '0 0 16px 0', fontSize: '0.8rem', fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Top 5 Parties (By Amount)
          </h4>
          <div style={{ flexGrow: 1, overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.74rem', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1.5px solid #e2e8f0', color: '#64748b', fontWeight: 800 }}>
                  <th style={{ padding: '6px 0', fontWeight: 800 }}>Party Name</th>
                  <th style={{ padding: '6px 0', textAlign: 'right', fontWeight: 800 }}>Challan Amount</th>
                </tr>
              </thead>
              <tbody>
                {topPartiesData.map((party, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '8px 0', fontWeight: 700, color: '#1e293b' }}>{party.name}</td>
                    <td style={{ padding: '8px 0', textAlign: 'right', fontWeight: 800, color: '#0d47a1' }}>
                      ₹ {party.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
                {topPartiesData.length === 0 && (
                  <tr>
                    <td colSpan="2" style={{ padding: '20px 0', textAlign: 'center', color: '#94a3b8', fontWeight: 600 }}>
                      No data available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Filters Form Card */}
      <div className="report-card">
        <div className="filters-grid">
          {/* Search Box */}
          <div className="filter-item">
            <span className="filter-label">Search Box</span>
            <div style={{ display: 'flex', border: '1px solid #cbd5e1', borderRadius: '4px', padding: '0 10px', alignItems: 'center', height: '38px', background: 'white' }}>
              <SearchIcon />
              <input 
                type="text" 
                placeholder="Search Challan No..." 
                value={searchTerm} 
                onChange={e => setSearchTerm(e.target.value)}
                style={{ border: 'none', outline: 'none', fontSize: '0.76rem', fontWeight: 600, color: '#1e293b', width: '100%', marginLeft: '8px' }}
              />
            </div>
          </div>

          {/* From Date */}
          <div className="filter-item">
            <span className="filter-label">From Date</span>
            <input 
              type="date" 
              className="input-date-field" 
              value={fromDate} 
              onChange={e => setFromDate(e.target.value)} 
            />
          </div>

          {/* To Date */}
          <div className="filter-item">
            <span className="filter-label">To Date</span>
            <input 
              type="date" 
              className="input-date-field" 
              value={toDate} 
              onChange={e => setToDate(e.target.value)} 
            />
          </div>

          {/* Party / Customer */}
          <div className="filter-item">
            <span className="filter-label">Party / Customer</span>
            <Autocomplete
              size="small"
              options={parties}
              getOptionLabel={(option) => option.name || ''}
              value={selectedParty}
              onChange={(e, val) => setSelectedParty(val)}
              renderInput={(params) => (
                <TextField 
                  {...params} 
                  placeholder="Select Party..." 
                  sx={{
                    bgcolor: 'white',
                    '& .MuiOutlinedInput-root': {
                      height: '38px',
                      fontSize: '0.76rem',
                      fontWeight: 600,
                      '& fieldset': { borderColor: '#cbd5e1' }
                    }
                  }}
                />
              )}
            />
          </div>

          {/* MR Name */}
          <div className="filter-item">
            <span className="filter-label">Sales Representative (MR)</span>
            <Autocomplete
              size="small"
              options={mrs}
              getOptionLabel={(option) => {
                const name = option.user?.name || option.name || '';
                const code = option.code || '';
                return code ? `${name} (${code})` : name;
              }}
              value={selectedMr}
              onChange={(e, val) => setSelectedMr(val)}
              renderInput={(params) => (
                <TextField 
                  {...params} 
                  placeholder="Select MR..." 
                  sx={{
                    bgcolor: 'white',
                    '& .MuiOutlinedInput-root': {
                      height: '38px',
                      fontSize: '0.76rem',
                      fontWeight: 600,
                      '& fieldset': { borderColor: '#cbd5e1' }
                    }
                  }}
                />
              )}
            />
          </div>

          {/* Status */}
          <div className="filter-item">
            <span className="filter-label">Challan Status</span>
            <select 
              className="select-field" 
              value={statusFilter} 
              onChange={e => setStatusFilter(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="generated">Generated</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>

        {/* Clear Filter Button */}
        {(searchTerm || fromDate || toDate || selectedParty || selectedMr || statusFilter) && (
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
            <button className="btn-outline-action" onClick={handleClearFilters}>
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Main Report Table Grid */}
      <div className="table-card-container">
        <table className="challan-table">
          <thead>
            <tr>
              <th style={{ width: '50px' }}>Sl.No.</th>
              <th>Challan No.</th>
              <th>Date</th>
              <th>Party / Customer Name</th>
              <th>Territory</th>
              <th>MR Name</th>
              <th>Transporter</th>
              <th style={{ textAlign: 'center' }}>Total Items</th>
              <th style={{ textAlign: 'center' }}>Total Qty</th>
              <th style={{ textAlign: 'right' }}>Amount (₹)</th>
              <th>Status</th>
              <th style={{ textAlign: 'center', width: '80px' }}>Details</th>
            </tr>
          </thead>
          <tbody>
            {filteredChallans.map((challan, idx) => (
              <tr key={challan.challanNo}>
                <td>{idx + 1}</td>
                <td style={{ color: '#0d47a1', fontWeight: 800 }}>{challan.challanNo}</td>
                <td>{challan.date}</td>
                <td style={{ fontWeight: 800 }}>{challan.partyName}</td>
                <td>{challan.territory || '--'}</td>
                <td>{challan.mrName || '--'}</td>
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
                  <IconButton size="small" title="View Challan details" onClick={() => setSelectedViewChallan(challan)}>
                    <EyeIcon />
                  </IconButton>
                </td>
              </tr>
            ))}
            {filteredChallans.length === 0 && (
              <tr>
                <td colSpan="12" style={{ textAlign: 'center', padding: '36px', color: '#64748b', fontWeight: 600 }}>
                  {loading ? 'Fetching logs from database...' : 'No challans match the specified filter conditions.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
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
                            <td style={{ color: '#0d47a1', fontWeight: 800 }}>{item.itemName || item.item || item.name || ''}</td>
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
              <div style={{ display: 'flex', gap: '10px' }}>
                {/* <button className="btn-solid-action" onClick={() => handlePrintChallan(viewChallan)} style={{ background: '#0d47a1' }}>
                  Print Challan
                </button> */}
                <button className="btn-solid-action" onClick={() => setSelectedViewChallan(null)} style={{ background: '#64748b' }}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
        );
      })()}
      {/* Custom Dialog Notifications */}
      <CustomNotification
        open={notification.open}
        onClose={closeNotification}
        title={notification.title}
        message={notification.message}
        type={notification.type}
      />
      {/* Floating Tooltip */}
      {hoveredGeo && (
        <div style={{
          position: 'fixed',
          left: hoveredGeo.x + 15,
          top: hoveredGeo.y + 15,
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '8px 12px',
          borderRadius: '6px',
          fontSize: '0.74rem',
          fontWeight: 700,
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)',
          zIndex: 99999,
          pointerEvents: 'none',
          border: '1px solid #334155',
          fontFamily: 'Inter, sans-serif'
        }}>
          <div style={{ color: '#94a3b8', fontSize: '0.62rem', textTransform: 'uppercase', marginBottom: '2px' }}>Territory / District</div>
          <div style={{ color: '#38bdf8', fontSize: '0.8rem', fontWeight: 800 }}>{hoveredGeo.name}</div>
          <div style={{ marginTop: '4px', borderTop: '1px solid #334155', paddingTop: '4px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
            {hoveredGeo.generatedCount > 0 && (
              <div style={{ fontSize: '0.7rem' }}>Generated: <span style={{ color: '#10b981' }}>{hoveredGeo.generatedCount}</span></div>
            )}
            {hoveredGeo.draftCount > 0 && (
              <div style={{ fontSize: '0.7rem' }}>Draft: <span style={{ color: '#ea580c' }}>{hoveredGeo.draftCount}</span></div>
            )}
            {hoveredGeo.count === 0 && (
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>No Challans</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChallanReport;

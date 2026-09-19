import React, { useState } from 'react';
import { API_BASE_URL } from '../config';
import { BarChart, Bar, XAxis, YAxis, LabelList, PieChart, Pie, Cell, LineChart, Line, ResponsiveContainer, CartesianGrid, Tooltip } from 'recharts';
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import dayjs from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

const DownloadIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

const PrintIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
    <polyline points="6 9 6 2 18 2 18 9"></polyline>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
    <rect x="6" y="14" width="12" height="8"></rect>
  </svg>
);

const FilterIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '5px' }}>
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
  </svg>
);

const CalendarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const SubmittedIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0d47a1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
  </svg>
);

const ApprovedIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const PendingIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const DeliveredIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13" rx="2"></rect>
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
    <circle cx="5.5" cy="18.5" r="2.5"></circle>
    <circle cx="18.5" cy="18.5" r="2.5"></circle>
  </svg>
);

const CancelledIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="15" y1="9" x2="9" y2="15"></line>
    <line x1="9" y1="9" x2="15" y2="15"></line>
  </svg>
);

const DispatchedIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0d47a1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline>
    <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path>
  </svg>
);

const INDIA_STATES = {
  'Andhra Pradesh': { slug: 'andhra-pradesh', center: [79.74, 15.91], scale: 2500 },
  'Arunachal Pradesh': { slug: 'arunachal-pradesh', center: [94.72, 28.21], scale: 3000 },
  'Assam': { slug: 'assam', center: [92.93, 26.20], scale: 2500 },
  'Bihar': { slug: 'bihar', center: [85.5, 25.85], scale: 4200 },
  'Chhattisgarh': { slug: 'chhattisgarh', center: [82.0, 21.27], scale: 3000 },
  'Goa': { slug: 'goa', center: [74.12, 15.49], scale: 5500 },
  'Gujarat': { slug: 'gujarat', center: [71.0, 22.25], scale: 2200 },
  'Haryana': { slug: 'haryana', center: [76.0, 29.0], scale: 3400 },
  'Himachal Pradesh': { slug: 'himachal-pradesh', center: [77.2, 31.5], scale: 3800 },
  'Jharkhand': { slug: 'jharkhand', center: [85.3, 23.5], scale: 3400 },
  'Karnataka': { slug: 'karnataka', center: [75.4, 14.6], scale: 2600 },
  'Kerala': { slug: 'kerala', center: [76.0, 10.8], scale: 3800 },
  'Madhya Pradesh': { slug: 'madhya-pradesh', center: [78.5, 23.5], scale: 2200 },
  'Maharashtra': { slug: 'maharashtra', center: [76.0, 19.0], scale: 2200 },
  'Manipur': { slug: 'manipur', center: [93.8, 24.7], scale: 3800 },
  'Meghalaya': { slug: 'meghalaya', center: [91.3, 25.4], scale: 3800 },
  'Mizoram': { slug: 'mizoram', center: [92.7, 23.0], scale: 4200 },
  'Nagaland': { slug: 'nagaland', center: [94.5, 25.9], scale: 4200 },
  'Odisha': { slug: 'odisha', center: [84.5, 20.5], scale: 3000 },
  'Punjab': { slug: 'punjab', center: [75.2, 30.7], scale: 3400 },
  'Rajasthan': { slug: 'rajasthan', center: [74.0, 26.5], scale: 1800 },
  'Sikkim': { slug: 'sikkim', center: [88.3, 27.3], scale: 5500 },
  'Tamil Nadu': { slug: 'tamil-nadu', center: [78.0, 10.5], scale: 2600 },
  'Telangana': { slug: 'telangana', center: [79.3, 17.6], scale: 3400 },
  'Tripura': { slug: 'tripura', center: [91.5, 23.5], scale: 5500 },
  'Uttar Pradesh': { slug: 'uttar-pradesh', center: [80.5, 27.0], scale: 2000 },
  'Uttarakhand': { slug: 'uttarakhand', center: [79.0, 30.0], scale: 3800 },
  'West Bengal': { slug: 'west-bengal', center: [87.5, 23.0], scale: 3000 },
};

const Reports = ({ activeSubmenu, onTabChange }) => {
  const [activeTab, setActiveTab] = useState('mr_performance');
  const [selectedMr, setSelectedMr] = useState('');
  const [fromDate, setFromDate] = useState('2026-05-01');
  const [toDate, setToDate] = useState('2026-05-20');
  const [mrSubTab, setMrSubTab] = useState('submitted');
  const [chartType, setChartType] = useState('line');
  const [selectedState, setSelectedState] = useState('Bihar');

  // Database States
  const [orders, setOrders] = useState([]);
  const [mrs, setMrs] = useState([]);
  const [parties, setParties] = useState([]);
  const [challans, setChallans] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters Applied states
  const [appliedMr, setAppliedMr] = useState('');
  const [appliedFromDate, setAppliedFromDate] = useState('2026-05-01');
  const [appliedToDate, setAppliedToDate] = useState('2026-05-20');

  // Tooltip tracking state
  const [tooltipContent, setTooltipContent] = useState(null); // { name, count, x, y }

  // Helper to extract or fallback state from party address
  const getPartyState = (party) => {
    if (party.state) return party.state;
    if (party.address) {
      const addr = party.address.toLowerCase();
      if (addr.includes('west bengal') || addr.includes('kolkata')) return 'West Bengal';
      if (addr.includes('bihar') || addr.includes('patna')) return 'Bihar';
      if (addr.includes('jharkhand')) return 'Jharkhand';
      if (addr.includes('uttar pradesh')) return 'Uttar Pradesh';
      if (addr.includes('delhi')) return 'Delhi';
    }
    return 'Bihar'; // fallback default
  };

  // Local date formatter to prevent UTC day shifting
  const getLocalDateString = (date) => {
    if (!date || isNaN(date.getTime())) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [ordersRes, mrsRes, partiesRes, challansRes] = await Promise.all([
          fetch(`${API_BASE_URL}/api/orders`),
          fetch(`${API_BASE_URL}/api/mrs`),
          fetch(`${API_BASE_URL}/api/parties`),
          fetch(`${API_BASE_URL}/api/challans`)
        ]);
        
        let fetchedMrs = [];
        if (mrsRes.ok) {
          fetchedMrs = await mrsRes.json();
          setMrs(fetchedMrs);
        }
        if (ordersRes.ok) {
          setOrders(await ordersRes.json());
        }
        if (partiesRes.ok) setParties(await partiesRes.json());
        if (challansRes.ok) setChallans(await challansRes.json());

        // Leave MR filter at "All MRs" by default
      } catch (err) {
        console.error('Error fetching dashboard reports data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  React.useEffect(() => {
    if (!activeSubmenu) return;
    if (activeSubmenu.startsWith('reports_mr_')) {
      setActiveTab('mr_performance');
      const sub = activeSubmenu.replace('reports_mr_', '');
      if (['submitted', 'approved', 'pending', 'delivery'].includes(sub)) {
        setMrSubTab(sub);
      }
    } else if (activeSubmenu.startsWith('reports_mgmt_')) {
      setActiveTab('mgmt_dashboard');
    }
  }, [activeSubmenu]);

  const handleTabClick = (tabVal) => {
    setActiveTab(tabVal);
    if (onTabChange) {
      if (tabVal === 'mr_performance') {
        onTabChange(`reports_mr_${mrSubTab}`);
      } else {
        onTabChange('reports_mgmt_overview');
      }
    }
  };

  const handleSubtabClick = (subVal) => {
    setMrSubTab(subVal);
    if (onTabChange) {
      onTabChange(`reports_mr_${subVal}`);
    }
  };

  const handleApplyFilters = () => {
    setAppliedMr(selectedMr);
    setAppliedFromDate(fromDate);
    setAppliedToDate(toDate);
  };

  const handleResetFilters = () => {
    setSelectedMr('');
    setAppliedMr('');
    // Dynamic fallback logic
    if (orders.length > 0) {
      let minDate = null;
      let maxDate = null;
      orders.forEach(o => {
        const d = new Date(o.date);
        if (!isNaN(d.getTime())) {
          if (!minDate || d < minDate) minDate = d;
          if (!maxDate || d > maxDate) maxDate = d;
        }
      });
      if (minDate && maxDate) {
        const minStr = getLocalDateString(minDate);
        const maxStr = getLocalDateString(maxDate);
        setFromDate(minStr);
        setAppliedFromDate(minStr);
        setToDate(maxStr);
        setAppliedToDate(maxStr);
        return;
      }
    }
    setFromDate('2026-05-01');
    setAppliedFromDate('2026-05-01');
    setToDate('2026-05-20');
    setAppliedToDate('2026-05-20');
  };

  // Set default Date range dynamically based on min/max of orders in database
  React.useEffect(() => {
    if (orders.length > 0) {
      let minDate = null;
      let maxDate = null;
      
      orders.forEach(o => {
        const d = new Date(o.date);
        if (!isNaN(d.getTime())) {
          if (!minDate || d < minDate) minDate = d;
          if (!maxDate || d > maxDate) maxDate = d;
        }
      });
      
      if (minDate && maxDate) {
        const minStr = getLocalDateString(minDate);
        const maxStr = getLocalDateString(maxDate);
        
        setFromDate(minStr);
        setAppliedFromDate(minStr);
        setToDate(maxStr);
        setAppliedToDate(maxStr);
      } else {
        const end = new Date();
        const start = new Date();
        start.setDate(end.getDate() - 30);
        
        const endStr = getLocalDateString(end);
        const startStr = getLocalDateString(start);
        
        setFromDate(startStr);
        setAppliedFromDate(startStr);
        setToDate(endStr);
        setAppliedToDate(endStr);
      }
    } else {
      const end = new Date();
      const start = new Date();
      start.setDate(end.getDate() - 30);
      
      const endStr = getLocalDateString(end);
      const startStr = getLocalDateString(start);
      
      setFromDate(startStr);
      setAppliedFromDate(startStr);
      setToDate(endStr);
      setAppliedToDate(endStr);
    }
  }, [orders]);

  // Helper trend calculator
  const getTrendPercentage = (current, last) => {
    if (!last || last === 0) {
      return current > 0 ? { pct: '100%', up: true } : { pct: '0%', up: true };
    }
    const diff = current - last;
    const pct = Math.round((Math.abs(diff) / last) * 100);
    return {
      pct: `${pct}%`,
      up: diff >= 0
    };
  };

  const formatDateForDisplay = (dateStr) => {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const getCleanOrderNo = (orderNo, id) => {
    const rawVal = orderNo || '';
    if (!rawVal) return '';
    const baseVal = rawVal.includes('/') ? rawVal.split('/')[0] : rawVal;
    return baseVal;
  };

  const getOrderAllAttachments = (o) => {
    if (!o) return [];
    const list = [];

    const isValidOrderAttachment = (val) => {
      if (!val) return false;
      if (typeof val === 'string') {
        const s = val.trim();
        if (s.length < 5) return false;
        const lower = s.toLowerCase();
        if (lower === 'attached order photo' || lower === 'attached order document' || lower === 'null' || lower === 'undefined') return false;
        return true;
      }
      if (typeof val === 'object' && val !== null) {
        if (val.type === 'GST' || val.type === 'GIST' || val.isDispatchDoc) return false;
        const url = val.dataUrl || val.url || val.file;
        if (url && typeof url === 'string') {
          const lower = url.trim().toLowerCase();
          if (lower.length >= 5 && lower !== 'attached order photo' && lower !== 'attached order document' && lower !== 'null' && lower !== 'undefined') {
            return true;
          }
        }
        if (val.name && typeof val.name === 'string' && val.name.trim().length > 0) return true;
      }
      return false;
    };

    const photos = (Array.isArray(o.photos) && o.photos.length > 0 
      ? o.photos 
      : (o.photoUrl ? [o.photoUrl] : [])).filter(isValidOrderAttachment);

    const rawDocs = Array.isArray(o.documents) ? o.documents : (typeof o.documents === 'string' ? (JSON.parse(o.documents) || []) : []);
    const docs = rawDocs.filter(isValidOrderAttachment);

    const pdfPhotosCount = photos.filter(p => typeof p === 'string' && (p.startsWith('data:application/pdf') || p.toLowerCase().includes('.pdf') || p.startsWith('data:octet-stream'))).length;
    const imgPhotosCount = photos.length - pdfPhotosCount;

    let pdfIdx = 0;
    let imgIdx = 0;

    photos.forEach((p, idx) => {
      const isPdf = typeof p === 'string' && (p.startsWith('data:application/pdf') || p.toLowerCase().includes('.pdf') || p.startsWith('data:octet-stream'));
      const orderIdStr = o.dbId || (o.id ? o.id.toString().replace('SCDORD', '') : '');
      const url = (typeof p === 'string' && (p.startsWith('http://') || p.startsWith('https://'))) ? p : `${API_BASE_URL}/api/orders/${orderIdStr}/photo?index=${idx}`;
      
      let label = '';
      if (isPdf) {
        pdfIdx++;
        label = pdfPhotosCount > 1 ? `View PDF ${pdfIdx}` : `View PDF`;
      } else {
        imgIdx++;
        label = imgPhotosCount > 1 ? `View Photo ${imgIdx}` : `View Photo`;
      }
      list.push({ url, label });
    });

    const pdfDocsCount = docs.filter(d => {
      const dUrl = typeof d === 'object' && d !== null ? (d.dataUrl || d.url || '') : (d || '');
      const dName = typeof d === 'object' && d !== null ? (d.name || '') : '';
      return (typeof dUrl === 'string' && (dUrl.startsWith('data:application/pdf') || dUrl.toLowerCase().includes('.pdf'))) || dName.toLowerCase().endsWith('.pdf');
    }).length;
    const otherDocsCount = docs.length - pdfDocsCount;

    let docPdfIdx = 0;
    let docOtherIdx = 0;

    docs.forEach((d, idx) => {
      const dUrl = typeof d === 'object' && d !== null ? (d.dataUrl || d.url) : d;
      const customName = typeof d === 'object' && d !== null && d.name ? d.name.trim() : null;
      const isPdf = (typeof dUrl === 'string' && (dUrl.startsWith('data:application/pdf') || dUrl.toLowerCase().includes('.pdf'))) || (customName && customName.toLowerCase().endsWith('.pdf'));
      
      let label = '';
      if (customName) {
        label = customName.toLowerCase().startsWith('view') ? customName : `View ${customName}`;
      } else if (isPdf) {
        docPdfIdx++;
        label = pdfDocsCount > 1 ? `View PDF ${docPdfIdx}` : `View PDF`;
      } else {
        docOtherIdx++;
        label = otherDocsCount > 1 ? `View Document ${docOtherIdx}` : `View Document`;
      }

      const orderIdStr = o.dbId || (o.id ? o.id.toString().replace('SCDORD', '') : '');
      const url = (dUrl && typeof dUrl === 'string' && (dUrl.startsWith('http://') || dUrl.startsWith('https://'))) ? dUrl : `${API_BASE_URL}/api/orders/${orderIdStr}/document?index=${idx}`;
      list.push({ url, label });
    });

    return list;
  };

  const handlePrint = () => {
    const isMgmt = activeTab === 'mgmt_dashboard';
    const dataToExport = isMgmt ? mgmtFilteredOrders : subTabOrders;
    
    if (!dataToExport || dataToExport.length === 0) {
      alert('No data available to print.');
      return;
    }

    let rowsHtml = '';
    let totalAllQty = 0;
    let totalAllItems = 0;
    let totalAllAmount = 0;

    const parseJSON = (val) => {
      let arr = [];
      if (!val) return [];
      if (Array.isArray(val)) { arr = val; }
      else { try { arr = JSON.parse(val); } catch { arr = []; } }
      const categoryOrder = { 'bio': 1, 'dilution': 2, 'mt': 3, 'mother tincture': 3, 'patent': 4 };
      return [...arr].sort((a, b) => {
        const catA = (a.category || '').toLowerCase().trim();
        const catB = (b.category || '').toLowerCase().trim();
        const orderA = categoryOrder[catA] || 99;
        const orderB = categoryOrder[catB] || 99;
        if (orderA !== orderB) return orderA - orderB;
        return (a.item || a.name || '').toLowerCase().localeCompare((b.item || b.name || '').toLowerCase());
      });
    };

    dataToExport.forEach((o, idx) => {
      const itemsList = parseJSON(o.items);
      const groupsList = parseJSON(o.groups);
      const isPending = String(o.status || '').toLowerCase() === 'pending';
      const totalOrderItems = itemsList.length;
      let totalOrderQty = 0;
      if (!isPending && groupsList.length > 0) {
        totalOrderQty = groupsList.reduce((s, g) => s + (parseInt(g.count) || 0), 0);
      } else {
        totalOrderQty = itemsList.reduce((s, i) => s + (parseInt(i.qty || i.quantity) || 0), 0);
      }
      const amt = calculateOrderAmount(o);
      totalAllItems += totalOrderItems;
      totalAllQty += totalOrderQty;
      totalAllAmount += amt;
      const cleanId = getCleanOrderNo(o.orderNo, o.id);

      rowsHtml += `
        <tbody style="page-break-inside: avoid;">
          <tr>
            <td style="text-align: center; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt;">${idx + 1}</td>
            <td style="font-weight: bold; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt;">${cleanId}</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt;">${o.date} ${o.time || ''}</td>
            <td style="font-weight: bold; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt;">${o.partyName || ''}</td>
            <td style="font-weight: bold; text-transform: uppercase; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt;">${o.status || 'Pending'}</td>
            <td style="text-align: right; font-weight: bold; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt;">&#8377; ${amt.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt;">${o.mrName || '--'}</td>
          </tr>
          <tr>
            <td colspan="7" style="border: 1px solid #cbd5e1; padding: 10px 15px 14px 40px; background-color: #fcfcfc;">
      `;

      if (itemsList.length > 0) {
        rowsHtml += `
          <div style="margin-bottom: 8px;">
            <div style="font-size: 8pt; font-weight: 800; color: #475569; text-transform: uppercase; margin-bottom: 4px;">Items List:</div>
            <table style="width: 100%; border-collapse: collapse; font-size: 8pt; text-align: left;">
              <thead>
                <tr style="background-color: #f8fafc; border-bottom: 1px solid #cbd5e1;">
                  <th style="padding: 4px 6px; font-weight: bold; width: 30px; border: 1px solid #cbd5e1;">Sl.</th>
                  <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Category</th>
                  <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Item Name</th>
                  <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Packing</th>
                  <th style="padding: 4px 6px; text-align: center; width: 50px; border: 1px solid #cbd5e1;">Qty</th>
                  <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Remarks</th>
                </tr>
              </thead>
              <tbody>
                ${itemsList.map((item, iIdx) => `
                  <tr>
                    <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${iIdx + 1}</td>
                    <td style="padding: 4px 6px; font-weight: 600; color: #475569; border: 1px solid #e2e8f0;">${item.category || '--'}</td>
                    <td style="padding: 4px 6px; font-weight: bold; border: 1px solid #e2e8f0;">${item.item || item.name || '--'}</td>
                    <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${item.packingSize || item.packing || '--'}</td>
                    <td style="padding: 4px 6px; text-align: center; font-weight: bold; border: 1px solid #e2e8f0;">${item.qty || item.quantity || 0}</td>
                    <td style="padding: 4px 6px; color: #64748b; border: 1px solid #e2e8f0;">${item.remarks || '--'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `;
      }

      if (!isPending && groupsList.length > 0) {
        rowsHtml += `
          <div>
            <div style="font-size: 8pt; font-weight: 800; color: #475569; text-transform: uppercase; margin: 6px 0 4px 0;">Group Packaging:</div>
            <table style="width: 100%; border-collapse: collapse; font-size: 8pt; text-align: left;">
              <thead>
                <tr style="background-color: #f8fafc; border-bottom: 1px solid #cbd5e1;">
                  <th style="padding: 4px 6px; font-weight: bold; width: 30px; border: 1px solid #cbd5e1;">Sl.</th>
                  <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Group Name</th>
                  <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Packing Size</th>
                  <th style="padding: 4px 6px; font-weight: bold; text-align: center; width: 50px; border: 1px solid #cbd5e1;">Qty</th>
                  <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Remarks</th>
                </tr>
              </thead>
              <tbody>
                ${groupsList.map((grp, gIdx) => {
                  const gName = grp.name === 'D' ? 'D - DILUTION' : grp.name === 'M' ? 'M - MOTHER TINCTURE' : grp.name === 'B' ? 'B - BIOCHEMIC' : grp.name === 'DD' ? 'DD - 3 DILUTION' : (grp.name || '--');
                  return `
                    <tr>
                      <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${gIdx + 1}</td>
                      <td style="padding: 4px 6px; font-weight: 700; border: 1px solid #e2e8f0;">${gName}</td>
                      <td style="padding: 4px 6px; font-weight: bold; border: 1px solid #e2e8f0;">${grp.size || '--'}</td>
                      <td style="padding: 4px 6px; text-align: center; font-weight: bold; border: 1px solid #e2e8f0;">${grp.count || 0}</td>
                      <td style="padding: 4px 6px; color: #64748b; border: 1px solid #e2e8f0;">${grp.remarks || '--'}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `;
      }

      const allAttachments = getOrderAllAttachments(o);
      if (allAttachments.length > 0) {
        rowsHtml += `
          <div style="margin-top: 8px;">
            <div style="font-size: 8pt; font-weight: 800; color: #475569; text-transform: uppercase; margin-bottom: 4px;">Attachments (${allAttachments.length}):</div>
            <div style="font-size: 8pt;">
              ${allAttachments.map((att) => `
                <a href="${att.url}" target="_blank" style="color: #0d47a1; font-weight: bold; text-decoration: underline; margin-right: 12px; display: inline-block;">
                  📎 ${att.label}
                </a>
              `).join('')}
            </div>
          </div>
        `;
      }

      rowsHtml += `
            </td>
          </tr>
        </tbody>
      `;
    });

    const reportTitle = isMgmt ? 'Management Dashboard Summary Report' : 'Sales Representative Performance Report';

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
        <title>Sales Report - ${appliedFromDate} to ${appliedToDate}</title>
        <style>
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; color-adjust: exact !important; }
          body { font-family: 'Segoe UI', Calibri, Arial, sans-serif; margin: 0; padding: 20px; color: #1e293b; }
          table { border-collapse: collapse; }
          @media print {
            body { padding: 5px; }
            @page { size: A4; margin: 12mm 10mm; }
          }
        </style>
      </head>
      <body>
        <div style="display: flex; align-items: flex-start; gap: 15px; margin-bottom: 20px;">
          <img src="${window.location.origin}/src/assets/dr.scdebs-logo.png" alt="Logo" style="height: 48px; width: auto;" />
          <div>
            <div style="font-size: 13.5px; font-weight: bold; color: #000000; margin: 0;">Dr S C Deb Homoeo Research Laboratory Pvt. Ltd.</div>
            <div style="font-size: 9.5px; color: #444444; margin: 0; font-weight: 500; line-height: 1.4;">59, Old Jessore Road, Ganga Nagar, Kolkata, West Bengal - 700132.</div>
          </div>
        </div>

        <div style="font-size: 13pt; font-weight: 800; text-align: center; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 1px; color: #1e293b; border-bottom: 2px solid #0f172a; padding-bottom: 5px;">${reportTitle}</div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8pt; font-weight: 700; color: #475569; background-color: #f8fafc; text-transform: uppercase; width: 18%;">Report Period</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt; font-weight: 600;">${appliedFromDate} to ${appliedToDate}</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8pt; font-weight: 700; color: #475569; background-color: #f8fafc; text-transform: uppercase; width: 18%;">Report Type</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt; font-weight: 600;">${isMgmt ? 'Management Summary' : 'MR Performance'}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8pt; font-weight: 700; color: #475569; background-color: #f8fafc; text-transform: uppercase;">Representative</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt; font-weight: bold; color: #1e293b;" colspan="3">${isMgmt ? 'All Medical Representatives' : (appliedMr || 'All Medical Representatives')}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8pt; font-weight: 700; color: #475569; background-color: #f8fafc; text-transform: uppercase;">Generated On</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt; font-weight: 600;" colspan="3">${new Date().toLocaleString('en-GB')}</td>
          </tr>
        </table>

        <div style="font-size: 10pt; font-weight: 800; color: #1e293b; text-transform: uppercase; letter-spacing: 0.5px; margin: 20px 0 8px 0; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 3px;">Sales Orders Summary</div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <thead>
            <tr>
              <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569; text-align: center; width: 40px;">Sl.</th>
              <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569;">Order ID</th>
              <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569;">Order Date</th>
              <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569;">Party Name</th>
              <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569;">Status</th>
              <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569; text-align: right; width: 100px;">Amount</th>
              <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569;">Sales Representative</th>
            </tr>
          </thead>
          ${rowsHtml}
        </table>

        <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
          <tr>
            <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 10pt; font-weight: bold; background-color: #f8fafc;">Total Orders: ${dataToExport.length}</td>
            <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 10pt; font-weight: bold; background-color: #f8fafc;">Total Items: ${totalAllItems}</td>
            <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 10pt; font-weight: bold; background-color: #f8fafc;">Total Qty: ${totalAllQty}</td>
            <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 10pt; font-weight: bold; background-color: #f8fafc; text-align: right;">Grand Total: &#8377; ${totalAllAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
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

  const handleDownloadPDF = () => {
    const isMgmt = activeTab === 'mgmt_dashboard';
    const dataToExport = isMgmt ? mgmtFilteredOrders : subTabOrders;
    
    if (!dataToExport || dataToExport.length === 0) {
      alert('No data available to download PDF.');
      return;
    }

    let rowsHtml = '';
    let totalAllQty = 0;
    let totalAllItems = 0;
    let totalAllAmount = 0;

    const parseJSON = (val) => {
      let arr = [];
      if (!val) return [];
      if (Array.isArray(val)) { arr = val; }
      else { try { arr = JSON.parse(val); } catch { arr = []; } }
      const categoryOrder = { 'bio': 1, 'dilution': 2, 'mt': 3, 'mother tincture': 3, 'patent': 4 };
      return [...arr].sort((a, b) => {
        const catA = (a.category || '').toLowerCase().trim();
        const catB = (b.category || '').toLowerCase().trim();
        const orderA = categoryOrder[catA] || 99;
        const orderB = categoryOrder[catB] || 99;
        if (orderA !== orderB) return orderA - orderB;
        return (a.item || a.name || '').toLowerCase().localeCompare((b.item || b.name || '').toLowerCase());
      });
    };

    dataToExport.forEach((o, idx) => {
      const itemsList = parseJSON(o.items);
      const groupsList = parseJSON(o.groups);
      const isPending = String(o.status || '').toLowerCase() === 'pending';
      const totalOrderItems = itemsList.length;
      let totalOrderQty = 0;
      if (!isPending && groupsList.length > 0) {
        totalOrderQty = groupsList.reduce((s, g) => s + (parseInt(g.count) || 0), 0);
      } else {
        totalOrderQty = itemsList.reduce((s, i) => s + (parseInt(i.qty || i.quantity) || 0), 0);
      }
      const amt = calculateOrderAmount(o);
      totalAllItems += totalOrderItems;
      totalAllQty += totalOrderQty;
      totalAllAmount += amt;
      const cleanId = getCleanOrderNo(o.orderNo, o.id);

      rowsHtml += `
        <tbody style="page-break-inside: avoid;">
          <tr>
            <td style="text-align: center; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt;">${idx + 1}</td>
            <td style="font-weight: bold; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt;">${cleanId}</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt;">${o.date} ${o.time || ''}</td>
            <td style="font-weight: bold; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt;">${o.partyName || ''}</td>
            <td style="font-weight: bold; text-transform: uppercase; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt;">${o.status || 'Pending'}</td>
            <td style="text-align: right; font-weight: bold; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt;">&#8377; ${amt.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt;">${o.mrName || '--'}</td>
          </tr>
          <tr>
            <td colspan="7" style="border: 1px solid #cbd5e1; padding: 10px 15px 14px 40px; background-color: #fcfcfc;">
      `;

      if (itemsList.length > 0) {
        rowsHtml += `
          <div style="margin-bottom: 8px;">
            <div style="font-size: 8pt; font-weight: 800; color: #475569; text-transform: uppercase; margin-bottom: 4px;">Items List:</div>
            <table style="width: 100%; border-collapse: collapse; font-size: 8pt; text-align: left;">
              <thead>
                <tr style="background-color: #f8fafc; border-bottom: 1px solid #cbd5e1;">
                  <th style="padding: 4px 6px; font-weight: bold; width: 30px; border: 1px solid #cbd5e1;">Sl.</th>
                  <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Category</th>
                  <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Item Name</th>
                  <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Packing</th>
                  <th style="padding: 4px 6px; font-weight: bold; text-align: center; width: 50px; border: 1px solid #cbd5e1;">Qty</th>
                  <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Remarks</th>
                </tr>
              </thead>
              <tbody>
                ${itemsList.map((item, iIdx) => `
                  <tr>
                    <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${iIdx + 1}</td>
                    <td style="padding: 4px 6px; font-weight: 600; color: #475569; border: 1px solid #e2e8f0;">${item.category || '--'}</td>
                    <td style="padding: 4px 6px; font-weight: bold; border: 1px solid #e2e8f0;">${item.item || item.name || '--'}</td>
                    <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${item.packingSize || item.packing || '--'}</td>
                    <td style="padding: 4px 6px; text-align: center; font-weight: bold; border: 1px solid #e2e8f0;">${item.qty || item.quantity || 0}</td>
                    <td style="padding: 4px 6px; color: #64748b; border: 1px solid #e2e8f0;">${item.remarks || '--'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `;
      }

      if (!isPending && groupsList.length > 0) {
        rowsHtml += `
          <div>
            <div style="font-size: 8pt; font-weight: 800; color: #475569; text-transform: uppercase; margin: 6px 0 4px 0;">Group Packaging:</div>
            <table style="width: 100%; border-collapse: collapse; font-size: 8pt; text-align: left;">
              <thead>
                <tr style="background-color: #f8fafc; border-bottom: 1px solid #cbd5e1;">
                  <th style="padding: 4px 6px; font-weight: bold; width: 30px; border: 1px solid #cbd5e1;">Sl.</th>
                  <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Group Name</th>
                  <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Packing Size</th>
                  <th style="padding: 4px 6px; font-weight: bold; text-align: center; width: 50px; border: 1px solid #cbd5e1;">Qty</th>
                  <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1;">Remarks</th>
                </tr>
              </thead>
              <tbody>
                ${groupsList.map((grp, gIdx) => {
                  const gName = grp.name === 'D' ? 'D - DILUTION' : grp.name === 'M' ? 'M - MOTHER TINCTURE' : grp.name === 'B' ? 'B - BIOCHEMIC' : grp.name === 'DD' ? 'DD - 3 DILUTION' : (grp.name || '--');
                  return `
                    <tr>
                      <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${gIdx + 1}</td>
                      <td style="padding: 4px 6px; font-weight: 700; border: 1px solid #e2e8f0;">${gName}</td>
                      <td style="padding: 4px 6px; font-weight: bold; border: 1px solid #e2e8f0;">${grp.size || '--'}</td>
                      <td style="padding: 4px 6px; text-align: center; font-weight: bold; border: 1px solid #e2e8f0;">${grp.count || 0}</td>
                      <td style="padding: 4px 6px; color: #64748b; border: 1px solid #e2e8f0;">${grp.remarks || '--'}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `;
      }

      const allAttachments = getOrderAllAttachments(o);
      if (allAttachments.length > 0) {
        rowsHtml += `
          <div style="margin-top: 8px;">
            <div style="font-size: 8pt; font-weight: 800; color: #475569; text-transform: uppercase; margin-bottom: 4px;">Attachments (${allAttachments.length}):</div>
            <div style="font-size: 8pt;">
              ${allAttachments.map((att) => `
                <a href="${att.url}" target="_blank" style="color: #0d47a1; font-weight: bold; text-decoration: underline; margin-right: 12px; display: inline-block;">
                  📎 ${att.label}
                </a>
              `).join('')}
            </div>
          </div>
        `;
      }

      rowsHtml += `
            </td>
          </tr>
        </tbody>
      `;
    });

    const reportTitle = isMgmt ? 'Management Dashboard Summary Report' : 'Sales Representative Performance Report';
    const filename = `Sales_Report_${appliedFromDate}_to_${appliedToDate}.pdf`;

    const element = document.createElement('div');
    element.innerHTML = `
      <div style="width: 720px; font-family: 'Segoe UI', Calibri, Arial, sans-serif; color: #1e293b; padding: 10px; box-sizing: border-box;">
        <div style="display: flex; align-items: flex-start; gap: 15px; margin-bottom: 20px;">
          <img src="${window.location.origin}/src/assets/dr.scdebs-logo.png" alt="Logo" style="height: 48px; width: auto;" />
          <div>
            <div style="font-size: 13.5px; font-weight: bold; color: #000000; margin: 0;">Dr S C Deb Homoeo Research Laboratory Pvt. Ltd.</div>
            <div style="font-size: 9.5px; color: #444444; margin: 0; font-weight: 500; line-height: 1.4;">59, Old Jessore Road, Ganga Nagar, Kolkata, West Bengal - 700132.</div>
          </div>
        </div>

        <div style="font-size: 13pt; font-weight: 800; text-align: center; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 1px; color: #1e293b; border-bottom: 2px solid #0f172a; padding-bottom: 5px;">${reportTitle}</div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8pt; font-weight: 700; color: #475569; background-color: #f8fafc; text-transform: uppercase; width: 18%;">Report Period</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt; font-weight: 600;">${appliedFromDate} to ${appliedToDate}</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8pt; font-weight: 700; color: #475569; background-color: #f8fafc; text-transform: uppercase; width: 18%;">Report Type</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt; font-weight: 600;">${isMgmt ? 'Management Summary' : 'MR Performance'}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8pt; font-weight: 700; color: #475569; background-color: #f8fafc; text-transform: uppercase;">Representative</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt; font-weight: bold; color: #1e293b;" colspan="3">${isMgmt ? 'All Medical Representatives' : (appliedMr || 'All Medical Representatives')}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8pt; font-weight: 700; color: #475569; background-color: #f8fafc; text-transform: uppercase;">Generated On</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt; font-weight: 600;" colspan="3">${new Date().toLocaleString('en-GB')}</td>
          </tr>
        </table>

        <div style="font-size: 10pt; font-weight: 800; color: #1e293b; text-transform: uppercase; letter-spacing: 0.5px; margin: 20px 0 8px 0; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 3px;">Sales Orders Summary</div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <thead>
            <tr>
              <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569; text-align: center; width: 40px;">Sl.</th>
              <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569;">Order ID</th>
              <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569;">Order Date</th>
              <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569;">Party Name</th>
              <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569;">Status</th>
              <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569; text-align: right; width: 100px;">Amount</th>
              <th style="background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569;">Sales Representative</th>
            </tr>
          </thead>
          ${rowsHtml}
        </table>

        <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
          <tr>
            <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 10pt; font-weight: bold; background-color: #f8fafc;">Total Orders: ${dataToExport.length}</td>
            <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 10pt; font-weight: bold; background-color: #f8fafc;">Total Items: ${totalAllItems}</td>
            <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 10pt; font-weight: bold; background-color: #f8fafc;">Total Qty: ${totalAllQty}</td>
            <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 10pt; font-weight: bold; background-color: #f8fafc; text-align: right;">Grand Total: &#8377; ${totalAllAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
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

  const handleExportExcel = () => {
    const isMgmt = activeTab === 'mgmt_dashboard';
    const dataToExport = isMgmt ? mgmtFilteredOrders : subTabOrders;
    
    if (!dataToExport || dataToExport.length === 0) {
      alert('No order data available to export.');
      return;
    }

    let rowsHtml = '';
    let totalAllQty = 0;
    let totalAllItems = 0;

    const parseJSON = (val) => {
      let arr = [];
      if (!val) return [];
      if (Array.isArray(val)) {
        arr = val;
      } else {
        try {
          arr = JSON.parse(val);
        } catch {
          arr = [];
        }
      }
      const categoryOrder = { 'bio': 1, 'dilution': 2, 'mt': 3, 'mother tincture': 3, 'patent': 4 };
      return [...arr].sort((a, b) => {
        const catA = (a.category || '').toLowerCase().trim();
        const catB = (b.category || '').toLowerCase().trim();
        const orderA = categoryOrder[catA] || 99;
        const orderB = categoryOrder[catB] || 99;
        if (orderA !== orderB) return orderA - orderB;
        const nameA = (a.item || a.name || a.itemName || '').toLowerCase();
        const nameB = (b.item || b.name || b.itemName || '').toLowerCase();
        return nameA.localeCompare(nameB);
      });
    };

    dataToExport.forEach((o) => {
      const itemsList = parseJSON(o.items);
      const groupsList = parseJSON(o.groups);
      const isPending = String(o.status || '').toLowerCase() === 'pending';

      const totalOrderItems = itemsList.length;
      
      let totalOrderQty = 0;
      if (!isPending && groupsList.length > 0) {
        totalOrderQty = groupsList.reduce((s, g) => s + (parseInt(g.count) || 0), 0);
      } else {
        totalOrderQty = itemsList.reduce((s, i) => s + (parseInt(i.qty || i.quantity) || 0), 0);
      }
      
      totalAllItems += totalOrderItems;
      totalAllQty += totalOrderQty;

      // Order Meta Row
      const dispOrderNo = getCleanOrderNo(o.orderNo, o.id);
      rowsHtml += `
        <tr style="height: 28px;">
          <td colspan="2" style="background-color: #e2e8f0; font-weight: bold; border: 1px solid #cbd5e1; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">ORDER NO: ${dispOrderNo}</td>
          <td colspan="2" style="background-color: #f1f5f9; border: 1px solid #cbd5e1; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Date: ${o.date} ${o.time || ''}</td>
          <td colspan="2" style="background-color: #f1f5f9; border: 1px solid #cbd5e1; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Status: ${o.status || 'Pending'}</td>
          <td colspan="2" style="background-color: #f1f5f9; border: 1px solid #cbd5e1; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Party Name: ${o.partyName || ''}</td>
          <td colspan="2" style="background-color: #f1f5f9; border: 1px solid #cbd5e1; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Sales Rep: ${o.mrName || '--'}</td>
        </tr>
      `;

      const allAttachments = getOrderAllAttachments(o);
      if (allAttachments.length > 0) {
        let linksHtml = '';
        allAttachments.forEach((att) => {
          linksHtml += `
            <a href="${att.url}" target="_blank" style="color: #0d47a1; font-weight: bold; font-family: 'Segoe UI', Arial, sans-serif; text-decoration: underline; font-size: 9.5pt; margin-right: 15px;">${att.label}</a>
          `;
        });

        rowsHtml += `
          <tr style="height: 30px;">
            <td colspan="2" style="background-color: #f8fafc; border: 1px solid #cbd5e1; font-weight: bold; color: #475569; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px; vertical-align: middle;">Attachment Links (${allAttachments.length}):</td>
            <td colspan="8" style="background-color: #ffffff; border: 1px solid #cbd5e1; padding: 6px; text-align: left; vertical-align: middle;">
              ${linksHtml}
            </td>
          </tr>
        `;
      }

      /*
      // Item Headers
      rowsHtml += `
        <tr style="height: 26px; background-color: #0d47a1; color: #ffffff; font-weight: bold; text-align: left;">
          <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Sl.</th>
          <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">Category</th>
          <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">Item Name</th>
          <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Packing Size</th>
          <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif; text-align: center;">Qty</th>
          <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;" colspan="3">Remarks</th>
        </tr>
      `;

      // Add items
      itemsList.forEach((item, idx) => {
        rowsHtml += `
          <tr style="height: 24px; background-color: #ffffff;">
            <td style="border: 1px solid #e2e8f0; padding: 5px; text-align: center; font-family: 'Segoe UI', Arial, sans-serif;">${idx + 1}</td>
            <td style="border: 1px solid #e2e8f0; padding: 5px; font-weight: 700; color: #475569; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">${item.category || "--"}</td>
            <td style="border: 1px solid #e2e8f0; padding: 5px; font-weight: 800; color: #0f172a; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">${item.item || item.name || "--"}</td>
            <td style="border: 1px solid #e2e8f0; padding: 5px; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif;">${item.packingSize || item.packing || "--"}</td>
            <td style="border: 1px solid #e2e8f0; padding: 5px; text-align: center; font-weight: bold; color: #d32f2f; font-family: 'Segoe UI', Arial, sans-serif;">${item.qty || item.quantity || 0}</td>
            <td style="border: 1px solid #e2e8f0; padding: 5px; color: #64748b; font-family: 'Segoe UI', Arial, sans-serif;" colspan="3">${item.remarks || "--"}</td>
          </tr>
        `;
      });
      */

      // Group packaging list (only if not pending)
      if (!isPending && groupsList.length > 0) {
        rowsHtml += `
          <tr style="height: 26px; background-color: #16a34a; color: #ffffff; font-weight: bold; text-align: left;">
            <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Sl.</th>
            <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">Group Name</th>
            <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">Packing Size</th>
            <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif; text-align: center;">Qty</th>
            <th style="border: 1px solid #475569; padding: 6px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;" colspan="4">Remarks</th>
          </tr>
        `;

        groupsList.forEach((grp, gIdx) => {
          const gName = grp.name === 'D' ? 'D - DILUTION' : grp.name === 'M' ? 'M - MOTHER TINCTURE' : grp.name === 'B' ? 'B - BIOCHEMIC' : grp.name === 'DD' ? 'DD - 3 DILUTION' : grp.name;
          rowsHtml += `
            <tr style="height: 24px; background-color: #ffffff;">
              <td style="border: 1px solid #e2e8f0; padding: 5px; text-align: center; font-family: 'Segoe UI', Arial, sans-serif;">${gIdx + 1}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; font-weight: 700; color: #475569; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">${gName}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; font-weight: 800; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">${grp.size || "--"}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; text-align: center; font-weight: bold; color: #d32f2f; font-family: 'Segoe UI', Arial, sans-serif;">${grp.count || 0}</td>
              <td style="border: 1px solid #e2e8f0; padding: 5px; color: #64748b; font-family: 'Segoe UI', Arial, sans-serif;" colspan="4">${grp.remarks || "--"}</td>
            </tr>
          `;
        });
      }

      // Order Summary Row
      rowsHtml += `
        <tr style="height: 26px; background-color: #f8fafc; font-weight: bold;">
          <td style="border: 1px solid #cbd5e1; padding: 5px; color: #0f172a; font-family: 'Segoe UI', Arial, sans-serif;">SUMMARY:</td>
          <td style="border: 1px solid #cbd5e1; padding: 5px; color: #475569; font-family: 'Segoe UI', Arial, sans-serif;" colspan="4">Total Items in Order: ${totalOrderItems}</td>
          <td style="border: 1px solid #cbd5e1; padding: 5px; text-align: center; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif;" colspan="5">Total Order Quantity: ${totalOrderQty}</td>
        </tr>
        <tr style="height: 15px;"><td colspan="10" style="border: none;"></td></tr>
      `;
    });

    // Grand Totals Banner
    const grandTotalsHtml = `
      <tr style="height: 28px; background-color: #ecfdf5; font-weight: bold;">
        <td style="border: 2px solid #10b981; padding: 6px; color: #065f46; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">GRAND TOTALS:</td>
        <td style="border: 2px solid #10b981; padding: 6px; color: #065f46; font-family: 'Segoe UI', Arial, sans-serif;" colspan="3">Total Orders: ${dataToExport.length}</td>
        <td style="border: 2px solid #10b981; padding: 6px; color: #065f46; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">Total Items: ${totalAllItems}</td>
        <td style="border: 2px solid #10b981; padding: 6px; text-align: center; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif;" colspan="3">Grand Total Quantity: ${totalAllQty}</td>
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
                <x:Name>${isMgmt ? 'Management Report' : 'MR Report'}</x:Name>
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
              DR S C DEB HOMOEO LABORATORY PVT. LTD. - ${isMgmt ? 'MANAGEMENT DASHBOARD' : 'MR PERFORMANCE'} REPORT
            </td>
          </tr>
          <tr style="height: 20px;">
            <td colspan="10" style="font-size: 9.5pt; text-align: center; color: #64748b; border: none; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif;">
              Report Range: ${appliedFromDate} to ${appliedToDate} | Generated On: ${new Date().toLocaleString('en-GB')}
            </td>
          </tr>
          <tr style="height: 20px;"><td colspan="10" style="border: none;"></td></tr>
          
          ${rowsHtml}
          ${grandTotalsHtml}
        </table>
      </body>
      </html>
    `;

    const blob = new Blob([htmlTemplate], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const prefix = isMgmt ? 'Management_Report' : `MR_Report_${(appliedMr || 'All_MRs').replace(/[^a-zA-Z0-9]/g, '_')}`;
    const filename = `${prefix}_${appliedFromDate}_to_${appliedToDate}.xls`;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // --- DYNAMIC MR PERFORMANCE DATA CALCULATIONS ---
  const getFilteredOrders = () => {
    let mrCode = '';
    const match = appliedMr.match(/\(([^)]+)\)/);
    if (match) {
      mrCode = match[1];
    }
    
    return orders.filter(order => {
      if (mrCode && order.mrCode !== mrCode) {
        return false;
      }
      const dateObj = new Date(order.date);
      if (isNaN(dateObj.getTime())) return true;
      const ymd = getLocalDateString(dateObj);
      return ymd >= appliedFromDate && ymd <= appliedToDate;
    });
  };

  const filteredOrders = getFilteredOrders();

  // Auto-focus selectedState based on available orders
  React.useEffect(() => {
    if (filteredOrders.length > 0) {
      const firstOrder = filteredOrders[0];
      const party = parties.find(p => p.name === firstOrder.partyName);
      if (party) {
        const partyState = getPartyState(party);
        if (partyState && INDIA_STATES[partyState]) {
          setSelectedState(partyState);
        }
      }
    }
  }, [filteredOrders, parties]);

  // Prev Period Calculations
  const getPrevPeriodOrders = () => {
    let mrCode = '';
    const match = appliedMr.match(/\(([^)]+)\)/);
    if (match) {
      mrCode = match[1];
    }

    const start = new Date(appliedFromDate);
    const end = new Date(appliedToDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    const prevEnd = new Date(start);
    prevEnd.setDate(prevEnd.getDate() - 1);
    const prevStart = new Date(prevEnd);
    prevStart.setDate(prevStart.getDate() - (diffDays - 1));

    const prevYmdStart = getLocalDateString(prevStart);
    const prevYmdEnd = getLocalDateString(prevEnd);

    return orders.filter(order => {
      if (mrCode && order.mrCode !== mrCode) return false;
      const dateObj = new Date(order.date);
      if (isNaN(dateObj.getTime())) return false;
      const ymd = getLocalDateString(dateObj);
      return ymd >= prevYmdStart && ymd <= prevYmdEnd;
    });
  };

  const prevPeriodOrders = getPrevPeriodOrders();
  
  // MR Performance counts
  const submittedCount = filteredOrders.length;
  const pendingCount = filteredOrders.filter(o => o.status === 'Pending').length;
  const approvedCount = filteredOrders.filter(o => o.status === 'Approved').length;
  const dispatchedCount = filteredOrders.filter(o => o.status === 'Dispatched from Lab').length;
  const deliveredCount = filteredOrders.filter(o => o.status === 'Dispatched from Company').length;
  const cancelledCount = filteredOrders.filter(o => o.status === 'Cancelled').length;

  const prevSubmitted = prevPeriodOrders.length;
  const prevPending = prevPeriodOrders.filter(o => o.status === 'Pending').length;
  const prevApproved = prevPeriodOrders.filter(o => o.status === 'Approved').length;
  const prevDispatched = prevPeriodOrders.filter(o => o.status === 'Dispatched from Lab').length;
  const prevDelivered = prevPeriodOrders.filter(o => o.status === 'Dispatched from Company').length;
  const prevCancelled = prevPeriodOrders.filter(o => o.status === 'Cancelled').length;

  const trendSubmitted = getTrendPercentage(submittedCount, prevSubmitted);
  const trendPending = getTrendPercentage(pendingCount, prevPending);
  const trendApproved = getTrendPercentage(approvedCount, prevApproved);
  const trendDispatched = getTrendPercentage(dispatchedCount, prevDispatched);
  const trendDelivered = getTrendPercentage(deliveredCount, prevDelivered);
  const trendCancelled = getTrendPercentage(cancelledCount, prevCancelled);

  // MR Trend Analysis Line Chart Data
  const getTrendChartData = () => {
    const dayMap = {};
    const start = new Date(appliedFromDate);
    const end = new Date(appliedToDate);
    
    // Continuous days in the date range
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const dateLabel = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
      dayMap[dateLabel] = { 
        date: dateLabel, 
        submitted: 0, 
        pending: 0, 
        approved: 0, 
        dispatched: 0, 
        delivered: 0, 
        cancelled: 0 
      };
    }
    
    filteredOrders.forEach(order => {
      const orderDateObj = new Date(order.date);
      if (isNaN(orderDateObj.getTime())) return;
      const dateLabel = orderDateObj.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
      if (dayMap[dateLabel]) {
        dayMap[dateLabel].submitted += 1;
        if (order.status === 'Pending') dayMap[dateLabel].pending += 1;
        else if (order.status === 'Approved') dayMap[dateLabel].approved += 1;
        else if (order.status === 'Dispatched from Lab') dayMap[dateLabel].dispatched += 1;
        else if (order.status === 'Dispatched from Company') dayMap[dateLabel].delivered += 1;
        else if (order.status === 'Cancelled') dayMap[dateLabel].cancelled += 1;
      }
    });
    
    return Object.values(dayMap);
  };

  const trendChartData = getTrendChartData();

  // MR Order Status Distribution
  const statusPieData = [
    { name: 'Pending', val: pendingCount, color: '#ea580c' },
    { name: 'Approved', val: approvedCount, color: '#16a34a' },
    { name: 'Dispatched from Lab', val: dispatchedCount, color: '#0d47a1' },
    { name: 'Dispatched from Company', val: deliveredCount, color: '#8b5cf6' },
    { name: 'Cancelled', val: cancelledCount, color: '#dc2626' }
  ].filter(item => item.val > 0);

  const totalStatusVal = pendingCount + approvedCount + dispatchedCount + deliveredCount + cancelledCount;

  // MR Top Parties
  const getTopParties = () => {
    const partyCounts = {};
    filteredOrders.forEach(o => {
      if (o.partyName) {
        partyCounts[o.partyName] = (partyCounts[o.partyName] || 0) + 1;
      }
    });
    return Object.entries(partyCounts)
      .map(([name, count]) => ({ name, count: String(count).padStart(2, '0') }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  };

  const topParties = getTopParties();

  // MR Table Details Subtab Filter
  const getSubTabOrders = () => {
    switch (mrSubTab) {
      case 'approved':
        return filteredOrders.filter(o => o.status === 'Approved');
      case 'dispatched':
        return filteredOrders.filter(o => o.status === 'Dispatched from Lab');
      case 'cancelled':
        return filteredOrders.filter(o => o.status === 'Cancelled');
      case 'pending':
        return filteredOrders.filter(o => o.status === 'Pending');
      case 'delivery':
        return filteredOrders.filter(o => o.status === 'Dispatched from Company');
      case 'submitted':
      default:
        return filteredOrders;
    }
  };

  const getSubTabTitle = () => {
    switch (mrSubTab) {
      case 'approved': return 'Orders Approved (Details)';
      case 'dispatched': return 'Dispatched from Lab Orders (Details)';
      case 'cancelled': return 'Cancelled Orders (Details)';
      case 'pending': return 'Pending Orders (Details)';
      case 'delivery': return 'Dispatched from Company Orders (Details)';
      case 'submitted':
      default:
        return 'Orders Submitted (Details)';
    }
  };

  const subTabOrders = getSubTabOrders();

  const getStatusColorAndBg = (status) => {
    switch (status) {
      case 'Pending':
        return { color: '#ea580c', bg: 'rgba(234,88,12,0.08)' };
      case 'Approved':
        return { color: '#16a34a', bg: 'rgba(22,163,74,0.08)' };
      case 'Dispatched from Lab':
        return { color: '#0284c7', bg: 'rgba(2,132,199,0.08)' };
      case 'Dispatched from Company':
        return { color: '#8b5cf6', bg: 'rgba(139,92,246,0.08)' };
      case 'Cancelled':
      default:
        return { color: '#dc2626', bg: 'rgba(220,38,38,0.08)' };
    }
  };

  const calculateOrderAmount = (order) => {
    let total = 0;
    if (Array.isArray(order.items)) {
      order.items.forEach(item => {
        if (item.rate && item.qty) {
          total += (parseFloat(item.rate) * parseInt(item.qty)) || 0;
        } else if (item.quantity) {
          total += parseInt(item.quantity) * 120;
        }
      });
    }
    return total;
  };

  // MR Territory Analysis
  const getMrTerritoryData = () => {
    const territoryMap = {};
    filteredOrders.forEach(o => {
      const party = parties.find(p => p.name === o.partyName);
      if (party) {
        const partyState = getPartyState(party);
        if (partyState === selectedState) {
          const area = party.area || 'Other';
          territoryMap[area] = (territoryMap[area] || 0) + 1;
        }
      }
    });
    const total = Object.values(territoryMap).reduce((a, b) => a + b, 0);
    return Object.entries(territoryMap)
      .map(([t, o]) => ({
        t,
        o,
        p: total > 0 ? `${((o / total) * 100).toFixed(1)}%` : '0%',
        c: '#2563eb'
      }))
      .sort((a, b) => b.o - a.o);
  };

  const mrTerritoryData = getMrTerritoryData();

  // Helper to fetch order count for a specific district name
  const getDistrictCountMr = (distName) => {
    if (!distName) return 0;
    return mrTerritoryData.find(t => t.t.toLowerCase() === distName.toLowerCase())?.o || 0;
  };

  // MR Day-wise Bar Chart
  const getMrDayWiseBarData = () => {
    const dayMap = {};
    const end = new Date(appliedToDate);
    const start = new Date(end);
    start.setDate(start.getDate() - 6); // Last 7 days of range
    
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const dateLabel = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
      dayMap[dateLabel] = { name: dateLabel, val: 0 };
    }
    
    filteredOrders.forEach(order => {
      const orderDateObj = new Date(order.date);
      if (isNaN(orderDateObj.getTime())) return;
      const dateLabel = orderDateObj.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
      if (dayMap[dateLabel]) {
        dayMap[dateLabel].val += 1;
      }
    });
    
    return Object.values(dayMap);
  };

  const mrDayWiseBarData = getMrDayWiseBarData();


  // --- DYNAMIC MANAGEMENT DASHBOARD DATA CALCULATIONS ---
  const getMgmtFilteredOrders = () => {
    return orders.filter(order => {
      const dateObj = new Date(order.date);
      if (isNaN(dateObj.getTime())) return true;
      const ymd = getLocalDateString(dateObj);
      return ymd >= appliedFromDate && ymd <= appliedToDate;
    });
  };

  const mgmtFilteredOrders = getMgmtFilteredOrders();

  const mgmtTotalOrders = mgmtFilteredOrders.length;
  const mgmtPendingOrders = mgmtFilteredOrders.filter(o => o.status === 'Pending').length;
  const mgmtDeliveredOrders = mgmtFilteredOrders.filter(o => o.status === 'Dispatched from Company').length;
  const mgmtCancelledOrders = mgmtFilteredOrders.filter(o => o.status === 'Cancelled').length;
  const mgmtApprovedOrders = mgmtFilteredOrders.filter(o => o.status === 'Approved').length;
  const mgmtDispatchedOrders = mgmtFilteredOrders.filter(o => o.status === 'Dispatched from Lab').length;

  // Management prev period
  const getMgmtPrevPeriodOrders = () => {
    const start = new Date(appliedFromDate);
    const end = new Date(appliedToDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    const prevEnd = new Date(start);
    prevEnd.setDate(prevEnd.getDate() - 1);
    const prevStart = new Date(prevEnd);
    prevStart.setDate(prevStart.getDate() - (diffDays - 1));

    const prevYmdStart = getLocalDateString(prevStart);
    const prevYmdEnd = getLocalDateString(prevEnd);

    return orders.filter(order => {
      const dateObj = new Date(order.date);
      if (isNaN(dateObj.getTime())) return false;
      const ymd = getLocalDateString(dateObj);
      return ymd >= prevYmdStart && ymd <= prevYmdEnd;
    });
  };

  const mgmtPrevPeriodOrders = getMgmtPrevPeriodOrders();
  const mgmtPrevTotal = mgmtPrevPeriodOrders.length;
  const mgmtPrevPending = mgmtPrevPeriodOrders.filter(o => o.status === 'Pending').length;
  const mgmtPrevDelivered = mgmtPrevPeriodOrders.filter(o => o.status === 'Dispatched from Company').length;
  const mgmtPrevCancelled = mgmtPrevPeriodOrders.filter(o => o.status === 'Cancelled').length;

  const mgmtTrendTotal = getTrendPercentage(mgmtTotalOrders, mgmtPrevTotal);
  const mgmtTrendPending = getTrendPercentage(mgmtPendingOrders, mgmtPrevPending);
  const mgmtTrendDelivered = getTrendPercentage(mgmtDeliveredOrders, mgmtPrevDelivered);
  const mgmtTrendCancelled = getTrendPercentage(mgmtCancelledOrders, mgmtPrevCancelled);

  // Management Territory-wise
  const getMgmtTerritoryData = () => {
    const territoryMap = {};
    mgmtFilteredOrders.forEach(o => {
      const party = parties.find(p => p.name === o.partyName);
      if (party) {
        const partyState = getPartyState(party);
        if (partyState === selectedState) {
          const area = party.area || 'Other';
          territoryMap[area] = (territoryMap[area] || 0) + 1;
        }
      }
    });
    const total = Object.values(territoryMap).reduce((a, b) => a + b, 0);
    return Object.entries(territoryMap)
      .map(([t, o]) => ({
        t,
        o,
        p: total > 0 ? `${((o / total) * 100).toFixed(1)}%` : '0%',
        c: '#2563eb'
      }))
      .sort((a, b) => b.o - a.o);
  };

  const mgmtTerritoryData = getMgmtTerritoryData();

  const getDistrictCountMgmt = (distName) => {
    if (!distName) return 0;
    return mgmtTerritoryData.find(t => t.t.toLowerCase() === distName.toLowerCase())?.o || 0;
  };

  // Management MR-wise Bar Chart
  const getMgmtMrData = () => {
    const mrMap = {};
    mgmtFilteredOrders.forEach(o => {
      if (o.mrName) {
        mrMap[o.mrName] = (mrMap[o.mrName] || 0) + 1;
      }
    });
    return Object.entries(mrMap)
      .map(([name, val]) => ({ name: name.replace('MR ', ''), val }))
      .sort((a, b) => b.val - a.val)
      .slice(0, 7);
  };

  const mgmtMrData = getMgmtMrData();

  // Management Line Chart Day-wise
  const getMgmtDayWiseData = () => {
    const dayMap = {};
    const start = new Date(appliedFromDate);
    const end = new Date(appliedToDate);
    
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const dateLabel = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
      dayMap[dateLabel] = { date: dateLabel, val: 0 };
    }
    
    mgmtFilteredOrders.forEach(order => {
      const orderDateObj = new Date(order.date);
      if (isNaN(orderDateObj.getTime())) return;
      const dateLabel = orderDateObj.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
      if (dayMap[dateLabel]) {
        dayMap[dateLabel].val += 1;
      }
    });
    return Object.values(dayMap);
  };

  const mgmtDayWiseData = getMgmtDayWiseData();

  // Management Order Status Distribution
  const mgmtStatusOverview = [
    { label: 'Pending Approval', val: mgmtPendingOrders, color: '#ea580c' },
    { label: 'Approved', val: mgmtApprovedOrders, color: '#16a34a' },
    { label: 'Dispatched from Lab', val: mgmtDispatchedOrders, color: '#0d47a1' },
    { label: 'Dispatched from Company', val: mgmtDeliveredOrders, color: '#8b5cf6' },
    { label: 'Cancelled', val: mgmtCancelledOrders, color: '#dc2626' }
  ].map(item => ({
    ...item,
    pct: mgmtTotalOrders > 0 ? `${((item.val / mgmtTotalOrders) * 100).toFixed(1)}%` : '0.0%'
  }));

  const mgmtMrColors = ['#ea580c', '#16a34a', '#0d47a1', '#8b5cf6', '#06b6d4', '#f59e0b', '#ec4899'];
  const mgmtMrPieData = mgmtMrData.map((mr, idx) => ({
    name: mr.name,
    val: mr.val,
    color: mgmtMrColors[idx % mgmtMrColors.length]
  }));
  const totalMgmtMrPieVal = mgmtMrPieData.reduce((sum, item) => sum + item.val, 0);

  const getStatusPercentageOfTotal = (val) => {
    if (mgmtTotalOrders === 0) return '0%';
    return `${((val / mgmtTotalOrders) * 100).toFixed(2)}%`;
  };

  // Color scale helper for territories based on count
  const getColorForCount = (count) => {
    if (count === 0) return '#e2e8f0';
    if (count <= 2) return '#bfdbfe';
    if (count <= 5) return '#93c5fd';
    if (count <= 10) return '#2563eb';
    return '#1e3a8a';
  };

  const legendItems = [
    { label: '> 10', color: '#1e3a8a' },
    { label: '6 - 10', color: '#2563eb' },
    { label: '3 - 5', color: '#93c5fd' },
    { label: '1 - 2', color: '#bfdbfe' },
    { label: '0', color: '#e2e8f0' }
  ];

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px', flexDirection: 'column', gap: '16px' }}>
        <div style={{ width: '40px', height: '40px', border: '4px solid #cbd5e1', borderTopColor: '#0d47a1', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
        <div style={{ fontSize: '0.88rem', color: '#64748b', fontWeight: 700 }}>Loading dynamic analytics...</div>
        <style>{`
          @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        `}</style>
      </div>
    );
  }

  return (
    <div className="reports-page-wrapper" id="printable-area">
      <style>{`
        .reports-page-wrapper { width: 100%; box-sizing: border-box; }
        .reports-container { width: 100%; display: flex; flex-direction: column; gap: 28px; box-sizing: border-box; text-align: left; font-family: 'Inter', -apple-system, sans-serif; }
        .reports-header-row { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 16px; }
        .reports-title { font-size: 1.5rem; font-weight: 800; color: #0f172a; margin: 0; letter-spacing: -0.5px; }
        .reports-subtitle { font-size: 0.85rem; color: #64748b; margin: 4px 0 0 0; font-weight: 500; }
        .reports-header-actions { display: flex; gap: 10px; align-items: center; }
        .btn-outline { background-color: #ffffff; border: 1px solid #cbd5e1; color: #475569; font-size: 0.78rem; font-weight: 700; border-radius: 6px; padding: 8px 16px; cursor: pointer; display: inline-flex; align-items: center; height: 36px; transition: all 0.2s ease; outline: none; }
        .btn-outline:hover { border-color: #94a3b8; background-color: #f8fafc; }
        .filter-card { border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; background-color: #ffffff; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; box-sizing: border-box; }
        .tab-selector { display: flex; background-color: #f1f5f9; padding: 4px; border-radius: 8px; gap: 2px; width: 360px; }
        .tab-btn { flex: 1; background: transparent; border: none; color: #64748b; font-size: 0.78rem; font-weight: 800; padding: 8px 0; cursor: pointer; border-radius: 6px; transition: all 0.2s ease; outline: none; }
        .tab-btn.active { background-color: #ffffff; color: #1e293b; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
        .filters-group { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
        .filter-select, .filter-date-input { padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.78rem; color: #1e293b; font-weight: 700; outline: none; height: 36px; box-sizing: border-box; background-color: #ffffff; font-family: inherit; }
        .filter-select { min-width: 190px; cursor: pointer; }
        .filter-date-input { width: 130px; }
        .btn-primary { background-color: #0d47a1; color: #ffffff; border: none; font-size: 0.78rem; font-weight: 800; border-radius: 6px; padding: 8px 20px; cursor: pointer; height: 36px; transition: all 0.2s ease; outline: none; }
        .btn-primary:hover { background-color: #002171; }
        .btn-reset { background-color: #ffffff; border: 1px solid #cbd5e1; color: #475569; font-size: 0.78rem; font-weight: 700; border-radius: 6px; padding: 8px 16px; cursor: pointer; height: 36px; transition: all 0.2s ease; outline: none; }
        .btn-reset:hover { border-color: #94a3b8; background-color: #f8fafc; }
        .subtab-bar { border-bottom: 1px solid #e2e8f0; display: flex; flex-wrap: wrap; gap: 12px 32px; padding-left: 4px; row-gap: 0; }
        .subtab-item { padding-bottom: 12px; cursor: pointer; font-size: 0.8rem; font-weight: 800; color: #64748b; border-bottom: 2.5px solid transparent; transition: all 0.2s ease; }
        .subtab-item.active { border-bottom-color: #d32f2f; color: #d32f2f; }
        .subtab-item:hover { color: #d32f2f; }
        .kpi-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; width: 100%; }
        @media (max-width: 1024px) { .kpi-row { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px) { .kpi-row { grid-template-columns: 1fr; } }
        .kpi-card { border: 1px solid #e2e8f0; border-radius: 10px; padding: 20px; background-color: #ffffff; display: flex; justify-content: space-between; align-items: center; box-sizing: border-box; }
        .kpi-title { font-size: 0.72rem; color: #64748b; font-weight: 700; text-transform: uppercase; letter-spacing: 0.3px; margin: 0; }
        .kpi-value { font-size: 1.8rem; font-weight: 900; color: #1e293b; margin: 6px 0; }
        .kpi-sub { font-size: 0.72rem; color: #94a3b8; font-weight: 600; }
        .kpi-trend { display: flex; align-items: center; gap: 4px; font-size: 0.72rem; color: #94a3b8; font-weight: 600; margin-top: 4px; }
        .trend-up { color: #16a34a; font-weight: 800; }
        .trend-down { color: #dc2626; font-weight: 800; }
        .kpi-icon-box { width: 42px; height: 42px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .charts-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; width: 100%; }
        .charts-row-3 { display: grid; grid-template-columns: 5fr 3.5fr 3.5fr; gap: 20px; width: 100%; }
        @media (max-width: 1100px) { .charts-row, .charts-row-3 { grid-template-columns: 1fr; } }
        .report-section-card { border: 1px solid #e2e8f0; border-radius: 10px; padding: 24px; background-color: #ffffff; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; }
        .section-title { font-size: 0.78rem; font-weight: 800; color: #475569; text-transform: uppercase; letter-spacing: 0.5px; margin: 0; white-space: nowrap; }
        .chart-header { display: flex; justify-content: space-between; align-items: center; }
        .chart-select { padding: 4px 8px; border: 1px solid #cbd5e1; border-radius: 4px; font-size: 0.74rem; color: #475569; font-weight: 700; outline: none; background-color: white; cursor: pointer; }
        .table-container { border: 1px solid #f1f5f9; border-radius: 8px; overflow: hidden; width: 100%; }
        .report-table { width: 100%; border-collapse: collapse; text-align: left; }
        .report-table th { background-color: #f8fafc; color: #475569; font-size: 0.72rem; font-weight: 800; padding: 10px 14px; border-bottom: 1px solid #f1f5f9; }
        .report-table td { font-size: 0.72rem; color: #1e293b; font-weight: 700; padding: 10px 12px; border-bottom: 1px solid #f1f5f9; white-space: nowrap; }
        .report-table tr:last-child td { border-bottom: none; }
        .chip-status { display: inline-block; font-size: 0.68rem; font-weight: 800; padding: 3px 8px; border-radius: 4px; }
        .map-wrapper {
          display: flex;
          align-items: center;
          gap: 20px;
          justify-content: center;
          flex-grow: 1;
          flex-wrap: wrap;
        }
        .map-legend { display: flex; flex-direction: column; gap: 6px; }
        .legend-item { display: flex; align-items: center; gap: 8px; }
        .legend-color { width: 12px; height: 12px; border-radius: 3px; border: 1px solid #cbd5e1; }
        .legend-text { font-size: 0.7rem; color: #475569; font-weight: 700; }
        .reports-footer { background-color: #d32f2f; color: #ffffff; margin: 28px -32px 0 -32px; padding: 20px 32px; display: flex; justify-content: space-between; align-items: center; border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; }
        .footer-copyright { font-size: 0.72rem; opacity: 0.95; font-weight: 600; margin: 0; }
        .footer-logo-block { display: flex; align-items: center; gap: 8px; }
        .footer-dot { width: 8px; height: 8px; background-color: #ffffff; border-radius: 50%; }
        .footer-brand { font-weight: 800; font-size: 0.75rem; letter-spacing: 0.5px; margin: 0; }
        .territory-card-inner { display: flex; gap: 20px; align-items: flex-start; min-height: 280px; }
        .territory-map-col { flex: 1.2; display: flex; align-items: center; justify-content: center; }
        .territory-table-col { flex: 0.8; }
        .status-overview-bar { display: flex; height: 12px; border-radius: 6px; overflow: hidden; width: 100%; }
        .status-overview-bar div { height: 100%; }
        .status-overview-row { display: flex; align-items: center; gap: 8px; font-size: 0.72rem; }
        .status-overview-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .status-overview-label { color: #475569; font-weight: 700; flex: 1; }
        .status-overview-val { color: #1e293b; font-weight: 800; }
        .status-overview-pct { color: #94a3b8; font-weight: 700; }
        .mgmt-date-display { display: flex; align-items: center; gap: 6px; padding: 8px 14px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.78rem; color: #475569; font-weight: 700; background: #fff; height: 36px; box-sizing: border-box; }
        
        @media print {
          /* Override global index.css visibility: hidden rules */
          #printable-area,
          #printable-area * {
            visibility: visible !important;
          }

          /* Force page body and all layout wrappers to overflow visible and auto height */
          html, 
          body, 
          #root, 
          #root > div,
          .print-main-wrapper,
          .print-content-area,
          .print-content-body,
          #printable-area, 
          .reports-container {
            display: block !important;
            height: auto !important;
            min-height: 0 !important;
            max-height: none !important;
            overflow: visible !important;
            overflow-x: visible !important;
            overflow-y: visible !important;
            position: relative !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            background-color: #ffffff !important;
            background: #ffffff !important;
            color: #000000 !important;
          }

          /* Hide sidebar, layout header and filter card */
          nav, 
          header,
          aside,
          .MuiDrawer-root,
          .MuiAppBar-root,
          .print-content-area > div:first-child,
          .filter-card,
          .reports-header-actions,
          .reports-footer {
            display: none !important;
          }

          /* Optimize grids and section cards for printing */
          .kpi-row {
            display: grid !important;
            grid-template-columns: repeat(4, 1fr) !important;
            gap: 12px !important;
            margin-bottom: 20px !important;
            width: 100% !important;
          }
          
          .charts-row, .charts-row-3 {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            gap: 16px !important;
            width: 100% !important;
            margin-bottom: 20px !important;
          }
          
          .charts-row-3 > .report-section-card {
            width: 100% !important;
          }
          
          .report-section-card, .kpi-card {
            border: 1px solid #cbd5e1 !important;
            box-shadow: none !important;
            background: #ffffff !important;
            page-break-inside: avoid !important;
            padding: 16px !important;
          }
        }
      `}</style>

      {/* FIXED TOOLTIP OVERLAY */}
      {tooltipContent && (
        <div style={{
          position: 'fixed',
          top: tooltipContent.y + 15,
          left: tooltipContent.x + 15,
          backgroundColor: '#1e293b',
          color: '#ffffff',
          padding: '6px 10px',
          borderRadius: '6px',
          fontSize: '0.72rem',
          fontWeight: 800,
          pointerEvents: 'none',
          zIndex: 9999,
          boxShadow: '0 4px 6px rgba(0,0,0,0.15)',
          border: '1px solid #475569',
          whiteSpace: 'nowrap'
        }}>
          {tooltipContent.name}: {tooltipContent.count} {tooltipContent.count === 1 ? 'Order' : 'Orders'}
        </div>
      )}

      <div className="reports-container">
        {/* Global Filter Card */}
        <div className="filter-card">
          <div className="tab-selector">
            <button className={`tab-btn ${activeTab === 'mr_performance' ? 'active' : ''}`} onClick={() => handleTabClick('mr_performance')}>MR Performance</button>
            <button className={`tab-btn ${activeTab === 'mgmt_dashboard' ? 'active' : ''}`} onClick={() => handleTabClick('mgmt_dashboard')}>Management Dashboard</button>
          </div>
          <div className="filters-group">
            {activeTab === 'mr_performance' && (
              <select className="filter-select" value={selectedMr} onChange={(e) => setSelectedMr(e.target.value)}>
                <option value="">All MRs</option>
                {mrs.map(mr => (
                  <option key={mr.id} value={`${mr.user?.name || mr.name || ''} (${mr.code})`}>
                    {mr.user?.name || mr.name || ''} ({mr.code})
                  </option>
                ))}
                {mrs.length === 0 && (
                  <option value="MR RAHUL KUMAR (MR1258)">MR RAHUL KUMAR (MR1258)</option>
                )}
              </select>
            )}
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label="From Date"
                value={fromDate ? dayjs(fromDate) : null}
                onChange={(val) => setFromDate(val ? val.format('YYYY-MM-DD') : '')}
                slotProps={{
                  textField: {
                    size: 'small',
                    sx: {
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2.5,
                        fontSize: '0.82rem',
                        width: '145px',
                        backgroundColor: '#ffffff'
                      }
                    }
                  }
                }}
              />
              <DatePicker
                label="To Date"
                value={toDate ? dayjs(toDate) : null}
                onChange={(val) => setToDate(val ? val.format('YYYY-MM-DD') : '')}
                slotProps={{
                  textField: {
                    size: 'small',
                    sx: {
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2.5,
                        fontSize: '0.82rem',
                        width: '145px',
                        backgroundColor: '#ffffff'
                      }
                    }
                  }
                }}
              />
            </LocalizationProvider>
            <button className="btn-primary" onClick={handleApplyFilters}>Apply</button>
            <button className="btn-reset" onClick={handleResetFilters}>Reset</button>
          </div>
        </div>

        {activeTab === 'mgmt_dashboard' ? (
          <>
            {/* === MANAGEMENT DASHBOARD VIEW === */}
            <div className="reports-header-row">
              <div>
                <h2 className="reports-title">Management Dashboard</h2>
                <p className="reports-subtitle">Get real-time insights and analytics on order processing</p>
              </div>
              <div className="reports-header-actions">
                <button className="btn-outline" onClick={handleExportExcel}><DownloadIcon /> Export Excel</button>
                <button className="btn-outline" onClick={handleDownloadPDF}><DownloadIcon /> Export PDF</button>
                {/* <button className="btn-outline" onClick={handlePrint}><PrintIcon /> Print Report</button> */}
              </div>
            </div>

            {/* KPI Cards */}
            <div className="kpi-row">
              {[
                { title: 'Total Orders', value: mgmtTotalOrders.toLocaleString(), sub: 'This Period', pct: mgmtTrendTotal.pct, up: mgmtTrendTotal.up, icon: <SubmittedIcon />, bg: 'rgba(13,71,161,0.06)' },
                { title: 'Pending Orders', value: mgmtPendingOrders.toLocaleString(), sub: 'Awaiting Approval', pct: mgmtTrendPending.pct, up: mgmtTrendPending.up, icon: <PendingIcon />, bg: 'rgba(234,88,12,0.06)' },
                { title: 'Dispatched from Company Orders', value: mgmtDeliveredOrders.toLocaleString(), sub: 'This Period', pct: mgmtTrendDelivered.pct, up: mgmtTrendDelivered.up, icon: <DeliveredIcon />, bg: 'rgba(139,92,246,0.06)' },
                { title: 'Cancelled Orders', value: mgmtCancelledOrders.toLocaleString(), sub: 'This Period', pct: mgmtTrendCancelled.pct, up: mgmtTrendCancelled.up, icon: <CancelledIcon />, bg: 'rgba(220,38,38,0.06)' }
              ].map((card, i) => (
                <div className="kpi-card" key={i}>
                  <div>
                    <p className="kpi-title">{card.title}</p>
                    <div className="kpi-value">{card.value}</div>
                    <div className="kpi-sub">{card.sub}</div>
                    <div className="kpi-trend">
                      <span className={card.up ? 'trend-up' : 'trend-down'}>
                        {card.up ? "\u2191" : "\u2193"} {card.pct}
                      </span>
                      <span>vs Last Period</span>
                    </div>
                  </div>
                  <div className="kpi-icon-box" style={{ backgroundColor: card.bg }}>
                    {card.icon}
                  </div>
                </div>
              ))}
            </div>

            {/* Row: Territory Map + Table | MR-wise Bar + Donut */}
            <div className="charts-row">
              {/* Territory-wise Analysis */}
              <div className="report-section-card">
                <div className="chart-header">
                  <h3 className="section-title">Territory-wise</h3>
                  <select className="chart-select" value={selectedState} onChange={e => setSelectedState(e.target.value)}>
                    {Object.keys(INDIA_STATES).map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="territory-card-inner">
                  <div className="territory-map-col">
                    {(() => {
                      const st = INDIA_STATES[selectedState];
                      return (
                        <ComposableMap projection="geoMercator" width={300} height={250} style={{width:'100%',height:'auto'}} projectionConfig={{center:st.center,scale:st.scale}}>
                          <Geographies geography={`https://cdn.jsdelivr.net/gh/udit-001/india-maps-data@ef25ebc/geojson/states/${st.slug}.geojson`}>
                            {({ geographies }) =>
                              geographies.map((geo) => {
                                const distName = geo.properties.district || '';
                                const count = getDistrictCountMgmt(distName);
                                const fill = getColorForCount(count);
                                return (
                                  <Geography 
                                    key={geo.rsmKey} 
                                    geography={geo} 
                                    fill={fill} 
                                    stroke="#ffffff" 
                                    strokeWidth={0.6} 
                                    style={{
                                      default: { outline: 'none' },
                                      hover: { fill: '#d32f2f', outline: 'none', cursor: 'pointer' },
                                      pressed: { outline: 'none' }
                                    }}
                                    onMouseEnter={(e) => {
                                      setTooltipContent({
                                        name: distName,
                                        count,
                                        x: e.clientX,
                                        y: e.clientY
                                      });
                                    }}
                                    onMouseMove={(e) => {
                                      setTooltipContent(prev => prev ? { ...prev, x: e.clientX, y: e.clientY } : null);
                                    }}
                                    onMouseLeave={() => {
                                      setTooltipContent(null);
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
                  <div className="territory-table-col">
                    <div className="table-container">
                      <table className="report-table">
                        <thead>
                          <tr><th>Territory</th><th style={{textAlign:'right'}}>Orders</th><th style={{textAlign:'right'}}>% of Total</th></tr>
                        </thead>
                        <tbody>
                          {mgmtTerritoryData.map((r, i) => (
                            <tr key={i}>
                              <td style={{display:'flex',alignItems:'center',gap:'6px'}}>
                                <span style={{width:8,height:8,borderRadius:2,backgroundColor:getColorForCount(r.o),flexShrink:0}} />
                                {r.t}
                              </td>
                              <td style={{textAlign:'right'}}>{r.o}</td>
                              <td style={{textAlign:'right'}}>{r.p}</td>
                            </tr>
                          ))}
                          {mgmtTerritoryData.length === 0 && (
                            <tr><td colSpan="3" style={{textAlign:'center',color:'#94a3b8'}}>No data for selected state</td></tr>
                          )}
                          <tr style={{fontWeight:900}}>
                            <td>Total</td>
                            <td style={{textAlign:'right'}}><b>{mgmtTerritoryData.reduce((sum, item) => sum + item.o, 0)}</b></td>
                            <td style={{textAlign:'right'}}><b>100%</b></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>

              {/* MR-wise Analysis */}
              <div className="report-section-card">
                <div className="chart-header">
                  <h3 className="section-title">MR-wise Analysis (Orders Submitted)</h3>
                  <select className="chart-select"><option>Orders</option></select>
                </div>
                <div style={{display:'flex',gap:'10px',alignItems:'flex-start',flex:1}}>
                  <div style={{flex:1,height:320}}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={mgmtMrData} layout="vertical" margin={{top:10,right:40,bottom:8,left:0}} barCategoryGap={15}>
                        <XAxis type="number" hide axisLine={false} tickLine={false} />
                        <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:13,fill:'#475569',fontWeight:600}} width={100} />
                        <Bar dataKey="val" radius={[0,22,22,0]} fill="#1e73be" maxBarSize={52}>
                          <LabelList dataKey="val" position="right" style={{fontSize:11,fill:'#1e293b',fontWeight:800}} />
                        </Bar>
                        <Tooltip cursor={{fill:'rgba(0,0,0,0.03)'}} contentStyle={{fontSize:12,borderRadius:6,border:'1px solid #e2e8f0'}} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div style={{display:'flex',gap:'8px',alignItems:'center',flexShrink:0}}>
                    <div style={{width:90,height:90,position:'relative',flexShrink:0}}>
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={mgmtMrPieData} cx="50%" cy="50%" innerRadius={28} outerRadius={40} dataKey="val" stroke="none" paddingAngle={1}>
                            {mgmtMrPieData.map((entry, i) => (
                              <Cell key={i} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                      <div style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',textAlign:'center',pointerEvents:'none'}}>
                        <div style={{fontSize:'0.5rem',fontWeight:800,color:'#64748b',textTransform:'uppercase'}}>Total</div>
                        <div style={{fontSize:'0.78rem',fontWeight:900,color:'#1e293b'}}>{totalMgmtMrPieVal}</div>
                      </div>
                    </div>
                    <div style={{display:'flex',flexDirection:'column',gap:'3px'}}>
                      {mgmtMrPieData.map((leg, i) => {
                        const pctStr = totalMgmtMrPieVal > 0 ? `${((leg.val / totalMgmtMrPieVal) * 100).toFixed(1)}%` : '0%';
                        return (
                          <div key={i} style={{display:'flex',alignItems:'center',gap:'4px'}}>
                            <div style={{width:6,height:6,borderRadius:'50%',backgroundColor:leg.color,flexShrink:0}} />
                            <span style={{fontSize:'0.6rem',color:'#1e293b',fontWeight:800}}>{pctStr}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Row: Day-wise Line Chart | Order Status Overview */}
            <div className="charts-row">
              {/* Day-wise Order Report */}
              <div className="report-section-card">
                <div className="chart-header">
                  <h3 className="section-title">Day-wise Order Report</h3>
                  <select className="chart-select"><option>Orders</option></select>
                </div>
                <div style={{width:'100%',flexGrow:1,minHeight:'220px'}}>
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={mgmtDayWiseData} margin={{top:20,right:20,bottom:20,left:25}}>
                      <CartesianGrid vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="date" axisLine={{stroke:'#cbd5e1'}} tickLine={false} tick={{fontSize:10,fill:'#94a3b8',fontWeight:700}} interval={2} />
                      <YAxis axisLine={false} tickLine={false} tick={{fontSize:10,fill:'#94a3b8',fontWeight:700}} />
                      <Line type="monotone" dataKey="val" stroke="#0d47a1" strokeWidth={2.2} dot={{r:3,fill:'#0d47a1',stroke:'none'}} activeDot={{r:4,fill:'#0d47a1',stroke:'#fff',strokeWidth:2}}>
                        <LabelList dataKey="val" position="top" style={{fontSize:9,fill:'#1e293b',fontWeight:800}} />
                      </Line>
                      <Tooltip cursor={{stroke:'rgba(0,0,0,0.05)'}} contentStyle={{fontSize:12,borderRadius:6,border:'1px solid #e2e8f0'}} formatter={(v) => [v,'Orders']} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Order Status Overview */}
              <div className="report-section-card">
                <h3 className="section-title">Order Status Overview</h3>
                <div style={{flex:1,display:'flex',flexDirection:'column',gap:'12px'}}>
                  {/* Stacked Bar */}
                  <div className="status-overview-bar">
                    {mgmtStatusOverview.map((r, i) => (
                      <div key={i} style={{width: getStatusPercentageOfTotal(r.val), backgroundColor: r.color}} />
                    ))}
                  </div>

                  {mgmtStatusOverview.map((r, i) => (
                    <div className="status-overview-row" key={i}>
                      <div className="status-overview-dot" style={{backgroundColor: r.color}} />
                      <span className="status-overview-label">{r.label}</span>
                      <span className="status-overview-val">{r.val}</span>
                      <span className="status-overview-pct">({r.pct})</span>
                    </div>
                  ))}

                  <div style={{borderTop:'1px solid #e2e8f0',paddingTop:'10px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                    <span style={{fontSize:'0.78rem',color:'#475569',fontWeight:800}}>Total Orders</span>
                    <span style={{fontSize:'0.85rem',color:'#1e293b',fontWeight:900}}>{mgmtTotalOrders} <span style={{fontSize:'0.72rem',color:'#94a3b8',fontWeight:700}}>(100%)</span></span>
                  </div>
                </div>
              </div>
            </div>

            {/* Note Footer */}
            <div style={{background:'#fef9c3',border:'1px solid #fde68a',borderRadius:8,padding:'12px 16px',fontSize:'0.78rem',color:'#92400e',fontWeight:600}}>
              Note: All data shown is based on the selected date range.
            </div>
          </>
        ) : (
          <>
            {/* === MR PERFORMANCE VIEW === */}
            <div className="reports-header-row">
              <div>
                <h2 className="reports-title">Reports</h2>
                <p className="reports-subtitle">View performance and analytical reports</p>
              </div>
              <div className="reports-header-actions">
                <button className="btn-outline" onClick={handleExportExcel}><DownloadIcon /> Export Excel</button>
                <button className="btn-outline" onClick={handleDownloadPDF}><DownloadIcon /> Export PDF</button>
                {/* <button className="btn-outline" onClick={handlePrint}><PrintIcon /> Print Report</button> */}
              </div>
            </div>

            {/* Filter card is now global at the top of the container */}

            <div className="subtab-bar">
              {[
                { label: 'Orders Submitted', value: 'submitted' },
                { label: 'Pending Orders', value: 'pending' },
                { label: 'Orders Approved', value: 'approved' },
                { label: 'Dispatched from Lab Orders', value: 'dispatched' },
                { label: 'Dispatched from Company', value: 'delivery' },
                { label: 'Cancelled Orders', value: 'cancelled' }
              ].map(tab => (
                <div key={tab.value} className={`subtab-item ${mrSubTab === tab.value ? 'active' : ''}`} onClick={() => handleSubtabClick(tab.value)}>
                  {tab.label}
                </div>
              ))}
            </div>

            <div className="kpi-row">
              {[
                { title: 'Total Orders Submitted', value: submittedCount.toString(), pct: trendSubmitted.pct, up: trendSubmitted.up, icon: <SubmittedIcon />, bg: 'rgba(13,71,161,0.04)' },
                { title: 'Pending Orders', value: pendingCount.toString(), pct: trendPending.pct, up: trendPending.up, icon: <PendingIcon />, bg: 'rgba(234,88,12,0.04)' },
                { title: 'Approved Orders', value: approvedCount.toString(), pct: trendApproved.pct, up: trendApproved.up, icon: <ApprovedIcon />, bg: 'rgba(22,163,74,0.04)' },
                { title: 'Dispatched from Lab Orders', value: dispatchedCount.toString(), pct: trendDispatched.pct, up: trendDispatched.up, icon: <DispatchedIcon />, bg: 'rgba(13,71,161,0.04)' },
                { title: 'Dispatched from Company Orders', value: deliveredCount.toString(), pct: trendDelivered.pct, up: trendDelivered.up, icon: <DeliveredIcon />, bg: 'rgba(139,92,246,0.04)' },
                { title: 'Cancelled Orders', value: cancelledCount.toString(), pct: trendCancelled.pct, up: trendCancelled.up, icon: <CancelledIcon />, bg: 'rgba(220,38,38,0.04)' }
              ].map((card, i) => (
                <div className="kpi-card" key={i}>
                  <div>
                    <p className="kpi-title">{card.title}</p>
                    <div className="kpi-value">{card.value}</div>
                    <div className="kpi-trend">
                      <span>This Period</span>
                      <span className={card.up ? 'trend-up' : 'trend-down'}>
                        {card.up ? "\u25B2" : "\u25BC"} {card.pct} vs Last Period
                      </span>
                    </div>
                  </div>
                  <div className="kpi-icon-box" style={{ backgroundColor: card.bg }}>{card.icon}</div>
                </div>
              ))}
            </div>

            <div className="charts-row-3">
              <div className="report-section-card">
                <div className="chart-header">
                  <h3 className="section-title">Order Summary (Trend Analysis)</h3>
                  <select className="chart-select" value={chartType} onChange={(e) => setChartType(e.target.value)}>
                    <option value="line">Line Chart</option>
                    <option value="bar">Bar Chart</option>
                  </select>
                </div>
                <div style={{width:'100%',flexGrow:1,minHeight:'160px'}}>
                  <ResponsiveContainer width="100%" height={160}>
                    {chartType === 'line' ? (
                      <LineChart data={trendChartData} margin={{top:10,right:10,bottom:20,left:25}}>
                        <CartesianGrid vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="date" axisLine={{stroke:'#cbd5e1'}} tickLine={false} tick={{fontSize:10,fill:'#94a3b8',fontWeight:700}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize:10,fill:'#94a3b8',fontWeight:700}} />
                        <Line type="monotone" name="Submitted" dataKey="submitted" stroke="#64748b" strokeWidth={1.8} dot={{r:2,fill:'#64748b',stroke:'none'}} />
                        <Line type="monotone" name="Pending" dataKey="pending" stroke="#ea580c" strokeWidth={2} dot={{r:3,fill:'#ea580c',stroke:'none'}} />
                        <Line type="monotone" name="Approved" dataKey="approved" stroke="#16a34a" strokeWidth={2} dot={{r:3,fill:'#16a34a',stroke:'none'}} />
                        <Line type="monotone" name="Dispatched from Lab" dataKey="dispatched" stroke="#0d47a1" strokeWidth={2} dot={{r:3,fill:'#0d47a1',stroke:'none'}} />
                        <Line type="monotone" name="Dispatched from Company" dataKey="delivered" stroke="#8b5cf6" strokeWidth={2} dot={{r:3,fill:'#8b5cf6',stroke:'none'}} />
                        <Line type="monotone" name="Cancelled" dataKey="cancelled" stroke="#dc2626" strokeWidth={2} dot={{r:3,fill:'#dc2626',stroke:'none'}} />
                        <Tooltip cursor={{stroke:'rgba(0,0,0,0.05)'}} contentStyle={{fontSize:11,borderRadius:6,border:'1px solid #e2e8f0'}} />
                      </LineChart>
                    ) : (
                      <BarChart data={trendChartData} margin={{top:10,right:10,bottom:20,left:25}}>
                        <CartesianGrid vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="date" axisLine={{stroke:'#cbd5e1'}} tickLine={false} tick={{fontSize:10,fill:'#94a3b8',fontWeight:700}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize:10,fill:'#94a3b8',fontWeight:700}} />
                        <Bar name="Submitted" dataKey="submitted" fill="#64748b" />
                        <Bar name="Pending" dataKey="pending" fill="#ea580c" />
                        <Bar name="Approved" dataKey="approved" fill="#16a34a" />
                        <Bar name="Dispatched from Lab" dataKey="dispatched" fill="#0d47a1" />
                        <Bar name="Dispatched from Company" dataKey="delivered" fill="#8b5cf6" />
                        <Bar name="Cancelled" dataKey="cancelled" fill="#dc2626" />
                        <Tooltip cursor={{fill:'rgba(0,0,0,0.03)'}} contentStyle={{fontSize:11,borderRadius:6,border:'1px solid #e2e8f0'}} />
                      </BarChart>
                    )}
                  </ResponsiveContainer>
                </div>
                <div style={{display:'flex',gap:'16px',justifyContent:'center',flexWrap:'wrap',marginTop:'4px'}}>
                  {[
                    { name: 'Submitted', color: '#64748b' },
                    { name: 'Pending', color: '#ea580c' },
                    { name: 'Approved', color: '#16a34a' },
                    { name: 'Dispatched from Lab', color: '#0d47a1' },
                    { name: 'Dispatched from Company', color: '#8b5cf6' },
                    { name: 'Cancelled', color: '#dc2626' }
                  ].map(leg => (
                    <div key={leg.name} style={{display:'flex',alignItems:'center',gap:'6px'}}>
                      <div style={{width:8,height:8,borderRadius:'50%',backgroundColor:leg.color}} />
                      <span style={{fontSize:'0.7rem',color:'#64748b',fontWeight:800}}>{leg.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="report-section-card">
                <h3 className="section-title">Order Status Distribution</h3>
                <div style={{display:'flex',alignItems:'center',gap:'20px',flexGrow:1,justifyContent:'center',padding:'10px 0'}}>
                  <div style={{width:180,height:180,position:'relative',flexShrink:0}}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={statusPieData} cx="50%" cy="50%" innerRadius={50} outerRadius={76} dataKey="val" stroke="none" paddingAngle={2}>
                          {statusPieData.map((e,i) => (
                            <Cell key={i} fill={e.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',textAlign:'center',pointerEvents:'none'}}>
                      <div style={{fontSize:'0.9rem',fontWeight:800,color:'#64748b',textTransform:'uppercase'}}>Total</div>
                      <div style={{fontSize:'1.5rem',fontWeight:900,color:'#1e293b'}}>{totalStatusVal}</div>
                    </div>
                  </div>
                  <div style={{display:'flex',flexDirection:'column',gap:'16px'}}>
                    {statusPieData.map(leg => {
                      const pctOfTotalStr = totalStatusVal > 0 ? `${leg.val} (${((leg.val / totalStatusVal) * 100).toFixed(1)}%)` : '0 (0%)';
                      return (
                        <div key={leg.name} style={{display:'flex',flexDirection:'column',gap:'4px'}}>
                          <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
                            <div style={{width:14,height:14,borderRadius:'50%',backgroundColor:leg.color}} />
                            <span style={{fontSize:'0.78rem',color:'#1e293b',fontWeight:800}}>{leg.name}</span>
                          </div>
                          <span style={{fontSize:'0.7rem',color:'#64748b',fontWeight:700,paddingLeft:'24px'}}>{pctOfTotalStr}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="report-section-card">
                <h3 className="section-title">Top 5 Parties (By Orders Submitted)</h3>
                <div className="table-container">
                  <table className="report-table">
                    <thead><tr><th>Party Name</th><th style={{textAlign:'right'}}>Orders</th></tr></thead>
                    <tbody>
                      {topParties.map((row, idx) => (
                        <tr key={idx}><td>{row.name}</td><td style={{textAlign:'right',color:'#0d47a1'}}>{row.count}</td></tr>
                      ))}
                      {topParties.length === 0 && (
                        <tr><td colSpan="2" style={{textAlign:'center',color:'#94a3b8'}}>No orders recorded in range</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="charts-row-3">
              <div className="report-section-card">
                <h3 className="section-title">{getSubTabTitle()}</h3>
                <div className="table-container">
                  <table className="report-table">
                    <thead><tr><th>Order ID</th><th>Order Date</th><th>Party Name</th><th>Status</th><th style={{textAlign:'right'}}>Amount</th></tr></thead>
                    <tbody>
                      {subTabOrders.map((row, idx) => {
                        const statusColors = getStatusColorAndBg(row.status);
                        const amt = calculateOrderAmount(row);
                        return (
                          <tr key={idx}>
                            <td style={{color:'#0d47a1', fontWeight: 800}}>{getCleanOrderNo(row.orderNo, row.id)}</td>
                            <td>{row.date}<span style={{color:'#94a3b8',fontSize:'0.65rem',display:'block',marginTop:'2px'}}>{row.time}</span></td>
                            <td>{row.partyName}</td>
                            <td><span className="chip-status" style={{backgroundColor:statusColors.bg,color:statusColors.color}}>{row.status}</span></td>
                            <td style={{textAlign:'right', fontWeight: 800}}>{"\u20B9"} {amt.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                          </tr>
                        );
                      })}
                      {subTabOrders.length === 0 && (
                        <tr><td colSpan="5" style={{textAlign:'center',color:'#94a3b8'}}>No matching records found</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="report-section-card">
                <div className="chart-header">
                  <h3 className="section-title">Territory-wise</h3>
                  <select className="chart-select" value={selectedState} onChange={e => setSelectedState(e.target.value)}>
                    {Object.keys(INDIA_STATES).map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="map-wrapper">
                  <div style={{ width: '100%', height: '280px', maxWidth: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {(() => {
                      const st = INDIA_STATES[selectedState];
                      return (
                        <ComposableMap projection="geoMercator" width={300} height={260} style={{width:'100%',height:'100%',maxWidth:'100%',maxHeight:'100%'}} projectionConfig={{center:st.center,scale:st.scale}}>
                          <Geographies geography={`https://cdn.jsdelivr.net/gh/udit-001/india-maps-data@ef25ebc/geojson/states/${st.slug}.geojson`}>
                            {({ geographies }) =>
                              geographies.map((geo) => {
                                const distName = geo.properties.district || '';
                                const count = getDistrictCountMr(distName);
                                const fill = getColorForCount(count);
                                return (
                                  <Geography 
                                    key={geo.rsmKey} 
                                    geography={geo} 
                                    fill={fill} 
                                    stroke="#ffffff" 
                                    strokeWidth={0.6} 
                                    style={{
                                      default: { outline: 'none' },
                                      hover: { fill: '#d32f2f', outline: 'none', cursor: 'pointer' },
                                      pressed: { outline: 'none' }
                                    }}
                                    onMouseEnter={(e) => {
                                      setTooltipContent({
                                        name: distName,
                                        count,
                                        x: e.clientX,
                                        y: e.clientY
                                      });
                                    }}
                                    onMouseMove={(e) => {
                                      setTooltipContent(prev => prev ? { ...prev, x: e.clientX, y: e.clientY } : null);
                                    }}
                                    onMouseLeave={() => {
                                      setTooltipContent(null);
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
                  <div className="map-legend">
                    {legendItems.map(leg => (
                      <div className="legend-item" key={leg.label}>
                        <div className="legend-color" style={{backgroundColor:leg.color}} />
                        <span className="legend-text">{leg.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="table-container" style={{marginTop:'8px'}}>
                  <table className="report-table">
                    <thead><tr><th>Territory</th><th style={{textAlign:'right'}}>Orders</th></tr></thead>
                    <tbody>
                      {mrTerritoryData.map((row, idx) => (
                        <tr key={idx}><td>{row.t}</td><td style={{textAlign:'right',color:'#0d47a1'}}>{row.o}</td></tr>
                      ))}
                      {mrTerritoryData.length === 0 && (
                        <tr><td colSpan="2" style={{textAlign:'center',color:'#94a3b8'}}>No territory records in range</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="report-section-card">
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <h3 className="section-title">Day Wise Order Report</h3>
                  <div style={{display:'flex',alignItems:'center',gap:'4px'}}>
                    <div style={{width:8,height:8,backgroundColor:'#1e73be'}} />
                    <span style={{fontSize:'0.66rem',color:'#64748b',fontWeight:800}}>Orders</span>
                  </div>
                </div>
                <div style={{width:'100%',flexGrow:1,height:'140px'}}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={mrDayWiseBarData} margin={{top:15,right:5,bottom:15,left:20}}>
                      <CartesianGrid vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:9,fill:'#94a3b8',fontWeight:700}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fontSize:9,fill:'#94a3b8',fontWeight:700}} />
                      <Bar dataKey="val" radius={[10,10,0,0]} fill="#1e73be" maxBarSize={20}>
                        <LabelList dataKey="val" position="top" style={{fontSize:11,fill:'#1e293b',fontWeight:800}} />
                      </Bar>
                      <Tooltip cursor={{fill:'rgba(0,0,0,0.03)'}} contentStyle={{fontSize:11,borderRadius:6,border:'1px solid #e2e8f0'}} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Reports;

import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config';
import * as XLSX from 'xlsx';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { IconButton } from '@mui/material';
import CustomNotification from '../components/CustomNotification';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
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
  let arr = [];
  if (Array.isArray(val)) {
    arr = val;
  } else if (typeof val === 'string') {
    try {
      const p = JSON.parse(val);
      arr = Array.isArray(p) ? p : (p ? [p] : []);
    } catch {
      arr = val ? [val] : [];
    }
  } else if (val && typeof val === 'object') {
    arr = [val];
  } else {
    arr = [];
  }

  const isItemList = arr.length > 0 && arr.some(x => x && (x.category !== undefined || x.item !== undefined || x.name !== undefined));
  if (isItemList) {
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
  }
  return arr;
};

const formatOrderNoForDisplay = (order) => {
  if (!order) return '';
  if (order.orderNo) {
    return order.orderNo.includes('/') ? order.orderNo.split('/')[0] : order.orderNo;
  }
  return '';
};

const openAttachmentInNewTab = (url) => {
  if (!url) return;
  if (url.startsWith('data:')) {
    try {
      const parts = url.split(';base64,');
      const contentType = parts[0].split(':')[1];
      const raw = window.atob(parts[1]);
      const rawLength = raw.length;
      const uInt8Array = new Uint8Array(rawLength);
      
      for (let i = 0; i < rawLength; ++i) {
        uInt8Array[i] = raw.charCodeAt(i);
      }
      
      const blob = new Blob([uInt8Array], { type: contentType });
      const blobUrl = URL.createObjectURL(blob);
      window.open(blobUrl, '_blank');
    } catch (e) {
      console.error("Blob conversion failed:", e);
      const newTab = window.open();
      if (newTab) {
        newTab.document.write(`<iframe src="${url}" style="width:100%; height:100%; border:none;"></iframe>`);
      }
    }
  } else {
    window.open(url, '_blank');
  }
};

const getOrderQty = (order) => {
  if (!order) return 0;
  const groupsList = normalizeArr(order.groups);
  if (groupsList.length > 0) {
    return groupsList.reduce((sum, g) => sum + (parseInt(g.count) || 0), 0);
  }
  const itemsList = normalizeArr(order.items);
  return itemsList.reduce((sum, i) => sum + (parseInt(i.qty || i.quantity) || 0), 0);
};

const DispatchReport = () => {
  const [orders, setOrders] = useState([]);
  const [parties, setParties] = useState([]);
  const [mrs, setMrs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedState, setSelectedState] = useState('Bihar');
  const [hoveredGeo, setHoveredGeo] = useState(null);

  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [selectedParty, setSelectedParty] = useState(null);
  const [selectedMr, setSelectedMr] = useState(null);

  // Custom Notifications
  const [notification, setNotification] = useState({ open: false, title: '', message: '', type: 'success' });
  const showNotification = (title, message, type = 'success') => {
    setNotification({ open: true, title, message, type });
  };
  const closeNotification = () => setNotification(prev => ({ ...prev, open: false }));

  // Detailed Modal View
  const [selectedViewOrder, setSelectedViewOrder] = useState(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    setActivePhotoIndex(0);
  }, [selectedViewOrder]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [orderRes, partyRes, mrRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/orders`),
        fetch(`${API_BASE_URL}/api/parties`),
        fetch(`${API_BASE_URL}/api/mrs`)
      ]);

      if (orderRes.ok) {
        const data = await orderRes.json();
        // Filter only dispatched from lab orders
        const dispatched = data.filter(o => String(o.status || '').toLowerCase() === 'dispatched' || String(o.status || '').toLowerCase() === 'dispatched from lab');
        setOrders(dispatched);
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
      console.error('Error fetching dispatch report data:', error);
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
  };

  // Filter Logic
  const filteredOrders = orders.filter(o => {
    if (!o) return false;

    // Search Match
    const orderNoStr = String(o.orderNo || o.id || '').toLowerCase();
    const partyNameStr = String(o.partyName || '').toLowerCase();
    const mrNameStr = String(o.mrName || '').toLowerCase();
    const searchLower = searchTerm.toLowerCase();

    const matchesSearch = !searchTerm || 
      orderNoStr.includes(searchLower) ||
      partyNameStr.includes(searchLower) ||
      mrNameStr.includes(searchLower);

    // Date Range Match
    let matchesDate = true;
    if (o.date) {
      const orderDateObj = new Date(o.date);
      if (fromDate) {
        const fromDateObj = new Date(fromDate);
        fromDateObj.setHours(0, 0, 0, 0);
        if (orderDateObj < fromDateObj) matchesDate = false;
      }
      if (toDate) {
        const toDateObj = new Date(toDate);
        toDateObj.setHours(23, 59, 59, 999);
        if (orderDateObj > toDateObj) matchesDate = false;
      }
    }

    // Party Match
    const matchesParty = !selectedParty || String(o.partyName || '').toLowerCase() === String(selectedParty.name || '').toLowerCase();

    // MR Match
    let matchesMr = true;
    if (selectedMr) {
      const selectedMrName = selectedMr.user?.name || selectedMr.name || '';
      matchesMr = String(o.mrName || '').toLowerCase().includes(selectedMrName.toLowerCase());
    }

    return matchesSearch && matchesDate && matchesParty && matchesMr;
  });

  // Calculate Metrics
  const totalOrdersCount = filteredOrders.length;
  const totalItemsCount = filteredOrders.reduce((sum, o) => {
    const itemsList = normalizeArr(o.items);
    return sum + itemsList.length;
  }, 0);
  const totalQtyCount = filteredOrders.reduce((sum, o) => {
    return sum + getOrderQty(o);
  }, 0);

  // Chart data calculations
  const getMrPieData = () => {
    const groups = {};
    filteredOrders.forEach(o => {
      const mr = o.mrName || 'Unknown';
      groups[mr] = (groups[mr] || 0) + 1;
    });
    return Object.keys(groups).map(mr => ({
      name: mr,
      value: groups[mr]
    })).sort((a, b) => b.value - a.value).slice(0, 5);
  };
  const pieData = getMrPieData();
  const COLORS = ['#0d47a1', '#16a34a', '#ea580c', '#8b5cf6', '#dc2626'];

  const getTrendData = () => {
    const groups = {};
    filteredOrders.forEach(o => {
      if (!o.date) return;
      const qty = getOrderQty(o);
      groups[o.date] = (groups[o.date] || 0) + qty;
    });
    return Object.keys(groups).map(date => ({
      date,
      Quantity: groups[date]
    })).sort((a, b) => new Date(a.date) - new Date(b.date)).slice(-7);
  };
  const trendData = getTrendData();

  const getTopPartiesData = () => {
    const partiesMap = {};
    filteredOrders.forEach(o => {
      const name = o.partyName || 'Unknown';
      const qty = getOrderQty(o);
      partiesMap[name] = (partiesMap[name] || 0) + qty;
    });
    return Object.keys(partiesMap).map(name => ({
      name,
      qty: partiesMap[name]
    })).sort((a, b) => b.qty - a.qty).slice(0, 5);
  };
  const topPartiesData = getTopPartiesData();

  const getOrderAllAttachments = (o) => {
    if (!o) return [];
    const list = [];

    const isValidAttachment = (val) => {
      if (!val) return false;
      if (typeof val === 'string') {
        const s = val.trim();
        if (s.length < 5) return false;
        const lower = s.toLowerCase();
        if (lower === 'attached order photo' || lower === 'attached order document' || lower === 'null' || lower === 'undefined') return false;
        return true;
      }
      if (typeof val === 'object' && val !== null) {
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
      : (o.photoUrl ? [o.photoUrl] : [])).filter(isValidAttachment);

    const rawDocs = Array.isArray(o.documents) ? o.documents : (typeof o.documents === 'string' ? (JSON.parse(o.documents) || []) : []);
    const docs = rawDocs.filter(isValidAttachment);

    let rawInvDocs = [];
    if (Array.isArray(o.invoices)) {
      o.invoices.forEach((inv) => {
        const d = Array.isArray(inv.documents) ? inv.documents : (typeof inv.documents === 'string' ? (JSON.parse(inv.documents) || []) : []);
        rawInvDocs = rawInvDocs.concat(d);
      });
    }
    const invDocs = rawInvDocs.filter(isValidAttachment);

    const pdfPhotosCount = photos.filter(p => typeof p === 'string' && (p.startsWith('data:application/pdf') || p.toLowerCase().includes('.pdf') || p.startsWith('data:octet-stream'))).length;
    const imgPhotosCount = photos.length - pdfPhotosCount;

    let pdfIdx = 0;
    let imgIdx = 0;

    photos.forEach((p, idx) => {
      const isPdf = typeof p === 'string' && (p.startsWith('data:application/pdf') || p.toLowerCase().includes('.pdf') || p.startsWith('data:octet-stream'));
      const orderIdStr = o.dbId || o.id;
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
      const type = typeof d === 'object' && d !== null ? (d.type || '') : '';
      return (typeof dUrl === 'string' && (dUrl.startsWith('data:application/pdf') || dUrl.toLowerCase().includes('.pdf'))) || dName.toLowerCase().endsWith('.pdf') || type === 'GST' || type === 'GIST';
    }).length;
    const otherDocsCount = docs.length - pdfDocsCount;

    let docPdfIdx = 0;
    let docOtherIdx = 0;

    docs.forEach((d, idx) => {
      const dUrl = typeof d === 'object' && d !== null ? (d.dataUrl || d.url) : d;
      const customName = typeof d === 'object' && d !== null && d.name ? d.name.trim() : null;
      const isPdf = (typeof dUrl === 'string' && (dUrl.startsWith('data:application/pdf') || dUrl.toLowerCase().includes('.pdf'))) || (customName && customName.toLowerCase().endsWith('.pdf')) || (typeof d === 'object' && d !== null && (d.type === 'GST' || d.type === 'GIST'));
      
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

      const orderIdStr = o.dbId || o.id;
      const url = (dUrl && typeof dUrl === 'string' && (dUrl.startsWith('http://') || dUrl.startsWith('https://'))) ? dUrl : `${API_BASE_URL}/api/orders/${orderIdStr}/document?index=${idx}`;
      list.push({ url, label });
    });

    const invPdfCount = invDocs.filter(d => {
      const dUrl = typeof d === 'object' && d !== null ? (d.dataUrl || d.url || '') : (d || '');
      const dName = typeof d === 'object' && d !== null ? (d.name || '') : '';
      return (typeof dUrl === 'string' && (dUrl.startsWith('data:application/pdf') || dUrl.toLowerCase().includes('.pdf'))) || dName.toLowerCase().endsWith('.pdf');
    }).length;
    const invOtherCount = invDocs.length - invPdfCount;

    let invPdfIdx = 0;
    let invOtherIdx = 0;

    invDocs.forEach((d, idx) => {
      const dUrl = typeof d === 'object' && d !== null ? (d.dataUrl || d.url) : d;
      const customName = typeof d === 'object' && d !== null && d.name ? d.name.trim() : null;
      const isPdf = (typeof dUrl === 'string' && (dUrl.startsWith('data:application/pdf') || dUrl.toLowerCase().includes('.pdf'))) || (customName && customName.toLowerCase().endsWith('.pdf'));

      let label = '';
      if (customName) {
        label = customName.toLowerCase().startsWith('view') ? customName : `View ${customName}`;
      } else if (isPdf) {
        invPdfIdx++;
        label = invPdfCount > 1 ? `View Invoice PDF ${invPdfIdx}` : `View Invoice PDF`;
      } else {
        invOtherIdx++;
        label = invOtherCount > 1 ? `View Invoice Doc ${invOtherIdx}` : `View Invoice Doc`;
      }

      const orderIdStr = o.dbId || o.id;
      const url = (dUrl && typeof dUrl === 'string' && (dUrl.startsWith('http://') || dUrl.startsWith('https://'))) ? dUrl : `${API_BASE_URL}/api/orders/${orderIdStr}/document?index=${idx}`;
      list.push({ url, label });
    });

    return list;
  };

  // Styled Export to Excel (Similar to Challan style)
  const handleExportExcel = () => {
    if (filteredOrders.length === 0) {
      showNotification('Export Failed', 'There is no data available to export with the current filters.', 'info');
      return;
    }

    let rowsHtml = '';
    let totalAllQty = 0;
    let totalAllItems = 0;

    filteredOrders.forEach((o) => {
      const itemsList = normalizeArr(o.items);
      const totalOrderItems = itemsList.length;
      const totalOrderQty = getOrderQty(o);
      
      totalAllItems += totalOrderItems;
      totalAllQty += totalOrderQty;

      // Order Meta Row
      rowsHtml += `
        <tr style="height: 28px;">
          <td colspan="2" style="background-color: #e2e8f0; font-weight: bold; border: 1px solid #cbd5e1; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">ORDER NO: ${formatOrderNoForDisplay(o)}</td>
          <td colspan="2" style="background-color: #f1f5f9; border: 1px solid #cbd5e1; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Date: ${o.date} ${o.time || ''}</td>
          <td colspan="2" style="background-color: #f1f5f9; border: 1px solid #cbd5e1; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Status: Dispatched from Lab</td>
          <td colspan="2" style="background-color: #f1f5f9; border: 1px solid #cbd5e1; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px;">Party Name: ${o.partyName}</td>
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
            <td colspan="2" style="background-color: #f8fafc; border: 1px solid #cbd5e1; font-weight: bold; color: #475569; font-family: 'Segoe UI', Arial, sans-serif; padding: 6px; vertical-align: middle;">Attachment Link:</td>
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
      // Group packaging list
      const groupsList = normalizeArr(o.groups);
      if (groupsList.length > 0) {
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
        <td style="border: 2px solid #10b981; padding: 6px; color: #065f46; font-family: 'Segoe UI', Arial, sans-serif;" colspan="3">Total Dispatched from Lab Orders: ${filteredOrders.length}</td>
        <td style="border: 2px solid #10b981; padding: 6px; color: #065f46; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">Total Items Dispatched from Lab: ${totalAllItems}</td>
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
                <x:Name>Dispatched from Lab Report</x:Name>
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
              DR S C DEB HOMOEO LABORATORY PVT. LTD. - DISPATCHED ORDERS LOG REPORT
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
    link.setAttribute("download", `Dispatched_from_Lab_Orders_Report_${new Date().toISOString().split('T')[0]}.xls`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadPDF = () => {
    if (filteredOrders.length === 0) {
      showNotification('Export Failed', 'There is no data available to export with the current filters.', 'info');
      return;
    }

    let rowsHtml = '';
    let totalAllQty = 0;
    let totalAllItems = 0;

    filteredOrders.forEach((o, idx) => {
      const itemsList = normalizeArr(o.items);
      const totalOrderItems = itemsList.length;
      const totalOrderQty = getOrderQty(o);
      
      totalAllItems += totalOrderItems;
      totalAllQty += totalOrderQty;

      rowsHtml += `
        <tbody style="page-break-inside: avoid;">
          <!-- Order Header / Meta Block -->
          <tr style="background-color: #f8fafc;">
            <td colspan="10" style="border: 1px solid #cbd5e1; padding: 6px 10px; font-size: 8.5pt;">
              <div style="display: flex; flex-wrap: wrap; gap: 15px; font-weight: 600;">
                <div><strong>ORDER NO:</strong> <span style="color: #0d47a1;">${formatOrderNoForDisplay(o)}</span></div>
                <div><strong>DATE:</strong> ${o.date} ${o.time || ''}</div>
                <div><strong>PARTY NAME:</strong> ${o.partyName}</div>
                <div><strong>REPRESENTATIVE:</strong> ${o.mrName || '--'}</div>
              </div>
            </td>
          </tr>
      `;

      /*
      if (itemsList.length > 0) {
        rowsHtml += `
          <tr>
            <td colspan="10" style="border: 1px solid #cbd5e1; padding: 6px 10px 4px 10px;">
              <div style="font-size: 8pt; font-weight: 800; color: #475569; text-transform: uppercase; margin-bottom: 4px;">Items List:</div>
              <table style="width: 100%; border-collapse: collapse; font-size: 8pt; text-align: left;">
                <thead>
                  <tr style="background-color: #f1f5f9;">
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
                      <td style="padding: 4px 6px; font-weight: bold; color: #0d47a1; border: 1px solid #e2e8f0;">${item.item || item.name || '--'}</td>
                      <td style="padding: 4px 6px; border: 1px solid #e2e8f0;">${item.packingSize || item.packing || '--'}</td>
                      <td style="padding: 4px 6px; text-align: center; font-weight: bold; border: 1px solid #e2e8f0;">${item.qty || item.quantity || 0}</td>
                      <td style="padding: 4px 6px; color: #64748b; border: 1px solid #e2e8f0;">${item.remarks || '--'}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </td>
          </tr>
        `;
      }
      */

      const groupsList = normalizeArr(o.groups);
      if (groupsList.length > 0) {
        rowsHtml += `
          <tr>
            <td colspan="10" style="border: 1px solid #cbd5e1; padding: 6px 10px 4px 10px;">
              <div style="font-size: 8pt; font-weight: 800; color: #15803d; text-transform: uppercase; margin-bottom: 4px;">Group Packaging:</div>
              <table style="width: 100%; border-collapse: collapse; font-size: 8pt; text-align: left;">
                <thead>
                  <tr style="background-color: #f0fdf4;">
                    <th style="padding: 4px 6px; font-weight: bold; width: 30px; border: 1px solid #cbd5e1; color: #15803d;">Sl.</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1; color: #15803d;">Group Name</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1; color: #15803d;">Packing Size</th>
                    <th style="padding: 4px 6px; font-weight: bold; text-align: center; width: 50px; border: 1px solid #cbd5e1; color: #15803d;">Qty</th>
                    <th style="padding: 4px 6px; font-weight: bold; border: 1px solid #cbd5e1; color: #15803d;">Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  ${groupsList.map((grp, gIdx) => {
                    const gName = grp.name === 'D' ? 'D - DILUTION' : grp.name === 'M' ? 'M - MOTHER TINCTURE' : grp.name === 'B' ? 'B - BIOCHEMIC' : grp.name === 'DD' ? 'DD - 3 DILUTION' : grp.name;
                    return `
                      <tr>
                        <td style="padding: 4px 6px; border: 1px solid #e2e8f0; color: #15803d;">${gIdx + 1}</td>
                        <td style="padding: 4px 6px; font-weight: bold; border: 1px solid #e2e8f0; color: #15803d;">${gName}</td>
                        <td style="padding: 4px 6px; border: 1px solid #e2e8f0; color: #0d47a1; font-weight: 700;">${grp.size || '--'}</td>
                        <td style="padding: 4px 6px; text-align: center; font-weight: bold; border: 1px solid #e2e8f0; color: #d32f2f;">${grp.count || 0}</td>
                        <td style="padding: 4px 6px; color: #64748b; border: 1px solid #e2e8f0;">${grp.remarks || '--'}</td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </td>
          </tr>
        `;
      }

      rowsHtml += `
          <!-- Summary Row for this Order -->
          <tr style="background-color: #fafafa;">
            <td colspan="10" style="border: 1px solid #cbd5e1; padding: 6px 10px; font-size: 8.5pt; font-weight: 700; text-align: right;">
              Total Unique Items: <span style="color: #0d47a1;">${totalOrderItems}</span> | 
              Total Order Quantity: <span style="color: #0d47a1;">${totalOrderQty}</span>
            </td>
          </tr>
          <tr style="height: 12px;"><td colspan="10" style="border: none;"></td></tr>
        </tbody>
      `;
    });

    const reportTitle = 'Dispatched from Lab Orders Report';
    const filename = `Dispatched_Orders_Report_${new Date().toISOString().split('T')[0]}.pdf`;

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
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8pt; font-weight: 700; color: #475569; background-color: #f8fafc; text-transform: uppercase; width: 22%;">Total Orders</td>
            <td style="border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt; font-weight: 600;">${filteredOrders.length}</td>
          </tr>
        </table>

        <!-- Main Body -->
        <div style="font-size: 10pt; font-weight: 800; color: #1e293b; text-transform: uppercase; letter-spacing: 0.5px; margin: 20px 0 8px 0; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 3px;">Detailed Orders Log</div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          ${rowsHtml}
        </table>

        <!-- Grand Total Banner -->
        <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
          <tr style="background-color: #f8fafc; font-weight: bold;">
            <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 9.5pt;">Total Orders: ${filteredOrders.length}</td>
            <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 9.5pt;">Total Unique Items: ${totalAllItems}</td>
            <td style="border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 9.5pt; text-align: right;">Total Quantity: ${totalAllQty}</td>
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

  // Print Order Function (A4 size fitted layout)
  const handlePrintOrder = (order) => {
    const itemsList = normalizeArr(order.items);
    const totalItems = itemsList.length;
    const totalQty = getOrderQty(order);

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
        <title>Order - ${formatOrderNoForDisplay(order)}</title>
        <style>
          body { font-family: 'Segoe UI', Calibri, Arial, sans-serif; margin: 0; padding: 25px; color: #1e293b; }
          .logo-area { display: flex; align-items: flex-start; gap: 15px; margin-bottom: 25px; }
          .company-title { font-size: 13.5px; font-weight: bold; color: #000000; margin: 0; text-transform: none; font-family: 'Segoe UI', sans-serif; text-align: left; }
          .company-subtitle { font-size: 9.5px; color: #444444; margin: 0; font-weight: 500; line-height: 1.3; font-family: 'Segoe UI', sans-serif; text-align: left; }
          .doc-title { font-size: 13pt; font-weight: 800; text-align: center; margin-top: 15px; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 1px; color: #1e293b; border-bottom: 2px solid #0f172a; padding-bottom: 5px; }
          
          .meta-table { width: 100%; border-collapse: collapse; margin-bottom: 25px; }
          .meta-table td { border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9.5pt; vertical-align: middle; }
          .meta-label { font-weight: 700; color: #475569; width: 18%; background-color: #f8fafc; text-transform: uppercase; font-size: 8pt; letter-spacing: 0.3px; }
          .meta-val { color: #0f172a; font-weight: 600; }
          
          .section-title { font-size: 10pt; font-weight: 800; color: #0d47a1; text-transform: uppercase; letter-spacing: 0.5px; margin: 25px 0 8px 0; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 3px; }
          
          .data-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
          .data-table th { background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 8.5pt; font-weight: 800; text-transform: uppercase; color: #475569; text-align: left; letter-spacing: 0.3px; }
          .data-table td { border: 1px solid #cbd5e1; padding: 7px 10px; font-size: 9pt; color: #1e293b; }
          
          .summary-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          .summary-table td { border: 1px solid #cbd5e1; padding: 10px 12px; font-size: 10pt; font-weight: bold; background-color: #f8fafc; }
          
          .footer-signs { width: 100%; margin-top: 65px; border: none; }
          .sign-cell { width: 50%; text-align: center; font-size: 9.5pt; font-weight: bold; color: #475569; }
          .sign-line { width: 170px; border-bottom: 1.5px solid #94a3b8; margin: 0 auto 8px auto; }
          
          @media print {
            body { padding: 5px; }
            .meta-table td, .data-table th, .data-table td, .summary-table td { border-color: #000 !important; }
            .company-title { color: #000 !important; }
            .section-title { color: #000 !important; border-bottom-color: #000 !important; }
            @page { size: A4; margin: 12mm 10mm; }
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
        
        <div class="doc-title">Dispatched from Lab Order Invoice Summary</div>
        
        <table class="meta-table">
          <tr>
            <td class="meta-label">Order No.</td>
            <td class="meta-val" style="color: #d32f2f; font-weight: 800; font-size: 10.5pt;">${formatOrderNoForDisplay(order)}</td>
            <td class="meta-label">Order Date</td>
            <td class="meta-val">${order.date} ${order.time || ''}</td>
          </tr>
          <tr>
            <td class="meta-label">Party Name</td>
            <td class="meta-val" style="font-weight: bold; color: #0d47a1; font-size: 10pt;">${order.partyName}</td>
            <td class="meta-label">City/Territory</td>
            <td class="meta-val">${order.city || '--'}</td>
          </tr>
          <tr>
            <td class="meta-label">Sales Rep (MR)</td>
            <td class="meta-val">${order.mrName || '--'}</td>
            <td class="meta-label">MR Code</td>
            <td class="meta-val">${order.mrCode || '--'}</td>
          </tr>
          <tr>
            <td class="meta-label">Current Status</td>
            <td class="meta-val" colspan="3" style="color: #16a34a; font-weight: bold; text-transform: uppercase;">${order.status}</td>
          </tr>
          ${order.remarks ? `
          <tr>
            <td class="meta-label">Remarks</td>
            <td class="meta-val" colspan="3">${order.remarks}</td>
          </tr>
          ` : ''}
        </table>

        <!-- Order Items Table -->
        <div class="section-title">Dispatched from Lab Order Items</div>
        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 40px; text-align: center;">Sl.</th>
              <th>Category</th>
              <th>Item Name</th>
              <th>Packing Size</th>
              <th style="width: 70px; text-align: center;">Qty</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            ${itemsList.map((item, idx) => `
              <tr>
                <td style="text-align: center;">${idx + 1}</td>
                <td style="font-weight: bold; color: #475569;">${item.category || '--'}</td>
                <td style="font-weight: bold; color: #0d47a1;">${item.item || item.name}</td>
                <td>${item.packingSize || item.packing || '--'}</td>
                <td style="text-align: center; font-weight: bold; color: #d32f2f;">${item.qty || item.quantity || 0}</td>
                <td>${item.remarks || '--'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <!-- Group Packaging Size Entries -->
        ${normalizeArr(order.groups).length > 0 ? `
          <div class="section-title">Dispatched from Lab Packing Groups</div>
          <table class="data-table">
            <thead>
              <tr>
                <th style="width: 40px; text-align: center;">Sl.</th>
                <th>Group Name</th>
                <th>Packing Size</th>
                <th style="width: 80px; text-align: center;">Qty</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              ${normalizeArr(order.groups).map((grp, idx) => `
                <tr>
                  <td style="text-align: center;">${idx + 1}</td>
                  <td style="font-weight: bold; color: #475569;">${grp.name === 'D' ? 'D - DILUTION' : grp.name === 'M' ? 'M - MOTHER TINCTURE' : grp.name === 'B' ? 'B - BIOCHEMIC' : grp.name === 'DD' ? 'DD - 3 DILUTION' : grp.name}</td>
                  <td style="font-weight: bold; color: #0d47a1;">${grp.size || '--'}</td>
                  <td style="text-align: center; font-weight: bold; color: #d32f2f;">${grp.count}</td>
                  <td>${grp.remarks || '--'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        ` : ''}

        <table class="summary-table">
          <tr>
            <td>Total Items: <span style="color: #0d47a1;">${totalItems}</span></td>
            <td style="text-align: right;">Total Quantity Dispatched from Lab: <span style="color: #d32f2f;">${totalQty}</span></td>
          </tr>
        </table>

        <!-- Order Photo Attachment (Print) -->
        ${(() => {
          const orderPhotos = Array.isArray(order.photos) && order.photos.length > 0 
            ? order.photos 
            : (order.photoUrl ? [order.photoUrl] : []);
          
          if (orderPhotos.length === 0) return '';
          
          let photosHtml = '<div class="section-title">Prescription / Order Attachment(s)</div>';
          orderPhotos.forEach((pUrl, pIdx) => {
            const isPdf = pUrl && (pUrl.startsWith('data:application/pdf') || pUrl.toLowerCase().includes('.pdf') || pUrl.startsWith('data:octet-stream'));
            if (isPdf) {
              photosHtml += `
                <div style="text-align: center; margin-top: 10px; margin-bottom: 20px; page-break-inside: avoid;">
                  <a href="${API_BASE_URL}/api/orders/${order.dbId || order.id}/photo?index=${pIdx}" target="_blank" rel="noopener noreferrer" style="color: #0d47a1; font-weight: 700; font-size: 10pt; text-decoration: underline;">Click to View PDF Attachment ${pIdx + 1}</a>
                </div>
              `;
            } else {
              photosHtml += `
                <div style="text-align: center; margin-top: 10px; margin-bottom: 20px; border: 1px solid #cbd5e1; border-radius: 8px; padding: 15px; page-break-inside: avoid; background-color: #f8fafc;">
                  <img src="${pUrl}" style="max-width: 100%; max-height: 420px; object-fit: contain; border-radius: 4px;" />
                </div>
              `;
            }
          });
          return photosHtml;
        })()}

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
        <div style={{ fontSize: '0.88rem', color: '#64748b', fontWeight: 700 }}>Loading dispatched from lab orders report...</div>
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
          background-color: rgba(37, 99, 235, 0.08);
          color: #2563eb;
          border: 1px solid rgba(37, 99, 235, 0.15);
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
          max-width: 800px;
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
          <h2>Dispatched from Lab Orders Report</h2>
          <p>Analyze and manage dispatched from lab sales orders, view products, and download formatted sheets.</p>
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
        <div className="kpi-card" style={{ borderLeft: '4px solid #2563eb' }}>
          <span className="kpi-label">Dispatched from Lab Orders</span>
          <span className="kpi-value" style={{ color: '#2563eb' }}>{totalOrdersCount}</span>
        </div>
        <div className="kpi-card" style={{ borderLeft: '4px solid #0d47a1' }}>
          <span className="kpi-label">Total Unique Items</span>
          <span className="kpi-value" style={{ color: '#0d47a1' }}>{totalItemsCount}</span>
        </div>
        <div className="kpi-card" style={{ borderLeft: '4px solid #d32f2f' }}>
          <span className="kpi-label">Total Dispatched from Lab Quantity</span>
          <span className="kpi-value" style={{ color: '#d32f2f' }}>{totalQtyCount}</span>
        </div>
      </div>

      {/* Visual Analytics Dashboard Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginBottom: '24px' }}>
        
        {/* Trend Analysis Card */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', minHeight: '280px' }}>
          <h4 style={{ margin: '0 0 16px 0', fontSize: '0.8rem', fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Dispatched from Lab Qty Trend (Last 7 Days)
          </h4>
          <div style={{ height: '220px', width: '100%', flexGrow: 1 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={9} fontWeight={600} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={9} fontWeight={600} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="Quantity" stroke="#d32f2f" strokeWidth={2.5} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution Donut Card */}
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', minHeight: '280px' }}>
          <h4 style={{ margin: '0 0 16px 0', fontSize: '0.8rem', fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            MR-Wise Dispatched from Lab Distribution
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
                  <span>{item.name}: {item.value} ({totalOrdersCount > 0 ? Math.round(item.value / totalOrdersCount * 100) : 0}%)</span>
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
                          
                          // Check active orders count
                          const ordersInGeo = filteredOrders.filter(o => {
                            const cityVal = String(o.city || '').trim().toLowerCase();
                            const terrVal = String(o.territory || '').trim().toLowerCase();
                            const dist = districtName.toLowerCase();
                            
                            const matchCity = cityVal && cityVal !== '-' && cityVal !== '--' && cityVal !== 'n/a' && 
                              (cityVal.includes(dist) || dist.includes(cityVal));
                            const matchTerr = terrVal && terrVal !== '-' && terrVal !== '--' && terrVal !== 'n/a' && 
                              (terrVal.includes(dist) || dist.includes(terrVal));
                            
                            return matchCity || matchTerr;
                          });
                          const count = ordersInGeo.length;
                          const hasOrders = count > 0;
                          
                          // Color Coding (Red theme for Dispatch)
                          const fillColor = hasOrders ? '#d32f2f' : '#e2e8f0';

                          return (
                            <Geography 
                              key={geo.rsmKey} 
                              geography={geo} 
                              fill={fillColor} 
                              stroke="#ffffff" 
                              strokeWidth={0.6} 
                              style={{
                                default: { outline: 'none' },
                                hover: { fill: '#1e293b', outline: 'none', cursor: 'pointer' },
                                pressed: { outline: 'none' }
                              }}
                              onMouseEnter={(e) => {
                                setHoveredGeo({
                                  name: districtName,
                                  count,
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
              {[{ label: 'Dispatched from Lab', color: '#d32f2f' }, { label: 'No Activity', color: '#e2e8f0' }].map(leg => (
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
            Top 5 Parties (By Qty)
          </h4>
          <div style={{ flexGrow: 1, overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.74rem', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1.5px solid #e2e8f0', color: '#64748b', fontWeight: 800 }}>
                  <th style={{ padding: '6px 0', fontWeight: 800 }}>Party Name</th>
                  <th style={{ padding: '6px 0', textAlign: 'right', fontWeight: 800 }}>Total Qty</th>
                </tr>
              </thead>
              <tbody>
                {topPartiesData.map((party, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '8px 0', fontWeight: 700, color: '#1e293b' }}>{party.name}</td>
                    <td style={{ padding: '8px 0', textAlign: 'right', fontWeight: 800, color: '#d32f2f' }}>
                      {party.qty}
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
                placeholder="Search Order No..." 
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
        </div>

        {/* Clear Filter Button */}
        {(searchTerm || fromDate || toDate || selectedParty || selectedMr) && (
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
              <th>Order ID</th>
              <th>Order Date</th>
              <th>Party / Customer Name</th>
              <th>City / Territory</th>
              <th>MR Name</th>
              <th style={{ textAlign: 'center' }}>Items</th>
              <th style={{ textAlign: 'center' }}>Total Qty</th>
              <th>Status</th>
              <th style={{ textAlign: 'center', width: '80px' }}>Details</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order, idx) => {
              const itemsList = normalizeArr(order.items);
              const orderQty = getOrderQty(order);
              return (
                <tr key={order.id}>
                  <td>{idx + 1}</td>
                  <td style={{ color: '#d32f2f', fontWeight: 800 }}>{formatOrderNoForDisplay(order)}</td>
                  <td>{order.date} {order.time || ''}</td>
                  <td style={{ fontWeight: 800 }}>{order.partyName}</td>
                  <td>{order.city || '--'}</td>
                  <td>{order.mrName || '--'}</td>
                  <td style={{ textAlign: 'center' }}>{itemsList.length}</td>
                  <td style={{ textAlign: 'center', fontWeight: 700 }}>{orderQty}</td>
                  <td>
                    <span className="status-pill">
                      {order.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <IconButton size="small" title="View Order details" onClick={() => setSelectedViewOrder(order)}>
                      <EyeIcon />
                    </IconButton>
                  </td>
                </tr>
              );
            })}
            {filteredOrders.length === 0 && (
              <tr>
                <td colSpan="10" style={{ textAlign: 'center', padding: '36px', color: '#64748b', fontWeight: 600 }}>
                  {loading ? 'Fetching dispatched from lab orders from database...' : 'No dispatched from lab orders match the specified filter conditions.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Dialog for detailed view */}
      {selectedViewOrder && (() => {
        const viewOrder = {
          ...selectedViewOrder,
          items: normalizeArr(selectedViewOrder.items)
        };
        const orderQty = getOrderQty(viewOrder);
        return (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <div>
                <span className="status-pill" style={{ marginBottom: '8px' }}>
                  {viewOrder.status}
                </span>
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 900, color: '#0f172a' }}>
                  Order Details: {formatOrderNoForDisplay(viewOrder)}
                </h3>
              </div>
              <button className="close-btn" onClick={() => setSelectedViewOrder(null)}>×</button>
            </div>
            
            <div className="modal-body">
              <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
                <div style={{ flex: '1 1 450px', minWidth: '0' }}>
                  {/* Basic Details Grid */}
                  <div className="detail-section-title">Order Specifications</div>
                  <div className="details-grid">
                    <div className="detail-item">
                      <span className="detail-label">Order Date</span>
                      <span className="detail-val">{viewOrder.date} {viewOrder.time || ''}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Party / Customer</span>
                      <span className="detail-val" style={{ color: '#0d47a1', fontWeight: 800 }}>{viewOrder.partyName}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">City / Territory</span>
                      <span className="detail-val">{viewOrder.city || '--'}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">MR Name</span>
                      <span className="detail-val">{viewOrder.mrName || '--'} ({viewOrder.mrCode || '--'})</span>
                    </div>
                  </div>
                  
                  {viewOrder.remarks && (
                    <div className="detail-item" style={{ marginTop: '12px', width: '100%', marginBottom: '16px' }}>
                      <span className="detail-label">Remarks</span>
                      <span className="detail-val" style={{ whiteSpace: 'pre-wrap' }}>{viewOrder.remarks}</span>
                    </div>
                  )}

                  {/* Items Table */}
                  <div style={{ marginTop: '24px' }}>
                    <div className="detail-section-title">Order Items Included</div>
                    <div className="table-card-container">
                      <table className="challan-table">
                        <thead>
                          <tr>
                            <th>Sl.</th>
                            <th>Category</th>
                            <th>Item Name</th>
                            <th>Packing Size</th>
                            <th>Bio</th>
                            <th>Dilution</th>
                            <th>MT</th>
                            <th style={{ textAlign: 'center' }}>Qty</th>
                            <th>Remarks</th>
                          </tr>
                        </thead>
                        <tbody>
                          {viewOrder.items.map((item, idx) => (
                            <tr key={idx}>
                              <td>{idx + 1}</td>
                              <td style={{ fontWeight: 700, color: '#475569' }}>{item.category}</td>
                              <td style={{ color: '#0d47a1', fontWeight: 800 }}>{item.item || item.name}</td>
                              <td>{item.packingSize || item.packing || '--'}</td>
                              <td>{item.bio || '--'}</td>
                              <td>{item.dilution || '--'}</td>
                              <td>{item.mt || '--'}</td>
                              <td style={{ textAlign: 'center', fontWeight: 700, color: '#d32f2f' }}>{item.qty || item.quantity}</td>
                              <td>{item.remarks || '--'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Group Packaging Size Entries Table */}
                  {normalizeArr(viewOrder.groups).length > 0 && (
                    <div style={{ marginTop: '24px' }}>
                      <div className="detail-section-title">Group Packing Size Entries</div>
                      <div className="table-card-container">
                        <table className="challan-table">
                          <thead>
                            <tr>
                              <th>Sl.</th>
                              <th>Group Name</th>
                              <th>Packing Size</th>
                              <th style={{ textAlign: 'center' }}>Qty</th>
                              <th>Remarks</th>
                            </tr>
                          </thead>
                          <tbody>
                            {normalizeArr(viewOrder.groups).map((grp, idx) => (
                              <tr key={idx}>
                                <td>{idx + 1}</td>
                                <td style={{ fontWeight: 700, color: '#475569' }}>{grp.name === 'D' ? 'D - DILUTION' : grp.name === 'M' ? 'M - MOTHER TINCTURE' : grp.name === 'B' ? 'B - BIOCHEMIC' : grp.name === 'DD' ? 'DD - 3 DILUTION' : grp.name}</td>
                                <td style={{ color: '#0d47a1', fontWeight: 800 }}>{grp.size || '--'}</td>
                                <td style={{ textAlign: 'center', fontWeight: 700, color: '#d32f2f' }}>{grp.count}</td>
                                <td>{grp.remarks || '--'}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Column: Prescription Image Preview */}                {/* Right Column: Prescription Image Preview */}
                {(() => {
                  const photoList = Array.isArray(viewOrder.photos) && viewOrder.photos.length > 0
                    ? viewOrder.photos
                    : (viewOrder.photoUrl ? [viewOrder.photoUrl] : []);
                  
                  if (photoList.length === 0) return null;
                  
                  const currentPhoto = photoList[activePhotoIndex] || viewOrder.photoUrl;

                  return (
                    <div style={{ flex: '0 0 280px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div className="detail-section-title">Prescription / Order Attachment</div>
                      <div style={{ 
                        border: '1px solid #cbd5e1', 
                        borderRadius: '8px', 
                        padding: '8px', 
                        backgroundColor: '#f8fafc', 
                        textAlign: 'center', 
                        height: '360px', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        overflow: 'hidden',
                        position: 'relative'
                      }}>
                        {(() => {
                          const isPdf = currentPhoto && (currentPhoto.startsWith('data:application/pdf') || currentPhoto.toLowerCase().includes('.pdf') || currentPhoto.startsWith('data:octet-stream'));
                          return isPdf ? (
                            <iframe 
                              src={currentPhoto} 
                              title="Order Sheet Attachment PDF" 
                              style={{ width: '100%', height: '100%', border: 'none', borderRadius: '4px', cursor: 'pointer' }} 
                              onClick={() => openAttachmentInNewTab(currentPhoto)}
                            />
                          ) : (
                            <img 
                              src={currentPhoto} 
                              alt="Order Attachment" 
                              style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', borderRadius: '4px', cursor: 'pointer' }}
                              onClick={() => openAttachmentInNewTab(currentPhoto)}
                              title="Click to view full size"
                            />
                          );
                        })()}

                        {/* Slider Navigation Arrows overlay inside the preview box */}
                        {photoList.length > 1 && (
                          <>
                            {/* Left Arrow Button */}
                            <button 
                              disabled={activePhotoIndex === 0}
                              onClick={(e) => { e.stopPropagation(); setActivePhotoIndex(prev => prev - 1); }}
                              style={{
                                position: 'absolute',
                                left: '8px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'rgba(255, 255, 255, 0.9)',
                                border: '1px solid #cbd5e1',
                                borderRadius: '50%',
                                width: '28px',
                                height: '28px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 'bold',
                                color: '#334155',
                                boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                                opacity: activePhotoIndex === 0 ? 0.3 : 1,
                                pointerEvents: activePhotoIndex === 0 ? 'none' : 'auto',
                                zIndex: 10
                              }}
                            >
                              &lt;
                            </button>
                            
                            {/* Right Arrow Button */}
                            <button 
                              disabled={activePhotoIndex >= photoList.length - 1}
                              onClick={(e) => { e.stopPropagation(); setActivePhotoIndex(prev => prev + 1); }}
                              style={{
                                position: 'absolute',
                                right: '8px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'rgba(255, 255, 255, 0.9)',
                                border: '1px solid #cbd5e1',
                                borderRadius: '50%',
                                width: '28px',
                                height: '28px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 'bold',
                                color: '#334155',
                                boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                                opacity: activePhotoIndex >= photoList.length - 1 ? 0.3 : 1,
                                pointerEvents: activePhotoIndex >= photoList.length - 1 ? 'none' : 'auto',
                                zIndex: 10
                              }}
                            >
                              &gt;
                            </button>

                            {/* Page Count Indicator */}
                            <div style={{
                              position: 'absolute',
                              bottom: '12px',
                              left: '50%',
                              transform: 'translateX(-50%)',
                              background: 'rgba(30, 41, 59, 0.85)',
                              color: 'white',
                              padding: '2px 8px',
                              borderRadius: '4px',
                              fontSize: '0.65rem',
                              fontWeight: 'bold',
                              pointerEvents: 'none',
                              zIndex: 10
                            }}>
                              {activePhotoIndex + 1} / {photoList.length}
                            </div>
                          </>
                        )}
                      </div>
                      <span style={{ fontSize: '0.65rem', color: '#64748b', textAlign: 'center', fontWeight: 600 }}>
                        {photoList.length > 1 ? 'Use arrows to slide. Click to view full screen.' : 'Click to view full screen.'}
                      </span>
                    </div>
                  );
                })()}
              </div>
            </div>

            <div className="modal-footer">
              <div className="modal-summary-text">
                Total Unique Items: <b>{viewOrder.items.length}</b> | 
                Total Dispatched from Lab Quantity: <b>{orderQty}</b>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                {/* <button className="btn-solid-action" onClick={() => handlePrintOrder(viewOrder)} style={{ background: '#0d47a1' }}>
                  Print Order
                </button> */}
                <button className="btn-solid-action" onClick={() => setSelectedViewOrder(null)} style={{ background: '#64748b' }}>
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
            {hoveredGeo.count > 0 ? (
              <div style={{ fontSize: '0.7rem' }}>Dispatched from Lab: <span style={{ color: '#10b981' }}>{hoveredGeo.count}</span></div>
            ) : (
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>No Dispatches from Lab</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DispatchReport;

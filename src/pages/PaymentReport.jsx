import React, { useState, useEffect, useCallback } from 'react';
import { API_BASE_URL } from '../config';
import {
  BarChart, Bar, XAxis, YAxis, LabelList,
  PieChart, Pie, Cell, Tooltip, Legend,
  ResponsiveContainer, LineChart, Line, CartesianGrid
} from 'recharts';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import {
  Box, Typography, Card, Grid, Button, Select, MenuItem,
  Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, Chip, CircularProgress, InputAdornment, TextField
} from '@mui/material';
import FilterListIcon  from '@mui/icons-material/FilterList';
import RefreshIcon     from '@mui/icons-material/Refresh';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import PaymentIcon     from '@mui/icons-material/Payment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import PauseCircleIcon from '@mui/icons-material/PauseCircle';
import BlockIcon       from '@mui/icons-material/Block';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import ClearIcon       from '@mui/icons-material/Clear';
import SearchIcon      from '@mui/icons-material/Search';

const API = `${API_BASE_URL}/api/payments`;

/* ─── Color helpers ─── */
const STATUS_COLORS = { Pending: '#f59e0b', 'On Hold': '#0ea5e9', Verified: '#22c55e', Rejected: '#ef4444' };
const MODE_COLORS   = ['#6366f1','#f59e0b','#22c55e','#ef4444','#0ea5e9','#8b5cf6','#ec4899','#14b8a6'];

/* ─── Custom donut label ─── */
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.05) return null;
  const RADIAN = Math.PI / 180;
  const r = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central"
      style={{ fontSize: '11px', fontWeight: 800 }}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

/* ─── Stat Card ─── */
const StatCard = ({ label, value, icon, color, bg, sub }) => (
  <Card sx={{
    borderRadius: 3, p: 2.5, border: `1.5px solid ${bg}`, bgcolor: 'white',
    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
    transition: 'all 0.2s', '&:hover': { boxShadow: '0 6px 24px rgba(0,0,0,0.09)', transform: 'translateY(-2px)' }
  }}>
    <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
      <Box>
        <Typography sx={{ color: '#64748b', fontWeight: 700, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: 0.5, mb: 0.5 }}>{label}</Typography>
        <Typography sx={{ fontWeight: 900, fontSize: '1.8rem', color: '#0f172a', lineHeight: 1.1 }}>{value}</Typography>
        {sub && <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600, mt: 0.5 }}>{sub}</Typography>}
      </Box>
      <Box sx={{ width: 44, height: 44, borderRadius: 2.5, bgcolor: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color, flexShrink: 0 }}>
        {icon}
      </Box>
    </Box>
  </Card>
);

export default function PaymentReport({ showToast }) {
  const [payments, setPayments]     = useState([]);
  const [loading, setLoading]       = useState(false);
  const [tableSearch, setTableSearch] = useState('');
  const [allMrs, setAllMrs]         = useState([]);
  const [allParties, setAllParties] = useState([]);

  /* Filters */
  const [mrFilter, setMrFilter]         = useState('All');
  const [partyFilter, setPartyFilter]   = useState('All');
  const [fromDate, setFromDate]         = useState(null);
  const [toDate, setToDate]             = useState(null);
  const [trendMetric, setTrendMetric]   = useState('count'); // 'count' or 'amount'

  const fetchPayments = useCallback(async () => {
    setLoading(true);
    try {
      const [res, mrsRes, partiesRes] = await Promise.all([
        fetch(API),
        fetch(`${API_BASE_URL}/api/mrs`),
        fetch(`${API_BASE_URL}/api/parties`)
      ]);
      if (res.ok) setPayments(await res.json());
      if (mrsRes.ok) {
        const fetchedMrs = await mrsRes.json();
        setAllMrs(fetchedMrs);
      }
      if (partiesRes.ok) {
        const fetchedParties = await partiesRes.json();
        setAllParties(fetchedParties);
      }
    } catch {
      if (showToast) showToast('Failed to fetch data', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => { fetchPayments(); }, [fetchPayments]);

  /* ── Derived filter options ── */
  const mrs = [
    'All',
    ...Array.from(new Set(allMrs.map(m => m.user?.name || m.name || m).filter(Boolean))).sort()
  ];

  const selectedMrRecord = allMrs.find(m => (m.user?.name || m.name) === mrFilter);
  const selectedMrCode = selectedMrRecord?.code || '';

  const filteredPartyRecords = allParties.filter(p => {
    if (mrFilter === 'All') return true;
    const pMrName = (p.mrName || '').toLowerCase();
    const pMrCode = (p.mrCode || '').toLowerCase();
    const selName = mrFilter.toLowerCase();
    const selCode = selectedMrCode.toLowerCase();
    return (
      pMrName.includes(selName) ||
      (pMrCode && selCode && pMrCode === selCode)
    );
  });

  const parties = [
    'All',
    ...Array.from(new Set([
      ...filteredPartyRecords.map(p => p.name).filter(Boolean),
      ...payments
        .filter(p => {
          if (mrFilter === 'All') return true;
          const pmMrName = (p.mrName || '').toLowerCase();
          const selName = mrFilter.toLowerCase();
          const selCode = selectedMrCode.toLowerCase();
          return (
            pmMrName.includes(selName) ||
            (p.mrCode && selCode && String(p.mrCode).toLowerCase() === selCode)
          );
        })
        .map(p => p.partyName)
        .filter(Boolean)
    ])).sort()
  ];

  const parseDate = (d) => { const dt = new Date(d); return isNaN(dt) ? null : dt; };

  /* ── Filtered payments ── */
  const filtered = payments.filter(p => {
    if (mrFilter !== 'All') {
      const pMrName = (p.mrName || '').toLowerCase();
      const pMrCode = (p.mrCode || '').toLowerCase();
      const selName = mrFilter.toLowerCase();
      const selCode = selectedMrCode.toLowerCase();
      const matches = pMrName.includes(selName) || (pMrCode && selCode && pMrCode === selCode);
      if (!matches) return false;
    }
    if (partyFilter !== 'All' && p.partyName !== partyFilter) return false;
    if (fromDate || toDate) {
      const pd = parseDate(p.date);
      if (!pd) return false;
      pd.setHours(0, 0, 0, 0);
      if (fromDate) { const fd = fromDate.toDate ? fromDate.toDate() : new Date(fromDate); fd.setHours(0,0,0,0); if (pd < fd) return false; }
      if (toDate)   { const td = toDate.toDate   ? toDate.toDate()   : new Date(toDate);   td.setHours(0,0,0,0); if (pd > td) return false; }
    }
    return true;
  });

  /* ── Stats ── */
  const total       = filtered.length;
  const verified    = filtered.filter(p => p.status === 'Verified').length;
  const pending     = filtered.filter(p => p.status === 'Pending').length;
  const onHold      = filtered.filter(p => p.status === 'On Hold').length;
  const rejected    = filtered.filter(p => p.status === 'Rejected').length;
  const totalAmount = filtered.filter(p => p.status === 'Verified').reduce((s, p) => s + (parseFloat(p.amount) || 0), 0);

  /* ── Pie: Status ── */
  const statusPie = [
    { name: 'Verified',  value: verified  },
    { name: 'Pending',   value: pending   },
    { name: 'On Hold',   value: onHold    },
    { name: 'Rejected',  value: rejected  },
  ].filter(d => d.value > 0);

  /* ── Pie: Payment Mode ── */
  const modeMap = {};
  filtered.forEach(p => { const m = p.docType || 'Other'; modeMap[m] = (modeMap[m] || 0) + 1; });
  const modePie = Object.entries(modeMap).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);

  /* ── Day-wise bar chart ── */
  const getDayWiseData = () => {
    const dayMap = {};
    filtered.forEach(p => {
      const d = parseDate(p.date);
      if (!d) return;
      const label = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
      if (!dayMap[label]) dayMap[label] = { name: label, total: 0, verified: 0, ts: d.getTime() };
      dayMap[label].total    += 1;
      if (p.status === 'Verified') dayMap[label].verified += 1;
    });
    return Object.values(dayMap).sort((a, b) => a.ts - b.ts).slice(-14);
  };
  const dayWiseData = getDayWiseData();

  /* ── Payment Summary Trend Analysis Line Chart Data ── */
  const getTrendChartData = () => {
    const dayMap = {};
    filtered.forEach(p => {
      const d = parseDate(p.date);
      if (!d) return;
      const label = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
      if (!dayMap[label]) {
        dayMap[label] = {
          date: label,
          ts: d.getTime(),
          total: 0,
          verified: 0,
          pending: 0,
          onHold: 0,
          rejected: 0,
          totalAmt: 0,
          verifiedAmt: 0,
          pendingAmt: 0,
          onHoldAmt: 0,
          rejectedAmt: 0
        };
      }
      const amt = parseFloat(p.amount) || 0;
      dayMap[label].total += 1;
      dayMap[label].totalAmt += amt;
      
      if (p.status === 'Verified') {
        dayMap[label].verified += 1;
        dayMap[label].verifiedAmt += amt;
      } else if (p.status === 'Pending') {
        dayMap[label].pending += 1;
        dayMap[label].pendingAmt += amt;
      } else if (p.status === 'On Hold') {
        dayMap[label].onHold += 1;
        dayMap[label].onHoldAmt += amt;
      } else if (p.status === 'Rejected') {
        dayMap[label].rejected += 1;
        dayMap[label].rejectedAmt += amt;
      }
    });
    return Object.values(dayMap).sort((a, b) => a.ts - b.ts).slice(-15);
  };
  const trendChartData = getTrendChartData();


  /* ── Top MRs ── */
  const mrAmounts = {};
  filtered.filter(p => p.status === 'Verified').forEach(p => {
    mrAmounts[p.mrName || 'Unknown'] = (mrAmounts[p.mrName || 'Unknown'] || 0) + (parseFloat(p.amount) || 0);
  });
  const topMrs = Object.entries(mrAmounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxMrAmt = topMrs[0]?.[1] || 1;

  /* ── Top Parties ── */
  const partyCounts = {};
  filtered.forEach(p => { partyCounts[p.partyName || 'Unknown'] = (partyCounts[p.partyName || 'Unknown'] || 0) + 1; });
  const topParties = Object.entries(partyCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxPartyCnt = topParties[0]?.[1] || 1;

  /* ── Filters ── */
  const clearFilters = () => { setMrFilter('All'); setPartyFilter('All'); setFromDate(null); setToDate(null); };
  const hasFilter    = mrFilter !== 'All' || partyFilter !== 'All' || fromDate || toDate;

  /* ── Export Excel ── */
  const handleExportExcel = () => {
    let rowsHtml = '';
    
    // Add Table headers
    rowsHtml += `
      <tr style="height: 32px; background-color: #0f172a; color: #ffffff; font-weight: bold; text-align: left;">
        <th style="border: 1px solid #cbd5e1; padding: 8px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Pay No.</th>
        <th style="border: 1px solid #cbd5e1; padding: 8px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Date & Time</th>
        <th style="border: 1px solid #cbd5e1; padding: 8px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">MR Name</th>
        <th style="border: 1px solid #cbd5e1; padding: 8px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">MR Code</th>
        <th style="border: 1px solid #cbd5e1; padding: 8px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Party Name</th>
        <th style="border: 1px solid #cbd5e1; padding: 8px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Party Code</th>
        <th style="border: 1px solid #cbd5e1; padding: 8px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Doc Type</th>
        <th style="border: 1px solid #cbd5e1; padding: 8px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Bank Name</th>
        <th style="border: 1px solid #cbd5e1; padding: 8px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif; text-align: right;">Amount (₹)</th>
        <th style="border: 1px solid #cbd5e1; padding: 8px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Ref No.</th>
        <th style="border: 1px solid #cbd5e1; padding: 8px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Status</th>
      </tr>
    `;

    // Add Data rows
    filtered.forEach((p) => {
      const statusColor = p.status === 'Verified' ? '#16a34a' : p.status === 'Rejected' ? '#dc2626' : p.status === 'On Hold' ? '#0369a1' : '#f59e0b';
      rowsHtml += `
        <tr style="height: 28px;">
          <td style="border: 1px solid #cbd5e1; padding: 6px; font-weight: bold; color: #d32f2f; font-family: 'Segoe UI', Arial, sans-serif;">${p.id || ''}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px; font-family: 'Segoe UI', Arial, sans-serif;">${p.date || ''} ${p.time || ''}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px; font-weight: bold; font-family: 'Segoe UI', Arial, sans-serif;">${p.mrName || ''}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px; font-family: 'Segoe UI', Arial, sans-serif;">${p.mrCode || ''}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px; font-weight: bold; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif;">${p.partyName || ''}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px; font-family: 'Segoe UI', Arial, sans-serif;">${p.partyCode || ''}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px; font-family: 'Segoe UI', Arial, sans-serif;">${p.docType || ''}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px; font-family: 'Segoe UI', Arial, sans-serif;">${p.bankName || '—'}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px; text-align: right; font-weight: bold; font-family: 'Segoe UI', Arial, sans-serif;">
            ${p.amount != null ? parseFloat(p.amount).toFixed(2) : '0.00'}
          </td>
          <td style="border: 1px solid #cbd5e1; padding: 6px; font-family: 'Segoe UI', Arial, sans-serif;">${p.refNo || '—'}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px; font-weight: bold; color: ${statusColor}; font-family: 'Segoe UI', Arial, sans-serif;">${p.status || ''}</td>
        </tr>
      `;
    });

    // Add Grand Totals Banner
    const totalAmountSum = filtered.reduce((sum, p) => sum + (parseFloat(p.amount) || 0), 0);
    const grandTotalsHtml = `
      <tr style="height: 30px; background-color: #ecfdf5; font-weight: bold;">
        <td style="border: 2px solid #10b981; padding: 6px; color: #065f46; font-family: 'Segoe UI', Arial, sans-serif;" colspan="2">GRAND TOTALS:</td>
        <td style="border: 2px solid #10b981; padding: 6px; color: #065f46; font-family: 'Segoe UI', Arial, sans-serif;" colspan="3">Total Payments: ${filtered.length}</td>
        <td style="border: 2px solid #10b981; padding: 6px; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif; text-align: right;" colspan="6">Grand Total Amount: ₹ ${totalAmountSum.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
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
                <x:Name>Payment Report</x:Name>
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
            <td colspan="10" style="font-size: 16pt; font-weight: 800; text-align: center; color: #d32f2f; border: none; font-family: 'Segoe UI', Arial, sans-serif;">
              DR S C DEB HOMOEO LABORATORY PVT. LTD. - PAYMENT REPORT
            </td>
          </tr>
          <tr style="height: 20px;">
            <td colspan="10" style="font-size: 9.5pt; text-align: center; color: #64748b; border: none; font-weight: 600; font-family: 'Segoe UI', Arial, sans-serif;">
              Generated On: ${new Date().toLocaleString('en-GB')}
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
    link.setAttribute("download", `Payment_Report_${new Date().toISOString().split('T')[0]}.xls`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportPDF = () => {
    if (filtered.length === 0) {
      if (showToast) showToast('No data available to print.', 'info');
      return;
    }

    const runExport = () => {
      const element = document.createElement('div');
      
      let rowsHtml = '';
      filtered.forEach((p, idx) => {
        const statusColor = p.status === 'Verified' ? '#16a34a' : p.status === 'Rejected' ? '#dc2626' : p.status === 'On Hold' ? '#0369a1' : '#f59e0b';
        rowsHtml += `
          <tr>
            <td style="font-weight: bold; color: #0d47a1; padding: 5px; border: 1px solid #cbd5e1; font-size: 7.2pt; text-align: left;">${p.id || ''}</td>
            <td style="padding: 5px; border: 1px solid #cbd5e1; font-size: 7.2pt; text-align: left; font-weight: 500;">${p.date || ''}<br/><span style="font-size: 6.5pt; color: #64748b;">${p.time || ''}</span></td>
            <td style="padding: 5px; border: 1px solid #cbd5e1; font-size: 7.2pt; text-align: left;"><b>${p.mrName || ''}</b><br/><span style="font-size: 6.5pt; color: #64748b;">${p.mrCode || ''}</span></td>
            <td style="padding: 5px; border: 1px solid #cbd5e1; font-size: 7.2pt; text-align: left;"><b>${p.partyName || ''}</b><br/><span style="font-size: 6.5pt; color: #64748b;">${p.partyCode || ''}</span></td>
            <td style="padding: 5px; border: 1px solid #cbd5e1; text-align: left;"><span style="font-weight: 700; text-transform: uppercase; font-size: 6.8pt; color: #475569;">${p.docType || ''}</span></td>
            <td style="padding: 5px; border: 1px solid #cbd5e1; font-size: 7.2pt; text-align: left;">${p.bankName || '—'}</td>
            <td style="text-align: right; font-weight: bold; padding: 5px; border: 1px solid #cbd5e1; font-size: 7.2pt; white-space: nowrap;">&#8377; ${(parseFloat(p.amount) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
            <td style="padding: 5px; border: 1px solid #cbd5e1; font-size: 7.2pt; text-align: left;">${p.refNo || '—'}</td>
            <td style="padding: 5px; border: 1px solid #cbd5e1; font-size: 7.2pt; text-align: left; font-weight: bold; color: ${statusColor}; text-transform: uppercase;">${p.status || ''}</td>
          </tr>
        `;
      });

      const totalAmountSum = filtered.reduce((sum, p) => sum + (parseFloat(p.amount) || 0), 0);

      element.innerHTML = `
        <div style="width: 760px; font-family: 'Segoe UI', Calibri, Arial, sans-serif; color: #1e293b; padding: 5px; box-sizing: border-box;">
          <div style="display: flex; align-items: flex-start; gap: 15px; margin-bottom: 20px;">
            <img src="${window.location.origin}/src/assets/dr.scdebs-logo.png" alt="DR. S.C. DEB Logo" style="height: 44px; width: auto;" />
            <div>
              <div style="font-size: 13px; font-weight: bold; color: #000000; margin: 0; font-family: 'Segoe UI', sans-serif;">Dr S C Deb Homoeo Research Laboratory Pvt. Ltd.</div>
              <div style="font-size: 9px; color: #444444; margin: 0; font-weight: 500; line-height: 1.3; font-family: 'Segoe UI', sans-serif;">59, Old Jessore Road, Ganga Nagar, Kolkata, West Bengal - 700132.</div>
            </div>
          </div>
          
          <div style="font-size: 12pt; font-weight: 800; text-align: center; margin-top: 10px; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 1px; color: #1e293b; border-bottom: 2px solid #0f172a; padding-bottom: 5px;">Payment Report</div>
          
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 15px;">
            <thead>
              <tr>
                <th style="border: 1px solid #cbd5e1; padding: 6px 5px; font-size: 7.5pt; font-weight: 800; text-transform: uppercase; color: #475569; background-color: #f1f5f9; text-align: left; white-space: nowrap;">Pay No.</th>
                <th style="border: 1px solid #cbd5e1; padding: 6px 5px; font-size: 7.5pt; font-weight: 800; text-transform: uppercase; color: #475569; background-color: #f1f5f9; text-align: left; white-space: nowrap;">Date & Time</th>
                <th style="border: 1px solid #cbd5e1; padding: 6px 5px; font-size: 7.5pt; font-weight: 800; text-transform: uppercase; color: #475569; background-color: #f1f5f9; text-align: left; white-space: nowrap;">MR Name (Code)</th>
                <th style="border: 1px solid #cbd5e1; padding: 6px 5px; font-size: 7.5pt; font-weight: 800; text-transform: uppercase; color: #475569; background-color: #f1f5f9; text-align: left; white-space: nowrap;">Party Name (Code)</th>
                <th style="border: 1px solid #cbd5e1; padding: 6px 5px; font-size: 7.5pt; font-weight: 800; text-transform: uppercase; color: #475569; background-color: #f1f5f9; text-align: left; white-space: nowrap;">Doc Type</th>
                <th style="border: 1px solid #cbd5e1; padding: 6px 5px; font-size: 7.5pt; font-weight: 800; text-transform: uppercase; color: #475569; background-color: #f1f5f9; text-align: left; white-space: nowrap;">Bank Name</th>
                <th style="border: 1px solid #cbd5e1; padding: 6px 5px; font-size: 7.5pt; font-weight: 800; text-transform: uppercase; color: #475569; background-color: #f1f5f9; text-align: right; white-space: nowrap;">Amount</th>
                <th style="border: 1px solid #cbd5e1; padding: 6px 5px; font-size: 7.5pt; font-weight: 800; text-transform: uppercase; color: #475569; background-color: #f1f5f9; text-align: left; white-space: nowrap;">Ref No.</th>
                <th style="border: 1px solid #cbd5e1; padding: 6px 5px; font-size: 7.5pt; font-weight: 800; text-transform: uppercase; color: #475569; background-color: #f1f5f9; text-align: left; white-space: nowrap;">Status</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>
   
          <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
            <tr>
              <td style="border: 1px solid #cbd5e1; padding: 8px 10px; font-size: 9pt; font-weight: bold; background-color: #f8fafc; text-align: left;">Total Payments: ${filtered.length}</td>
              <td style="border: 1px solid #cbd5e1; padding: 8px 10px; font-size: 9pt; font-weight: bold; background-color: #f8fafc; text-align: right;">Grand Total Amount: &#8377; ${totalAmountSum.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
            </tr>
          </table>
          
          <table style="width: 100%; margin-top: 40px; border: none;">
            <tr>
              <td style="text-align: right; padding-right: 20px; font-size: 9pt; font-weight: bold; color: #475569;">
                <div style="width: 150px; border-bottom: 1.5px solid #94a3b8; margin: 0 0 8px auto;"></div>
                Signature & Stamp
              </td>
            </tr>
          </table>
        </div>
      `;

      const opt = {
        margin:       [10, 5, 10, 5],
        filename:     `Payment_Report_${new Date().toISOString().split('T')[0]}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      window.html2pdf().set(opt).from(element).save();
    };

    if (window.html2pdf) {
      runExport();
    } else {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
      script.onload = runExport;
      document.body.appendChild(script);
    }
  };

  /* ── Status chip ── */
  const statusChip = (status) => {
    const cfg = { Pending:{color:'#f59e0b',bg:'#fffbeb'},'On Hold':{color:'#0369a1',bg:'#eff6ff'},Verified:{color:'#16a34a',bg:'#f0fdf4'},Rejected:{color:'#dc2626',bg:'#fef2f2'} }[status]||{color:'#64748b',bg:'#f1f5f9'};
    return <Chip label={status||'—'} size="small" sx={{bgcolor:cfg.bg,color:cfg.color,fontWeight:700,fontSize:'0.7rem',height:22,border:'none'}}/>;
  };

  /* ── Table filter ── */
  const tableFiltered = filtered.filter(p => {
    if (!tableSearch) return true;
    const q = tableSearch.toLowerCase();
    return (p.mrName||'').toLowerCase().includes(q)||(p.partyName||'').toLowerCase().includes(q)||(p.territory||'').toLowerCase().includes(q)||(p.status||'').toLowerCase().includes(q);
  });

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>

      {/* ── Outermost wrapper: matches reports-page-wrapper (no extra padding) ── */}
      <div style={{ width:'100%', boxSizing:'border-box' }}>
        <div style={{ width:'100%', display:'flex', flexDirection:'column', gap:24, boxSizing:'border-box', fontFamily:"'Inter',-apple-system,sans-serif", textAlign:'left' }}>

          {/* ── Page Header ── */}
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:16 }}>
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:4 }}>
                <div style={{ width:4, height:28, backgroundColor:'#16a34a', borderRadius:4, flexShrink:0 }} />
                <h2 style={{ margin:0, fontSize:'1.45rem', fontWeight:900, color:'#0f172a', letterSpacing:-0.5 }}>Payment Report</h2>
              </div>
              <p style={{ margin:'0 0 0 14px', fontSize:'0.84rem', color:'#64748b', fontWeight:500 }}>
                Comprehensive analysis of all payment collections — territory, MR, party & date.
              </p>
            </div>
            <div style={{ display:'flex', gap:10 }}>
              <button onClick={handleExportExcel}
                style={{ display:'inline-flex',alignItems:'center',gap:6,padding:'8px 16px',border:'1.5px solid #cbd5e1',borderRadius:8,backgroundColor:'#ffffff',color:'#475569',fontWeight:700,fontSize:'0.78rem',cursor:'pointer',outline:'none',transition:'all 0.2s' }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='#94a3b8';e.currentTarget.style.backgroundColor='#f8fafc';}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='#cbd5e1';e.currentTarget.style.backgroundColor='#ffffff';}}>
                📊 Export Excel
              </button>
              <button onClick={handleExportPDF}
                style={{ display:'inline-flex',alignItems:'center',gap:6,padding:'8px 16px',border:'1.5px solid #cbd5e1',borderRadius:8,backgroundColor:'#ffffff',color:'#475569',fontWeight:700,fontSize:'0.78rem',cursor:'pointer',outline:'none',transition:'all 0.2s' }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='#94a3b8';e.currentTarget.style.backgroundColor='#f8fafc';}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='#cbd5e1';e.currentTarget.style.backgroundColor='#ffffff';}}>
                🖨️ Export PDF
              </button>
              <button onClick={fetchPayments} disabled={loading}
                style={{ display:'inline-flex',alignItems:'center',gap:6,padding:'8px 16px',border:'1.5px solid #cbd5e1',borderRadius:8,backgroundColor:'#ffffff',color:'#475569',fontWeight:700,fontSize:'0.78rem',cursor:'pointer',outline:'none',transition:'all 0.2s' }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='#94a3b8';e.currentTarget.style.backgroundColor='#f8fafc';}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='#cbd5e1';e.currentTarget.style.backgroundColor='#ffffff';}}>
                🔄 Refresh
              </button>
            </div>
          </div>

          {/* ── Filters ── */}
          <div style={{ border:'1px solid #e2e8f0', borderRadius:10, padding:16, backgroundColor:'#ffffff', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:16, boxSizing:'border-box' }}>
            <div style={{ display:'flex', flexWrap:'wrap', gap:12, alignItems:'center' }}>
              <div>
                <div style={{ fontSize:'0.7rem', fontWeight:700, color:'#64748b', textTransform:'uppercase', marginBottom:4 }}>Filter by MR</div>
                <select value={mrFilter} onChange={e=>{ setMrFilter(e.target.value); setPartyFilter('All'); }}
                  style={{ padding:'8px 12px', border:'1px solid #cbd5e1', borderRadius:6, fontSize:'0.78rem', color:'#1e293b', fontWeight:700, outline:'none', height:36, minWidth:160, backgroundColor:'#fff', fontFamily:'inherit' }}>
                  {mrs.map(m=><option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <div style={{ fontSize:'0.7rem', fontWeight:700, color:'#64748b', textTransform:'uppercase', marginBottom:4 }}>Filter by Party</div>
                <select value={partyFilter} onChange={e=>setPartyFilter(e.target.value)}
                  style={{ padding:'8px 12px', border:'1px solid #cbd5e1', borderRadius:6, fontSize:'0.78rem', color:'#1e293b', fontWeight:700, outline:'none', height:36, minWidth:170, backgroundColor:'#fff', fontFamily:'inherit' }}>
                  {parties.map(p=><option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <div style={{ fontSize:'0.7rem', fontWeight:700, color:'#64748b', textTransform:'uppercase', marginBottom:4 }}>From Date</div>
                <DatePicker value={fromDate} onChange={setFromDate}
                  slotProps={{ textField: { size:'small', sx: { '& .MuiOutlinedInput-root': { borderRadius:1.5, fontSize:'0.8rem', width:140, backgroundColor:'#fff' } } } }} />
              </div>
              <div>
                <div style={{ fontSize:'0.7rem', fontWeight:700, color:'#64748b', textTransform:'uppercase', marginBottom:4 }}>To Date</div>
                <DatePicker value={toDate} onChange={setToDate} minDate={fromDate||undefined}
                  slotProps={{ textField: { size:'small', sx: { '& .MuiOutlinedInput-root': { borderRadius:1.5, fontSize:'0.8rem', width:140, backgroundColor:'#fff' } } } }} />
              </div>
            </div>
            {hasFilter && (
              <button onClick={clearFilters}
                style={{ padding:'8px 14px', border:'1px solid #fecaca', borderRadius:6, backgroundColor:'#fff5f5', color:'#ef4444', fontWeight:700, fontSize:'0.75rem', cursor:'pointer' }}>
                ✕ Clear All
              </button>
            )}
          </div>

          {loading ? (
            <div style={{ display:'flex', justifyContent:'center', alignItems:'center', height:300 }}>
              <div style={{ width:40,height:40,border:'4px solid #e2e8f0',borderTopColor:'#16a34a',borderRadius:'50%',animation:'spin 1s linear infinite' }} />
              <style>{`@keyframes spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}`}</style>
            </div>
          ) : (
            <>
              {/* ── Stat Cards ── */}
              <div style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:16, width:'100%' }}
                className="payment-stat-grid">
                <style>{`.payment-stat-grid{grid-template-columns:repeat(6,1fr);}@media(max-width:1100px){.payment-stat-grid{grid-template-columns:repeat(3,1fr)!important;}}@media(max-width:640px){.payment-stat-grid{grid-template-columns:repeat(2,1fr)!important;}}`}</style>
                <StatCard label="Total Payments"  value={total}     icon={<PaymentIcon sx={{fontSize:20}}/>}        color="#6366f1" bg="#eef2ff"/>
                <StatCard label="Verified"        value={verified}  icon={<CheckCircleIcon sx={{fontSize:20}}/>}    color="#16a34a" bg="#f0fdf4"/>
                <StatCard label="Pending"         value={pending}   icon={<HourglassEmptyIcon sx={{fontSize:20}}/> } color="#f59e0b" bg="#fffbeb"/>
                <StatCard label="On Hold"         value={onHold}    icon={<PauseCircleIcon sx={{fontSize:20}}/>}   color="#0ea5e9" bg="#f0f9ff"/>
                <StatCard label="Rejected"        value={rejected}  icon={<BlockIcon sx={{fontSize:20}}/>}          color="#ef4444" bg="#fef2f2"/>
                <StatCard
                  label="Verified Amount"
                  value={`₹${totalAmount.toLocaleString('en-IN',{maximumFractionDigits:0})}`}
                  icon={<CurrencyRupeeIcon sx={{fontSize:20}}/>}
                  color="#16a34a" bg="#f0fdf4" sub="From verified payments"/>
              </div>

              {/* ── Charts Row 1: Status Pie + Mode Pie ── */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, width:'100%' }}
                className="payment-charts-row">
                <style>{`.payment-charts-row{grid-template-columns:1fr 1fr;}@media(max-width:900px){.payment-charts-row{grid-template-columns:1fr!important;}}`}</style>

                {/* Status Pie */}
                <div style={{ border:'1px solid #e2e8f0', borderRadius:10, padding:24, backgroundColor:'#ffffff', boxSizing:'border-box' }}>
                  <p style={{ margin:'0 0 16px 0', fontSize:'0.78rem', fontWeight:800, color:'#475569', textTransform:'uppercase', letterSpacing:0.5 }}>Payment Status Distribution</p>
                  {statusPie.length === 0 ? (
                    <div style={{ display:'flex',alignItems:'center',justifyContent:'center',height:220,color:'#94a3b8',fontSize:'0.85rem',fontWeight:600 }}>No data</div>
                  ) : (
                    <ResponsiveContainer width="100%" height={260}>
                      <PieChart>
                        <Pie data={statusPie} cx="50%" cy="45%" innerRadius={65} outerRadius={105}
                          dataKey="value" labelLine={false} label={renderCustomLabel}>
                          {statusPie.map(e => <Cell key={e.name} fill={STATUS_COLORS[e.name]||'#94a3b8'}/>)}
                        </Pie>
                        <Tooltip formatter={(v,n)=>[`${v} (${total>0?((v/total)*100).toFixed(1):0}%)`,n]} contentStyle={{borderRadius:8,border:'1px solid #e2e8f0',fontSize:'0.8rem'}}/>
                        <Legend iconType="circle" iconSize={9} formatter={v=><span style={{fontSize:'0.78rem',fontWeight:700,color:'#334155'}}>{v}</span>}/>
                        <text x="50%" y="43%" textAnchor="middle" dominantBaseline="middle" style={{fontSize:'1.6rem',fontWeight:900,fill:'#0f172a'}}>{total}</text>
                        <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" style={{fontSize:'0.68rem',fontWeight:700,fill:'#94a3b8'}}>TOTAL</text>
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                </div>

                {/* Mode Pie */}
                <div style={{ border:'1px solid #e2e8f0', borderRadius:10, padding:24, backgroundColor:'#ffffff', boxSizing:'border-box' }}>
                  <p style={{ margin:'0 0 16px 0', fontSize:'0.78rem', fontWeight:800, color:'#475569', textTransform:'uppercase', letterSpacing:0.5 }}>Payment Mode Distribution</p>
                  {modePie.length === 0 ? (
                    <div style={{ display:'flex',alignItems:'center',justifyContent:'center',height:220,color:'#94a3b8',fontSize:'0.85rem',fontWeight:600 }}>No data</div>
                  ) : (
                    <ResponsiveContainer width="100%" height={260}>
                      <PieChart>
                        <Pie data={modePie} cx="50%" cy="45%" innerRadius={65} outerRadius={105}
                          dataKey="value" labelLine={false} label={renderCustomLabel}>
                          {modePie.map((e,i)=><Cell key={e.name} fill={MODE_COLORS[i%MODE_COLORS.length]}/>)}
                        </Pie>
                        <Tooltip formatter={(v,n)=>[`${v} payments`,n]} contentStyle={{borderRadius:8,border:'1px solid #e2e8f0',fontSize:'0.8rem'}}/>
                        <Legend iconType="circle" iconSize={9} formatter={v=><span style={{fontSize:'0.78rem',fontWeight:700,color:'#334155'}}>{v}</span>}/>
                        <text x="50%" y="43%" textAnchor="middle" dominantBaseline="middle" style={{fontSize:'1.6rem',fontWeight:900,fill:'#0f172a'}}>{total}</text>
                        <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" style={{fontSize:'0.68rem',fontWeight:700,fill:'#94a3b8'}}>TOTAL</text>
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>

              {/* ── Charts Row 2: Payment Summary Trend Analysis ── */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, width:'100%' }}
                className="payment-charts-row2">
                <style>{`.payment-charts-row2{grid-template-columns:1fr 1fr;}@media(max-width:900px){.payment-charts-row2{grid-template-columns:1fr!important;}}`}</style>
                
                {/* Payment Summary Trend Analysis */}
                <div style={{ border:'1px solid #e2e8f0', borderRadius:10, padding:24, backgroundColor:'#ffffff', boxSizing:'border-box', display:'flex', flexDirection:'column', gap:16 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                    <p style={{ margin:0, fontSize:'0.78rem', fontWeight:800, color:'#475569', textTransform:'uppercase', letterSpacing:0.5 }}>Payment Trend (Trend Analysis)</p>
                    <select value={trendMetric} onChange={e=>setTrendMetric(e.target.value)}
                      style={{ padding:'4px 8px', border:'1px solid #cbd5e1', borderRadius:4, fontSize:'0.74rem', color:'#475569', fontWeight:700, outline:'none', backgroundColor:'white', cursor:'pointer', fontFamily:'inherit' }}>
                      <option value="count">Payment Count</option>
                      <option value="amount">Amount (₹)</option>
                    </select>
                  </div>
                  <div style={{ width:'100%', flexGrow:1, minHeight:220 }}>
                    {trendChartData.length === 0 ? (
                      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:220, color:'#94a3b8', fontSize:'0.85rem', fontWeight:600 }}>No data</div>
                    ) : (
                      <ResponsiveContainer width="100%" height={220}>
                        <LineChart data={trendChartData} margin={{ top:10, right:10, bottom:20, left:25 }}>
                          <CartesianGrid vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="date" axisLine={{ stroke:'#cbd5e1' }} tickLine={false} tick={{ fontSize:10, fill:'#94a3b8', fontWeight:700 }} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fontSize:10, fill:'#94a3b8', fontWeight:700 }} />
                          <Tooltip cursor={{ stroke:'rgba(0,0,0,0.05)' }} contentStyle={{ fontSize:11, borderRadius:6, border:'1px solid #e2e8f0' }} 
                            formatter={(value) => [trendMetric === 'amount' ? `₹${parseFloat(value).toLocaleString('en-IN')}` : value]} />
                          {trendMetric === 'count' ? (
                            <>
                              <Line type="monotone" name="Total" dataKey="total" stroke="#6366f1" strokeWidth={2.2} dot={{ r:3, fill:'#6366f1', stroke:'none' }} />
                              <Line type="monotone" name="Verified" dataKey="verified" stroke="#22c55e" strokeWidth={2} dot={{ r:3, fill:'#22c55e', stroke:'none' }} />
                              <Line type="monotone" name="Pending" dataKey="pending" stroke="#f59e0b" strokeWidth={2} dot={{ r:3, fill:'#f59e0b', stroke:'none' }} />
                              <Line type="monotone" name="Rejected" dataKey="rejected" stroke="#ef4444" strokeWidth={2} dot={{ r:3, fill:'#ef4444', stroke:'none' }} />
                            </>
                          ) : (
                            <>
                              <Line type="monotone" name="Total Amount" dataKey="totalAmt" stroke="#6366f1" strokeWidth={2.2} dot={{ r:3, fill:'#6366f1', stroke:'none' }} />
                              <Line type="monotone" name="Verified Amount" dataKey="verifiedAmt" stroke="#22c55e" strokeWidth={2} dot={{ r:3, fill:'#22c55e', stroke:'none' }} />
                              <Line type="monotone" name="Pending Amount" dataKey="pendingAmt" stroke="#f59e0b" strokeWidth={2} dot={{ r:3, fill:'#f59e0b', stroke:'none' }} />
                              <Line type="monotone" name="Rejected Amount" dataKey="rejectedAmt" stroke="#ef4444" strokeWidth={2} dot={{ r:3, fill:'#ef4444', stroke:'none' }} />
                            </>
                          )}
                        </LineChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                  <div style={{ display:'flex', gap:'16px', justifyContent:'center', flexWrap:'wrap', marginTop:'4px' }}>
                    {[
                      { name: trendMetric === 'amount' ? 'Total Amount' : 'Total', color: '#6366f1' },
                      { name: trendMetric === 'amount' ? 'Verified Amount' : 'Verified', color: '#22c55e' },
                      { name: trendMetric === 'amount' ? 'Pending Amount' : 'Pending', color: '#f59e0b' },
                      { name: trendMetric === 'amount' ? 'Rejected Amount' : 'Rejected', color: '#ef4444' }
                    ].map(leg => (
                      <div key={leg.name} style={{ display:'flex', alignItems:'center', gap:'6px' }}>
                        <div style={{ width:8, height:8, borderRadius:'50%', backgroundColor:leg.color }} />
                        <span style={{ fontSize:'0.7rem', color:'#64748b', fontWeight:800 }}>{leg.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Day-wise Bar Chart */}
                <div style={{ border:'1px solid #e2e8f0', borderRadius:10, padding:24, backgroundColor:'#ffffff', boxSizing:'border-box', display:'flex', flexDirection:'column', gap:16 }}>
                  <p style={{ margin:0, fontSize:'0.78rem', fontWeight:800, color:'#475569', textTransform:'uppercase', letterSpacing:0.5 }}>Day-wise Payment Trend</p>
                  {dayWiseData.length === 0 ? (
                    <div style={{ display:'flex',alignItems:'center',justifyContent:'center',flex:1,color:'#94a3b8',fontSize:'0.85rem',fontWeight:600 }}>No data</div>
                  ) : (
                    <ResponsiveContainer width="100%" height={260}>
                      <BarChart data={dayWiseData} margin={{ top:8, right:20, bottom:8, left:0 }} barCategoryGap={20}>
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize:11, fill:'#94a3b8', fontWeight:700 }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize:11, fill:'#94a3b8', fontWeight:700 }} allowDecimals={false} />
                        <Tooltip contentStyle={{ borderRadius:8, border:'1px solid #e2e8f0', fontSize:'0.8rem', fontWeight:600 }} />
                        <Bar dataKey="verified" name="Verified" stackId="a" fill="#22c55e" radius={[0,0,0,0]} maxBarSize={36}/>
                        <Bar dataKey="total"    name="Total"    stackId="b" fill="#6366f1" radius={[4,4,0,0]} maxBarSize={36}>
                          <LabelList dataKey="total" position="top" style={{ fontSize:10, fill:'#475569', fontWeight:800 }} />
                        </Bar>
                        <Legend iconType="circle" iconSize={9} formatter={v=><span style={{fontSize:'0.78rem',fontWeight:700,color:'#334155'}}>{v}</span>}/>
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>

              {/* ── Charts Row 3: Top MRs + Top Parties ── */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, width:'100%' }}
                className="payment-charts-row3">
                <style>{`.payment-charts-row3{grid-template-columns:1fr 1fr;}@media(max-width:900px){.payment-charts-row3{grid-template-columns:1fr!important;}}`}</style>

                {/* Top MRs */}
                <div style={{ border:'1px solid #e2e8f0', borderRadius:10, padding:24, backgroundColor:'#ffffff', boxSizing:'border-box' }}>
                  <p style={{ margin:'0 0 16px 0', fontSize:'0.78rem', fontWeight:800, color:'#475569', textTransform:'uppercase', letterSpacing:0.5 }}>Top MRs by Verified Amount</p>
                  {topMrs.length === 0
                    ? <div style={{ textAlign:'center', color:'#94a3b8', padding:'24px 0', fontSize:'0.85rem', fontWeight:600 }}>No verified payments</div>
                    : topMrs.map(([name,amt])=>(
                      <div key={name} style={{ marginBottom:12 }}>
                        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                          <span style={{ fontSize:'0.8rem', fontWeight:700, color:'#1e293b' }}>{name}</span>
                          <span style={{ fontSize:'0.8rem', fontWeight:800, color:'#16a34a' }}>₹{amt.toLocaleString('en-IN',{maximumFractionDigits:0})}</span>
                        </div>
                        <div style={{ width:'100%', height:7, backgroundColor:'#f1f5f9', borderRadius:10, overflow:'hidden' }}>
                          <div style={{ width:`${(amt/maxMrAmt)*100}%`, height:'100%', backgroundColor:'#16a34a', borderRadius:10, transition:'width 0.5s ease' }}/>
                        </div>
                      </div>
                    ))
                  }
                </div>

                {/* Top Parties */}
                <div style={{ border:'1px solid #e2e8f0', borderRadius:10, padding:24, backgroundColor:'#ffffff', boxSizing:'border-box' }}>
                  <p style={{ margin:'0 0 16px 0', fontSize:'0.78rem', fontWeight:800, color:'#475569', textTransform:'uppercase', letterSpacing:0.5 }}>Top 5 Parties by Payment Count</p>
                  {topParties.length === 0
                    ? <div style={{ textAlign:'center', color:'#94a3b8', padding:'24px 0', fontSize:'0.85rem', fontWeight:600 }}>No data</div>
                    : topParties.map(([name,cnt],i)=>(
                      <div key={name} style={{ marginBottom:12 }}>
                        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                          <span style={{ fontSize:'0.8rem', fontWeight:700, color:'#1e293b', maxWidth:'80%', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{name}</span>
                          <span style={{ fontSize:'0.8rem', fontWeight:800, color:'#6366f1' }}>{cnt}</span>
                        </div>
                        <div style={{ width:'100%', height:7, backgroundColor:'#f1f5f9', borderRadius:10, overflow:'hidden' }}>
                          <div style={{ width:`${(cnt/maxPartyCnt)*100}%`, height:'100%', backgroundColor:MODE_COLORS[i], borderRadius:10, transition:'width 0.5s ease' }}/>
                        </div>
                      </div>
                    ))
                  }
                </div>
              </div>

              {/* ── Detailed Table ── */}
              <div style={{ border:'1px solid #e2e8f0', borderRadius:10, backgroundColor:'#ffffff', overflow:'hidden', boxSizing:'border-box' }}>
                <div style={{ padding:'16px 20px', borderBottom:'1px solid #f1f5f9', display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, flexWrap:'wrap' }}>
                  <p style={{ margin:0, fontSize:'0.82rem', fontWeight:800, color:'#334155', textTransform:'uppercase', letterSpacing:0.4 }}>Payment Details</p>
                  <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                    <div style={{ position:'relative' }}>
                      <input
                        placeholder="Search MR, Party, Status..."
                        value={tableSearch}
                        onChange={e=>setTableSearch(e.target.value)}
                        style={{ padding:'7px 12px 7px 32px', border:'1px solid #e2e8f0', borderRadius:6, fontSize:'0.78rem', color:'#1e293b', fontWeight:600, outline:'none', width:220, fontFamily:'inherit' }}
                      />
                      <span style={{ position:'absolute', left:9, top:'50%', transform:'translateY(-50%)', color:'#94a3b8', fontSize:14 }}>🔍</span>
                    </div>
                    <span style={{ backgroundColor:'#f0fdf4', color:'#16a34a', fontWeight:700, fontSize:'0.72rem', padding:'3px 10px', borderRadius:12, border:'1px solid #bbf7d0' }}>{tableFiltered.length} records</span>
                  </div>
                </div>
                <div style={{ overflowX:'auto', maxHeight:400, overflowY:'auto' }}>
                  <table style={{ width:'100%', borderCollapse:'collapse', textAlign:'left', minWidth:700 }}>
                    <thead>
                      <tr>
                        {['Date','MR Name','Party Name','Territory','Amount','Mode','Ref No','Status'].map(h=>(
                          <th key={h} style={{ backgroundColor:'#f8fafc', color:'#64748b', fontSize:'0.7rem', fontWeight:800, padding:'10px 14px', borderBottom:'2px solid #e2e8f0', textTransform:'uppercase', letterSpacing:0.4, position:'sticky', top:0, whiteSpace:'nowrap' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {tableFiltered.length === 0 ? (
                        <tr><td colSpan={8} style={{ textAlign:'center', padding:48, color:'#94a3b8', fontWeight:600, fontSize:'0.85rem' }}>No payments match the selected filters</td></tr>
                      ) : tableFiltered.map((p,i)=>(
                        <tr key={p.id||i} style={{ backgroundColor: i%2===0?'#ffffff':'#fafafa' }}
                          onMouseEnter={e=>e.currentTarget.style.backgroundColor='#f0fdf4'}
                          onMouseLeave={e=>e.currentTarget.style.backgroundColor=i%2===0?'#ffffff':'#fafafa'}>
                          <td style={{ padding:'10px 14px', fontSize:'0.78rem', color:'#334155', fontWeight:600, borderBottom:'1px solid #f1f5f9', whiteSpace:'nowrap' }}>{p.date||'—'}</td>
                          <td style={{ padding:'10px 14px', borderBottom:'1px solid #f1f5f9' }}>
                            <div style={{ fontSize:'0.8rem', fontWeight:700, color:'#1e293b' }}>{p.mrName||'—'}</div>
                            {p.mrCode && <div style={{ fontSize:'0.68rem', color:'#94a3b8', fontWeight:600 }}>{p.mrCode}</div>}
                          </td>
                          <td style={{ padding:'10px 14px', fontSize:'0.78rem', color:'#334155', fontWeight:600, borderBottom:'1px solid #f1f5f9', maxWidth:160 }}>
                            <div style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{p.partyName||'—'}</div>
                          </td>
                          <td style={{ padding:'10px 14px', fontSize:'0.76rem', color:'#64748b', fontWeight:600, borderBottom:'1px solid #f1f5f9' }}>{p.territory||'—'}</td>
                          <td style={{ padding:'10px 14px', borderBottom:'1px solid #f1f5f9' }}>
                            <span style={{ fontWeight:800, fontSize:'0.8rem', color: p.status==='Verified'?'#16a34a':'#334155' }}>
                              ₹{parseFloat(p.amount||0).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})}
                            </span>
                          </td>
                          <td style={{ padding:'10px 14px', borderBottom:'1px solid #f1f5f9' }}>
                            <span style={{ backgroundColor:'#f1f5f9', color:'#475569', fontWeight:700, fontSize:'0.68rem', padding:'2px 8px', borderRadius:4 }}>{p.docType||'—'}</span>
                          </td>
                          <td style={{ padding:'10px 14px', fontSize:'0.76rem', color:'#64748b', fontWeight:600, borderBottom:'1px solid #f1f5f9' }}>{p.refNo||'—'}</td>
                          <td style={{ padding:'10px 14px', borderBottom:'1px solid #f1f5f9' }}>{statusChip(p.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </LocalizationProvider>
  );
}

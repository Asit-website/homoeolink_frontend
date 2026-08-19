import React, { useState, useEffect, useCallback } from 'react';
import { API_BASE_URL } from '../config';
import {
  Box, Typography, Card, CardContent, Grid, Button, IconButton,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Chip, TextField, Select, MenuItem, InputAdornment,
  Dialog, DialogContent, DialogTitle, DialogActions, Avatar,
  Tooltip, CircularProgress, Badge
} from '@mui/material';

// Icons
import PaymentIcon from '@mui/icons-material/Payment';
import SearchIcon from '@mui/icons-material/Search';
import RefreshIcon from '@mui/icons-material/Refresh';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import PrintIcon from '@mui/icons-material/Print';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import CloseIcon from '@mui/icons-material/Close';
import FilterListIcon from '@mui/icons-material/FilterList';
import PendingIcon from '@mui/icons-material/HourglassEmpty';
import VerifiedIcon from '@mui/icons-material/TaskAlt';
import BlockIcon from '@mui/icons-material/Block';
import PauseCircleIcon from '@mui/icons-material/PauseCircle';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import PeopleIcon from '@mui/icons-material/People';
import ReceiptIcon from '@mui/icons-material/Receipt';
import ImageNotSupportedIcon from '@mui/icons-material/ImageNotSupported';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import RestartAltIcon from '@mui/icons-material/RestartAlt';

const API = `${API_BASE_URL}/api/payments`;

const statusConfig = {
  Pending:  { color: '#f59e0b', bg: '#fffbeb', border: '#fde68a', icon: <PendingIcon sx={{ fontSize: 13 }} /> },
  'On Hold': { color: '#0369a1', bg: '#eff6ff', border: '#bfdbfe', icon: <PauseCircleIcon sx={{ fontSize: 13 }} /> },
  Verified: { color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0', icon: <VerifiedIcon sx={{ fontSize: 13 }} /> },
  Rejected: { color: '#dc2626', bg: '#fef2f2', border: '#fecaca', icon: <BlockIcon sx={{ fontSize: 13 }} /> },
};

const docTypeBadge = (type) => {
  const map = {
    'Cash':          { bg: '#dcfce7', color: '#166534' },
    'Cheque':        { bg: '#dbeafe', color: '#1d4ed8' },
    'NEFT':          { bg: '#ede9fe', color: '#6d28d9' },
    'RTGS':          { bg: '#fce7f3', color: '#9d174d' },
    'IMPS':          { bg: '#fff7ed', color: '#c2410c' },
    'Online':        { bg: '#e0f2fe', color: '#0369a1' },
    'UPI':           { bg: '#f0fdf4', color: '#166534' },
    'Bank Transfer': { bg: '#faf5ff', color: '#7e22ce' },
  };
  const cfg = map[type] || { bg: '#f1f5f9', color: '#475569' };
  return (
    <Chip
      label={type || '—'}
      size="small"
      sx={{ bgcolor: cfg.bg, color: cfg.color, fontWeight: 700, fontSize: '0.7rem', height: 22, border: 'none' }}
    />
  );
};

export default function AdminPayments({ showToast, userRole }) {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [mrFilter, setMrFilter] = useState('All');
  const [partyFilter, setPartyFilter] = useState('All');
  const [docTypeFilter, setDocTypeFilter] = useState('All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [allMrs, setAllMrs] = useState([]);
  const [allParties, setAllParties] = useState([]);

  // Detail dialog
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);

  // Photo zoom dialog
  const [photoOpen, setPhotoOpen] = useState(false);
  const [photoUrl, setPhotoUrl] = useState('');
  const [zoomLevel, setZoomLevel] = useState(1);

  // Confirm dialog
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null); // { id, newStatus, label }
  const [rejectionRemarks, setRejectionRemarks] = useState('');
  const [updating, setUpdating] = useState(false);

  const fetchFiltersData = useCallback(async () => {
    try {
      const [mrRes, partyRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/mrs`),
        fetch(`${API_BASE_URL}/api/parties`)
      ]);
      if (mrRes.ok) {
        const mrData = await mrRes.json();
        setAllMrs(mrData);
      }
      if (partyRes.ok) {
        const partyData = await partyRes.json();
        setAllParties(partyData);
      }
    } catch (e) {
      console.error('Failed to fetch filter data:', e);
    }
  }, []);

  const fetchPayments = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(API);
      if (res.ok) {
        const data = await res.json();
        setPayments(data);
      }
    } catch (e) {
      if (showToast) showToast('Failed to fetch payments', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchPayments();
    fetchFiltersData();
  }, [fetchPayments, fetchFiltersData]);

  /* ── Derived lists for filter dropdowns ── */
  const uniqueMrs = [
    'All',
    ...Array.from(new Set([
      ...allMrs.map(m => m.user?.name).filter(Boolean),
      ...payments.map(p => p.mrName).filter(Boolean)
    ]))
  ];
  
  const selectedMrRecord = allMrs.find(m => m.user?.name === mrFilter);
  const selectedMrCode = selectedMrRecord?.code || '';

  const uniqueParties = [
    'All',
    ...Array.from(new Set([
      ...allParties
        .filter(p => {
          if (mrFilter === 'All') return true;
          const pMrName = (p.mrName || '').toLowerCase();
          const pMrCode = (p.mrCode || '').toLowerCase();
          const selName = mrFilter.toLowerCase();
          const selCode = selectedMrCode.toLowerCase();
          return (
            pMrName.includes(selName) ||
            (pMrCode && selCode && pMrCode === selCode)
          );
        })
        .map(p => p.name)
        .filter(Boolean),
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
    ]))
  ];

  const uniqueDocTypes = ['All', ...Array.from(new Set(payments.map(p => p.docType).filter(Boolean)))];

  // Helper to parse "11 Aug 2026" date strings
  const parsePaymentDate = (dateStr) => {
    if (!dateStr) return null;
    const d = new Date(dateStr);
    return isNaN(d.getTime()) ? null : d;
  };

  /* ── Filtered payments ── */
  const filtered = payments.filter(p => {
    const matchSearch =
      !search ||
      (p.partyName || '').toLowerCase().includes(search.toLowerCase()) ||
      (p.mrName || '').toLowerCase().includes(search.toLowerCase()) ||
      (p.id || '').toLowerCase().includes(search.toLowerCase()) ||
      (p.refNo || '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchMr = mrFilter === 'All' || 
      (p.mrName || '').toLowerCase().includes(mrFilter.toLowerCase()) ||
      (p.mrCode && selectedMrCode && String(p.mrCode).toLowerCase() === selectedMrCode.toLowerCase());
    const matchParty = partyFilter === 'All' || p.partyName === partyFilter;
    const matchDoc = docTypeFilter === 'All' || p.docType === docTypeFilter;

    let matchDate = true;
    if (startDate || endDate) {
      const pDate = parsePaymentDate(p.date);
      if (pDate) {
        pDate.setHours(0, 0, 0, 0);
        if (startDate) {
          const start = new Date(startDate);
          start.setHours(0, 0, 0, 0);
          if (pDate < start) matchDate = false;
        }
        if (endDate) {
          const end = new Date(endDate);
          end.setHours(0, 0, 0, 0);
          if (pDate > end) matchDate = false;
        }
      } else {
        matchDate = false;
      }
    }

    return matchSearch && matchStatus && matchMr && matchParty && matchDoc && matchDate;
  });

  /* ── Stats ── */
  const total = payments.length;
  const pending = payments.filter(p => p.status === 'Pending').length;
  const onHold = payments.filter(p => p.status === 'On Hold').length;
  const verified = payments.filter(p => p.status === 'Verified').length;
  const rejected = payments.filter(p => p.status === 'Rejected').length;
  const totalAmount = payments.filter(p => p.status === 'Verified')
    .reduce((sum, p) => sum + (parseFloat(p.amount) || 0), 0);

  /* ── Update status ── */
  const handleStatusUpdate = async () => {
    if (!confirmAction) return;
    setUpdating(true);
    try {
      const body = { status: confirmAction.newStatus };
      if (confirmAction.newStatus === 'Rejected') {
        body.rejectionRemarks = rejectionRemarks.trim();
      }
      const res = await fetch(`${API}/${confirmAction.id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (res.ok) {
        if (showToast) showToast(`Payment ${confirmAction.label} successfully!`, 'success');
        await fetchPayments();
        setDetailOpen(false);
      } else {
        if (showToast) showToast('Failed to update payment status', 'error');
      }
    } catch {
      if (showToast) showToast('Error connecting to server', 'error');
    } finally {
      setUpdating(false);
      setConfirmOpen(false);
      setConfirmAction(null);
      setRejectionRemarks('');
    }
  };

  const openConfirm = (payment, newStatus, label) => {
    setRejectionRemarks('');
    setConfirmAction({ id: payment.id, newStatus, label });
    setConfirmOpen(true);
  };

  const openDetail = (p) => { setSelectedPayment(p); setDetailOpen(true); };

  const openPhoto = (url) => { 
    setPhotoUrl(url); 
    setZoomLevel(1); 
    setPhotoOpen(true); 
  };

  /* ── Format amount ── */
  const fmt = (n) => n != null ? `₹ ${parseFloat(n).toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '—';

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
              DR S C DEB HOMOEO LABORATORY PVT. LTD. - PAYMENT MANAGEMENT REPORT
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
          
          <div style="font-size: 12pt; font-weight: 800; text-align: center; margin-top: 10px; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 1px; color: #1e293b; border-bottom: 2px solid #0f172a; padding-bottom: 5px;">Payment Management Report</div>
          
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
        filename:     `Payment_Management_Report_${new Date().toISOString().split('T')[0]}.pdf`,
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

  return (
    <Box sx={{ fontFamily: 'Inter, sans-serif' }}>

      {/* ── Page Header ── */}
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 4 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 900, color: '#1e293b', letterSpacing: -0.3 }}>
            Payment Management
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, mt: 0.5 }}>
            Review, verify or cancel payment receipts submitted by Medical Representatives
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Button variant="outlined" startIcon={<FileDownloadIcon />} onClick={handleExportExcel}
            sx={{ borderColor: '#cbd5e1', color: '#475569', fontSize: '0.8rem', fontWeight: 700, borderRadius: 2.5, textTransform: 'none', px: 2, '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' } }}>
            Export Excel
          </Button>
          <Button variant="outlined" startIcon={<PrintIcon />} onClick={handleExportPDF}
            sx={{ borderColor: '#cbd5e1', color: '#475569', fontSize: '0.8rem', fontWeight: 700, borderRadius: 2.5, textTransform: 'none', px: 2, '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' } }}>
            Export PDF
          </Button>
          <Button variant="outlined" startIcon={<RefreshIcon />} onClick={fetchPayments}
            sx={{ borderColor: '#cbd5e1', color: '#475569', fontSize: '0.8rem', fontWeight: 700, borderRadius: 2.5, textTransform: 'none', px: 2, '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' } }}>
            Refresh
          </Button>
        </Box>
      </Box>

      {/* ── Stats Cards ── */}
      <Box sx={{ display: 'flex', gap: 2.5, mb: 4, flexWrap: 'wrap' }}>
        {[
          { label: 'TOTAL PAYMENTS', value: total, sub: 'All Time', color: '#3b82f6', bgColor: '#eff6ff', icon: <ReceiptIcon sx={{ fontSize: 22, color: '#3b82f6' }} /> },
          { label: 'PENDING REVIEW', value: pending, sub: 'Awaiting Approval', color: '#f59e0b', bgColor: '#fffbeb', icon: <PendingIcon sx={{ fontSize: 22, color: '#f59e0b' }} /> },
          { label: 'ON HOLD', value: onHold, sub: 'Kept Aside', color: '#0369a1', bgColor: '#eff6ff', icon: <PauseCircleIcon sx={{ fontSize: 22, color: '#0369a1' }} /> },
          { label: 'VERIFIED', value: verified, sub: 'Approved Receipts', color: '#16a34a', bgColor: '#f0fdf4', icon: <VerifiedIcon sx={{ fontSize: 22, color: '#16a34a' }} /> },
          { label: 'REJECTED', value: rejected, sub: 'Cancelled Receipts', color: '#dc2626', bgColor: '#fef2f2', icon: <BlockIcon sx={{ fontSize: 22, color: '#dc2626' }} /> },
          { label: 'VERIFIED AMOUNT', value: `₹${(totalAmount / 100000).toFixed(2)}L`, sub: 'Total Cleared', color: '#7c3aed', bgColor: '#f5f3ff', icon: <AttachMoneyIcon sx={{ fontSize: 22, color: '#7c3aed' }} /> },
        ].map((stat) => (
          <Card key={stat.label} variant="outlined" sx={{ flex: '1 1 0', minWidth: 0, borderRadius: 3, border: '1px solid #e2e8f0', boxShadow: 'none', '&:hover': { boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }, transition: 'box-shadow 0.2s' }}>
            <CardContent sx={{ p: 2.2, '&:last-child': { pb: 2.2 } }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                  <Typography sx={{ fontSize: '0.65rem', fontWeight: 800, color: '#94a3b8', letterSpacing: 0.8, textTransform: 'uppercase', mb: 0.8 }}>
                    {stat.label}
                  </Typography>
                  <Typography sx={{ fontSize: '1.7rem', fontWeight: 900, color: '#1e293b', lineHeight: 1, mb: 0.4 }}>
                    {stat.value}
                  </Typography>
                  <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>{stat.sub}</Typography>
                </Box>
                <Box sx={{ bgcolor: stat.bgColor, borderRadius: 2, p: 1 }}>{stat.icon}</Box>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* ── Filters ── */}
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 3, alignItems: 'center' }}>
        <TextField
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by party, MR, ref no…"
          size="small"
          sx={{ width: 220, '& .MuiOutlinedInput-root': { borderRadius: 2.5, fontSize: '0.85rem' } }}
          InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon sx={{ fontSize: 18, color: '#94a3b8' }} /></InputAdornment> }}
        />
        <Select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} size="small"
          sx={{ borderRadius: 2.5, fontSize: '0.85rem', minWidth: 130 }}>
          {['All', 'Pending', 'On Hold', 'Verified', 'Rejected'].map(s => <MenuItem key={s} value={s}>{s === 'All' ? 'All Status' : s}</MenuItem>)}
        </Select>
        <Select value={mrFilter} onChange={e => { setMrFilter(e.target.value); setPartyFilter('All'); }} size="small"
          sx={{ borderRadius: 2.5, fontSize: '0.85rem', minWidth: 140 }}>
          {uniqueMrs.map(mr => <MenuItem key={mr} value={mr}>{mr === 'All' ? 'All MRs' : mr}</MenuItem>)}
        </Select>
        <Select value={partyFilter} onChange={e => setPartyFilter(e.target.value)} size="small"
          sx={{ borderRadius: 2.5, fontSize: '0.85rem', minWidth: 150, maxWidth: 200 }}>
          {uniqueParties.map(p => <MenuItem key={p} value={p}>{p === 'All' ? 'All Parties' : p}</MenuItem>)}
        </Select>
        <Select value={docTypeFilter} onChange={e => setDocTypeFilter(e.target.value)} size="small"
          sx={{ borderRadius: 2.5, fontSize: '0.85rem', minWidth: 130 }}>
          {uniqueDocTypes.map(d => <MenuItem key={d} value={d}>{d === 'All' ? 'All Doc Types' : d}</MenuItem>)}
        </Select>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography sx={{ fontSize: '0.8rem', color: '#475569', fontWeight: 700 }}>Start:</Typography>
          <TextField
            type="date"
            size="small"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
            sx={{ width: 135, '& .MuiOutlinedInput-root': { borderRadius: 2.5, fontSize: '0.82rem' } }}
          />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography sx={{ fontSize: '0.8rem', color: '#475569', fontWeight: 700 }}>End:</Typography>
          <TextField
            type="date"
            size="small"
            value={endDate}
            onChange={e => setEndDate(e.target.value)}
            sx={{ width: 135, '& .MuiOutlinedInput-root': { borderRadius: 2.5, fontSize: '0.82rem' } }}
          />
        </Box>
        {(search || statusFilter !== 'All' || mrFilter !== 'All' || partyFilter !== 'All' || docTypeFilter !== 'All' || startDate || endDate) && (
          <Button size="small" variant="text" 
            onClick={() => { 
              setSearch(''); 
              setStatusFilter('All'); 
              setMrFilter('All'); 
              setPartyFilter('All'); 
              setDocTypeFilter('All'); 
              setStartDate(''); 
              setEndDate(''); 
            }}
            sx={{ color: '#ef4444', fontWeight: 700, fontSize: '0.8rem', textTransform: 'none' }}>
            Clear Filters
          </Button>
        )}
        <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 1 }}>
          <FilterListIcon sx={{ fontSize: 16, color: '#94a3b8' }} />
          <Typography sx={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>
            Showing {filtered.length} of {total} payments
          </Typography>
        </Box>
      </Box>

      {/* ── Table ── */}
      <TableContainer component={Paper} sx={{ borderRadius: 3.5, border: '1px solid #e2e8f0', boxShadow: 'none', overflowX: 'auto' }}>
        <Table aria-label="payment management table">
          <TableHead sx={{ bgcolor: '#fff5f5' }}>
            <TableRow>
              {['Pay No.', 'Date', 'MR Name', 'Party Name', 'Doc Type', 'Amount', 'Ref No.', 'Status', 'Actions'].map(h => (
                <TableCell key={h} sx={{ fontWeight: 800, color: '#b71c1c', fontSize: '0.78rem', py: 1.8, whiteSpace: 'nowrap' }}>{h}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={9} sx={{ textAlign: 'center', py: 8 }}>
                  <CircularProgress size={32} sx={{ color: '#d32f2f' }} />
                  <Typography sx={{ mt: 1.5, color: '#94a3b8', fontSize: '0.85rem' }}>Loading payments…</Typography>
                </TableCell>
              </TableRow>
            ) : filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} sx={{ textAlign: 'center', py: 8 }}>
                  <PaymentIcon sx={{ fontSize: 40, color: '#e2e8f0', mb: 1 }} />
                  <Typography sx={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 600 }}>No payments found</Typography>
                </TableCell>
              </TableRow>
            ) : filtered.map((p, idx) => {
              const scfg = statusConfig[p.status] || statusConfig.Pending;
              return (
                <TableRow key={p.id} sx={{ '&:hover': { bgcolor: '#fafbfc' }, '&:last-child td': { border: 0 } }}>
                  <TableCell sx={{ py: 1.5 }}>
                    <Typography sx={{ fontSize: '0.82rem', fontWeight: 800, color: '#d32f2f' }}>{p.id}</Typography>
                  </TableCell>
                  <TableCell sx={{ py: 1.5 }}>
                    <Typography sx={{ fontSize: '0.82rem', fontWeight: 700, color: '#1e293b' }}>{p.date}</Typography>
                    <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>{p.time}</Typography>
                  </TableCell>
                  <TableCell sx={{ py: 1.5 }}>
                    <Typography sx={{ fontSize: '0.82rem', fontWeight: 700, color: '#1e293b' }}>{p.mrName || '—'}</Typography>
                    <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>{p.mrCode || ''}</Typography>
                  </TableCell>
                  <TableCell sx={{ py: 1.5 }}>
                    <Typography sx={{ fontSize: '0.82rem', fontWeight: 700, color: '#1e293b' }}>{p.partyName}</Typography>
                    <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>{p.partyCode || ''}</Typography>
                  </TableCell>
                  <TableCell sx={{ py: 1.5 }}>{docTypeBadge(p.docType)}</TableCell>
                  <TableCell sx={{ py: 1.5 }}>
                    <Typography sx={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e293b' }}>{fmt(p.amount)}</Typography>
                  </TableCell>
                  <TableCell sx={{ py: 1.5 }}>
                    <Typography sx={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>{p.refNo || '—'}</Typography>
                  </TableCell>
                  <TableCell sx={{ py: 1.5 }}>
                    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, bgcolor: scfg.bg, color: scfg.color, border: `1px solid ${scfg.border}`, borderRadius: 10, px: 1.2, py: 0.35, fontSize: '0.72rem', fontWeight: 800 }}>
                      {scfg.icon} {p.status}
                    </Box>
                  </TableCell>
                  <TableCell sx={{ py: 1.5 }}>
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      <Tooltip title="View Details">
                        <IconButton size="small" onClick={() => openDetail(p)}
                          sx={{ color: '#64748b', '&:hover': { color: '#3b82f6', bgcolor: '#eff6ff' } }}>
                          <VisibilityIcon sx={{ fontSize: 17 }} />
                        </IconButton>
                      </Tooltip>
                      {p.status !== 'Verified' && userRole !== 'payment_management' && (
                        <Tooltip title="Verify Payment">
                          <IconButton size="small" onClick={() => openConfirm(p, 'Verified', 'Verified')}
                            sx={{ color: '#64748b', '&:hover': { color: '#16a34a', bgcolor: '#f0fdf4' } }}>
                            <CheckCircleIcon sx={{ fontSize: 17 }} />
                          </IconButton>
                        </Tooltip>
                      )}
                      {p.status !== 'On Hold' && userRole !== 'payment_management' && (
                        <Tooltip title="Put On Hold">
                          <IconButton size="small" onClick={() => openConfirm(p, 'On Hold', 'On Hold')}
                            sx={{ color: '#64748b', '&:hover': { color: '#0369a1', bgcolor: '#eff6ff' } }}>
                            <PauseCircleIcon sx={{ fontSize: 17 }} />
                          </IconButton>
                        </Tooltip>
                      )}
                      {p.status !== 'Rejected' && userRole !== 'payment_management' && (
                        <Tooltip title="Cancel Payment">
                          <IconButton size="small" onClick={() => openConfirm(p, 'Rejected', 'Cancelled')}
                            sx={{ color: '#64748b', '&:hover': { color: '#dc2626', bgcolor: '#fef2f2' } }}>
                            <CancelIcon sx={{ fontSize: 17 }} />
                          </IconButton>
                        </Tooltip>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {/* ── Detail Dialog ── */}
      <Dialog open={detailOpen} onClose={() => setDetailOpen(false)} maxWidth="sm" fullWidth
        PaperProps={{ sx: { borderRadius: 4, overflow: 'hidden' } }}>
        <DialogTitle sx={{ bgcolor: '#fff5f5', borderBottom: '1px solid #fde8e8', py: 2, px: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <ReceiptIcon sx={{ color: '#d32f2f', fontSize: 22 }} />
            <Box>
              <Typography sx={{ fontWeight: 900, color: '#d32f2f', fontSize: '1rem' }}>
                {selectedPayment?.id}
              </Typography>
              <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>Payment Receipt Detail</Typography>
            </Box>
          </Box>
          <IconButton size="small" onClick={() => setDetailOpen(false)} sx={{ color: '#94a3b8' }}>
            <CloseIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          {selectedPayment && (() => {
            const scfg = statusConfig[selectedPayment.status] || statusConfig.Pending;
            return (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                {/* Status badge */}
                <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.6, bgcolor: scfg.bg, color: scfg.color, border: `1.5px solid ${scfg.border}`, borderRadius: 10, px: 1.5, py: 0.5, fontSize: '0.78rem', fontWeight: 800, width: 'fit-content' }}>
                  {scfg.icon} {selectedPayment.status}
                </Box>

                {/* Info grid */}
                <Grid container spacing={2}>
                  {[
                    { label: 'Party Name', value: selectedPayment.partyName },
                    { label: 'Party Code', value: selectedPayment.partyCode || '—' },
                    { label: 'MR Name', value: selectedPayment.mrName || '—' },
                    { label: 'MR Code', value: selectedPayment.mrCode || '—' },
                    { label: 'Document Type', value: selectedPayment.docType },
                    { label: 'Bank Name', value: selectedPayment.bankName || '—' },
                    { label: 'Amount', value: fmt(selectedPayment.amount) },
                    { label: 'Reference No.', value: selectedPayment.refNo || '—' },
                    { label: 'Date', value: `${selectedPayment.date} ${selectedPayment.time}` },
                  ].map(({ label, value }) => (
                    <Grid item xs={6} key={label}>
                      <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, mb: 0.3 }}>{label}</Typography>
                      <Typography sx={{ fontSize: '0.88rem', color: '#1e293b', fontWeight: 700 }}>{value}</Typography>
                    </Grid>
                  ))}
                  {selectedPayment.notes && (
                    <Grid item xs={12}>
                      <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, mb: 0.3 }}>Notes</Typography>
                      <Typography sx={{ fontSize: '0.85rem', color: '#475569', fontWeight: 600 }}>{selectedPayment.notes}</Typography>
                    </Grid>
                  )}
                  {selectedPayment.status === 'Rejected' && selectedPayment.rejectionRemarks && (
                    <Grid item xs={12}>
                      <Box sx={{ bgcolor: '#fef2f2', border: '1.5px solid #fca5a5', borderRadius: 2, p: 1.5, mt: 0.5 }}>
                        <Typography sx={{ fontSize: '0.65rem', fontWeight: 800, color: '#dc2626', textTransform: 'uppercase', letterSpacing: 0.5, mb: 0.4 }}>❌ Rejection Reason</Typography>
                        <Typography sx={{ fontSize: '0.88rem', color: '#b91c1c', fontWeight: 700 }}>{selectedPayment.rejectionRemarks}</Typography>
                      </Box>
                    </Grid>
                  )}
                </Grid>

                {/* Receipt Photo */}
                <Box>
                  <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, mb: 1 }}>Receipt / Proof</Typography>
                  {selectedPayment.photoUrl ? (
                    selectedPayment.photoUrl.startsWith('data:application/pdf') ? (
                      <Box sx={{ width: '100%', height: 500, border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
                        <iframe 
                          src={selectedPayment.photoUrl} 
                          title="Receipt PDF Preview"
                          width="100%" 
                          height="100%" 
                          style={{ border: 'none', backgroundColor: '#fff' }}
                        />
                      </Box>
                    ) : (
                      <Box sx={{ position: 'relative', display: 'inline-block', cursor: 'pointer', borderRadius: 2, overflow: 'hidden', border: '1px solid #e2e8f0' }}
                        onClick={() => openPhoto(selectedPayment.photoUrl)}>
                        <img src={selectedPayment.photoUrl} alt="Receipt" style={{ maxWidth: '100%', maxHeight: 240, display: 'block', objectFit: 'contain' }} />
                        <Box sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(0,0,0,0)', '&:hover': { bgcolor: 'rgba(0,0,0,0.3)' }, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }}>
                          <ZoomInIcon sx={{ color: 'white', fontSize: 28, opacity: 0, '.MuiBox-root:hover &': { opacity: 1 } }} />
                        </Box>
                      </Box>
                    )
                  ) : (
                    <Box sx={{ bgcolor: '#f8fafc', border: '1px dashed #e2e8f0', borderRadius: 2, py: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                      <ImageNotSupportedIcon sx={{ fontSize: 32, color: '#cbd5e1' }} />
                      <Typography sx={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600 }}>No receipt attached</Typography>
                    </Box>
                  )}
                </Box>
              </Box>
            );
          })()}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, borderTop: '1px solid #f1f5f9', gap: 1 }}>
          <Button onClick={() => setDetailOpen(false)} variant="outlined"
            sx={{ borderRadius: 2.5, textTransform: 'none', fontWeight: 700, fontSize: '0.85rem', borderColor: '#e2e8f0', color: '#64748b', '&:hover': { borderColor: '#94a3b8' } }}>
            Close
          </Button>
          {selectedPayment?.status !== 'On Hold' && userRole !== 'payment_management' && (
            <Button onClick={() => { setDetailOpen(false); openConfirm(selectedPayment, 'On Hold', 'On Hold'); }}
              variant="outlined" startIcon={<PauseCircleIcon />}
              sx={{ borderRadius: 2.5, textTransform: 'none', fontWeight: 700, fontSize: '0.85rem', borderColor: '#93c5fd', color: '#0369a1', '&:hover': { bgcolor: '#eff6ff', borderColor: '#3b82f6' } }}>
              Hold
            </Button>
          )}
          {selectedPayment?.status !== 'Rejected' && userRole !== 'payment_management' && (
            <Button onClick={() => { setDetailOpen(false); openConfirm(selectedPayment, 'Rejected', 'Cancelled'); }}
              variant="outlined" startIcon={<CancelIcon />}
              sx={{ borderRadius: 2.5, textTransform: 'none', fontWeight: 700, fontSize: '0.85rem', borderColor: '#fca5a5', color: '#dc2626', '&:hover': { bgcolor: '#fef2f2', borderColor: '#ef4444' } }}>
              Cancel
            </Button>
          )}
          {selectedPayment?.status !== 'Verified' && userRole !== 'payment_management' && (
            <Button onClick={() => { setDetailOpen(false); openConfirm(selectedPayment, 'Verified', 'Verified'); }}
              variant="contained" startIcon={<CheckCircleIcon />}
              sx={{ borderRadius: 2.5, textTransform: 'none', fontWeight: 700, fontSize: '0.85rem', bgcolor: '#16a34a', '&:hover': { bgcolor: '#15803d' }, boxShadow: 'none' }}>
              Verify
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* ── Photo Zoom Dialog ── */}
      <Dialog open={photoOpen} onClose={() => setPhotoOpen(false)} maxWidth="md" fullWidth
        PaperProps={{ sx: { bgcolor: '#0f172a', borderRadius: 3, overflow: 'hidden' } }}>
        <Box sx={{ position: 'relative', height: '80vh', display: 'flex', flexDirection: 'column' }}>
          {/* Bottom Controls Bar */}
          {!photoUrl?.startsWith('data:application/pdf') && (
            <Box sx={{
              position: 'absolute',
              bottom: 20,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 10,
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              bgcolor: 'rgba(15, 23, 42, 0.85)',
              backdropFilter: 'blur(4px)',
              borderRadius: 3,
              px: 2.5,
              py: 0.8,
              border: '1px solid rgba(255,255,255,0.1)'
            }}>
              <Tooltip title="Zoom Out">
                <span>
                  <IconButton 
                    size="small" 
                    onClick={() => setZoomLevel(prev => Math.max(prev - 0.25, 0.5))} 
                    disabled={zoomLevel <= 0.5} 
                    sx={{ color: 'white', '&.Mui-disabled': { color: 'rgba(255,255,255,0.3)' } }}
                  >
                    <ZoomOutIcon />
                  </IconButton>
                </span>
              </Tooltip>
              
              <Typography sx={{ color: 'white', fontSize: '0.85rem', fontWeight: 700, minWidth: 45, textAlign: 'center' }}>
                {Math.round(zoomLevel * 100)}%
              </Typography>

              <Tooltip title="Zoom In">
                <span>
                  <IconButton 
                    size="small" 
                    onClick={() => setZoomLevel(prev => Math.min(prev + 0.25, 4))} 
                    disabled={zoomLevel >= 4} 
                    sx={{ color: 'white', '&.Mui-disabled': { color: 'rgba(255,255,255,0.3)' } }}
                  >
                    <ZoomInIcon />
                  </IconButton>
                </span>
              </Tooltip>

              <Box sx={{ width: '1px', height: 20, bgcolor: 'rgba(255,255,255,0.2)' }} />

              <Tooltip title="Reset Zoom">
                <IconButton size="small" onClick={() => setZoomLevel(1)} sx={{ color: 'white' }}>
                  <RestartAltIcon />
                </IconButton>
              </Tooltip>
            </Box>
          )}

          <IconButton 
            onClick={() => setPhotoOpen(false)} 
            sx={{ 
              position: 'absolute', 
              top: 12, 
              right: 12, 
              zIndex: 10, 
              bgcolor: 'rgba(15, 23, 42, 0.85)', 
              color: 'white', 
              '&:hover': { bgcolor: 'rgba(15, 23, 42, 0.95)' } 
            }}
          >
            <CloseIcon />
          </IconButton>

          {/* Image/PDF Container with Scroll support when zoomed */}
          <Box sx={{ 
            flex: 1, 
            overflow: 'auto', 
            bgcolor: '#090d16',
            p: photoUrl?.startsWith('data:application/pdf') ? 0 : 4,
            pb: photoUrl?.startsWith('data:application/pdf') ? 0 : 14,
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%'
          }}>
            {photoUrl?.startsWith('data:application/pdf') ? (
              <iframe 
                src={photoUrl} 
                title="Receipt PDF Full"
                width="100%" 
                height="100%" 
                style={{ border: 'none', backgroundColor: '#fff' }}
              />
            ) : (
              <img 
                src={photoUrl} 
                alt="Receipt Full" 
                style={{ 
                  height: `${70 * zoomLevel}vh`,
                  width: 'auto',
                  maxWidth: `${100 * zoomLevel}vw`,
                  objectFit: 'contain', 
                  borderRadius: 4,
                  boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                  transition: 'height 0.15s ease-out, max-width 0.15s ease-out',
                  display: 'inline-block',
                  verticalAlign: 'middle'
                }} 
              />
            )}
          </Box>
        </Box>
      </Dialog>

      {/* ── Confirm Action Dialog ── */}
      <Dialog open={confirmOpen} onClose={() => !updating && (setConfirmOpen(false), setRejectionRemarks(''))} maxWidth="xs" fullWidth
        PaperProps={{ sx: { borderRadius: 4 } }}>
        <DialogTitle sx={{ fontWeight: 900, fontSize: '1rem', color: '#1e293b', pb: 1 }}>
          {confirmAction?.newStatus === 'Verified' ? '✅ Verify Payment?' : confirmAction?.newStatus === 'On Hold' ? '⏸ Put Payment On Hold?' : '❌ Cancel Payment?'}
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ fontSize: '0.88rem', color: '#64748b', fontWeight: 500 }}>
            {confirmAction?.newStatus === 'Verified'
              ? `This will mark payment "${confirmAction?.id}" as Verified. Are you sure?`
              : confirmAction?.newStatus === 'On Hold'
                ? `This will put payment "${confirmAction?.id}" On Hold. Are you sure?`
                : `This will mark payment "${confirmAction?.id}" as Cancelled/Rejected. Are you sure?`}
          </Typography>
          {confirmAction?.newStatus === 'Rejected' && (
            <Box sx={{ mt: 2 }}>
              <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: '#dc2626', mb: 0.8 }}>
                Rejection Reason / Remarks <Typography component="span" sx={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 500 }}>(MR ko dikhega)</Typography>
              </Typography>
              <TextField
                fullWidth
                multiline
                minRows={2}
                maxRows={4}
                placeholder="Enter reason for rejection... (e.g. Wrong amount, Duplicate entry, etc.)"
                value={rejectionRemarks}
                onChange={(e) => setRejectionRemarks(e.target.value)}
                size="small"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    fontSize: '0.85rem',
                    '& fieldset': { borderColor: '#fca5a5' },
                    '&:hover fieldset': { borderColor: '#f87171' },
                    '&.Mui-focused fieldset': { borderColor: '#dc2626' },
                  }
                }}
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
          <Button onClick={() => { setConfirmOpen(false); setRejectionRemarks(''); }} disabled={updating} variant="outlined"
            sx={{ borderRadius: 2.5, textTransform: 'none', fontWeight: 700, fontSize: '0.85rem', borderColor: '#e2e8f0', color: '#64748b' }}>
            Cancel
          </Button>
          <Button onClick={handleStatusUpdate} disabled={updating} variant="contained"
            sx={{ borderRadius: 2.5, textTransform: 'none', fontWeight: 700, fontSize: '0.85rem', boxShadow: 'none',
              bgcolor: confirmAction?.newStatus === 'Verified' ? '#16a34a' : confirmAction?.newStatus === 'On Hold' ? '#0369a1' : '#dc2626',
              '&:hover': { bgcolor: confirmAction?.newStatus === 'Verified' ? '#15803d' : confirmAction?.newStatus === 'On Hold' ? '#075985' : '#b91c1c', boxShadow: 'none' }
            }}>
            {updating ? <CircularProgress size={16} color="inherit" sx={{ mr: 1 }} /> : null}
            {confirmAction?.newStatus === 'Verified' ? 'Yes, Verify' : confirmAction?.newStatus === 'On Hold' ? 'Yes, Hold' : 'Yes, Cancel'}
          </Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
}

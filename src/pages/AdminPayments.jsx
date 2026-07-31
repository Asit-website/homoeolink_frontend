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
import VisibilityIcon from '@mui/icons-material/Visibility';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import CloseIcon from '@mui/icons-material/Close';
import FilterListIcon from '@mui/icons-material/FilterList';
import PendingIcon from '@mui/icons-material/HourglassEmpty';
import VerifiedIcon from '@mui/icons-material/TaskAlt';
import BlockIcon from '@mui/icons-material/Block';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import PeopleIcon from '@mui/icons-material/People';
import ReceiptIcon from '@mui/icons-material/Receipt';
import ImageNotSupportedIcon from '@mui/icons-material/ImageNotSupported';
import ZoomInIcon from '@mui/icons-material/ZoomIn';

const API = `${API_BASE_URL}/api/payments`;

const statusConfig = {
  Pending:  { color: '#f59e0b', bg: '#fffbeb', border: '#fde68a', icon: <PendingIcon sx={{ fontSize: 13 }} /> },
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
  const [docTypeFilter, setDocTypeFilter] = useState('All');

  // Detail dialog
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);

  // Photo zoom dialog
  const [photoOpen, setPhotoOpen] = useState(false);
  const [photoUrl, setPhotoUrl] = useState('');

  // Confirm dialog
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null); // { id, newStatus, label }
  const [updating, setUpdating] = useState(false);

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

  useEffect(() => { fetchPayments(); }, [fetchPayments]);

  /* ── Derived lists for filter dropdowns ── */
  const uniqueMrs = ['All', ...Array.from(new Set(payments.map(p => p.mrName).filter(Boolean)))];
  const uniqueDocTypes = ['All', ...Array.from(new Set(payments.map(p => p.docType).filter(Boolean)))];

  /* ── Filtered payments ── */
  const filtered = payments.filter(p => {
    const matchSearch =
      !search ||
      (p.partyName || '').toLowerCase().includes(search.toLowerCase()) ||
      (p.mrName || '').toLowerCase().includes(search.toLowerCase()) ||
      (p.id || '').toLowerCase().includes(search.toLowerCase()) ||
      (p.refNo || '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchMr = mrFilter === 'All' || p.mrName === mrFilter;
    const matchDoc = docTypeFilter === 'All' || p.docType === docTypeFilter;
    return matchSearch && matchStatus && matchMr && matchDoc;
  });

  /* ── Stats ── */
  const total = payments.length;
  const pending = payments.filter(p => p.status === 'Pending').length;
  const verified = payments.filter(p => p.status === 'Verified').length;
  const rejected = payments.filter(p => p.status === 'Rejected').length;
  const totalAmount = payments.filter(p => p.status === 'Verified')
    .reduce((sum, p) => sum + (parseFloat(p.amount) || 0), 0);

  /* ── Update status ── */
  const handleStatusUpdate = async () => {
    if (!confirmAction) return;
    setUpdating(true);
    try {
      const res = await fetch(`${API}/${confirmAction.id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: confirmAction.newStatus })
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
    }
  };

  const openConfirm = (payment, newStatus, label) => {
    setConfirmAction({ id: payment.id, newStatus, label });
    setConfirmOpen(true);
  };

  const openDetail = (p) => { setSelectedPayment(p); setDetailOpen(true); };

  const openPhoto = (url) => { setPhotoUrl(url); setPhotoOpen(true); };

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
        <th style="border: 1px solid #cbd5e1; padding: 8px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif; text-align: right;">Amount (₹)</th>
        <th style="border: 1px solid #cbd5e1; padding: 8px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Ref No.</th>
        <th style="border: 1px solid #cbd5e1; padding: 8px; color: #ffffff; font-family: 'Segoe UI', Arial, sans-serif;">Status</th>
      </tr>
    `;

    // Add Data rows
    filtered.forEach((p) => {
      const statusColor = p.status === 'Verified' ? '#16a34a' : p.status === 'Rejected' ? '#dc2626' : '#f59e0b';
      rowsHtml += `
        <tr style="height: 28px;">
          <td style="border: 1px solid #cbd5e1; padding: 6px; font-weight: bold; color: #d32f2f; font-family: 'Segoe UI', Arial, sans-serif;">${p.id || ''}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px; font-family: 'Segoe UI', Arial, sans-serif;">${p.date || ''} ${p.time || ''}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px; font-weight: bold; font-family: 'Segoe UI', Arial, sans-serif;">${p.mrName || ''}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px; font-family: 'Segoe UI', Arial, sans-serif;">${p.mrCode || ''}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px; font-weight: bold; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif;">${p.partyName || ''}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px; font-family: 'Segoe UI', Arial, sans-serif;">${p.partyCode || ''}</td>
          <td style="border: 1px solid #cbd5e1; padding: 6px; font-family: 'Segoe UI', Arial, sans-serif;">${p.docType || ''}</td>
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
        <td style="border: 2px solid #10b981; padding: 6px; color: #0d47a1; font-family: 'Segoe UI', Arial, sans-serif; text-align: right;" colspan="5">Grand Total Amount: ₹ ${totalAmountSum.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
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
    link.setAttribute("download", `Payment_Management_Report_${new Date().toISOString().split('T')[0]}.xls`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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
            Export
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
          sx={{ width: 260, '& .MuiOutlinedInput-root': { borderRadius: 2.5, fontSize: '0.85rem' } }}
          InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon sx={{ fontSize: 18, color: '#94a3b8' }} /></InputAdornment> }}
        />
        <Select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} size="small"
          sx={{ borderRadius: 2.5, fontSize: '0.85rem', minWidth: 140 }}>
          {['All', 'Pending', 'Verified', 'Rejected'].map(s => <MenuItem key={s} value={s}>{s === 'All' ? 'All Status' : s}</MenuItem>)}
        </Select>
        <Select value={mrFilter} onChange={e => setMrFilter(e.target.value)} size="small"
          sx={{ borderRadius: 2.5, fontSize: '0.85rem', minWidth: 160 }}>
          {uniqueMrs.map(mr => <MenuItem key={mr} value={mr}>{mr === 'All' ? 'All MRs' : mr}</MenuItem>)}
        </Select>
        <Select value={docTypeFilter} onChange={e => setDocTypeFilter(e.target.value)} size="small"
          sx={{ borderRadius: 2.5, fontSize: '0.85rem', minWidth: 150 }}>
          {uniqueDocTypes.map(d => <MenuItem key={d} value={d}>{d === 'All' ? 'All Doc Types' : d}</MenuItem>)}
        </Select>
        {(search || statusFilter !== 'All' || mrFilter !== 'All' || docTypeFilter !== 'All') && (
          <Button size="small" variant="text" onClick={() => { setSearch(''); setStatusFilter('All'); setMrFilter('All'); setDocTypeFilter('All'); }}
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
                </Grid>

                {/* Receipt Photo */}
                <Box>
                  <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, mb: 1 }}>Receipt / Proof</Typography>
                  {selectedPayment.photoUrl ? (
                    <Box sx={{ position: 'relative', display: 'inline-block', cursor: 'pointer', borderRadius: 2, overflow: 'hidden', border: '1px solid #e2e8f0' }}
                      onClick={() => openPhoto(selectedPayment.photoUrl)}>
                      <img src={selectedPayment.photoUrl} alt="Receipt" style={{ maxWidth: '100%', maxHeight: 240, display: 'block', objectFit: 'contain' }} />
                      <Box sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(0,0,0,0)', '&:hover': { bgcolor: 'rgba(0,0,0,0.3)' }, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }}>
                        <ZoomInIcon sx={{ color: 'white', fontSize: 28, opacity: 0, '.MuiBox-root:hover &': { opacity: 1 } }} />
                      </Box>
                    </Box>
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
        PaperProps={{ sx: { bgcolor: '#0f172a', borderRadius: 3 } }}>
        <Box sx={{ position: 'relative', p: 1 }}>
          <IconButton onClick={() => setPhotoOpen(false)} sx={{ position: 'absolute', top: 8, right: 8, zIndex: 10, bgcolor: 'rgba(255,255,255,0.1)', color: 'white', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}>
            <CloseIcon />
          </IconButton>
          <img src={photoUrl} alt="Receipt Full" style={{ width: '100%', maxHeight: '80vh', objectFit: 'contain', display: 'block', borderRadius: 8 }} />
        </Box>
      </Dialog>

      {/* ── Confirm Action Dialog ── */}
      <Dialog open={confirmOpen} onClose={() => !updating && setConfirmOpen(false)} maxWidth="xs" fullWidth
        PaperProps={{ sx: { borderRadius: 4 } }}>
        <DialogTitle sx={{ fontWeight: 900, fontSize: '1rem', color: '#1e293b', pb: 1 }}>
          {confirmAction?.newStatus === 'Verified' ? '✅ Verify Payment?' : '❌ Cancel Payment?'}
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ fontSize: '0.88rem', color: '#64748b', fontWeight: 500 }}>
            {confirmAction?.newStatus === 'Verified'
              ? `This will mark payment "${confirmAction?.id}" as Verified. Are you sure?`
              : `This will mark payment "${confirmAction?.id}" as Cancelled/Rejected. Are you sure?`}
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
          <Button onClick={() => setConfirmOpen(false)} disabled={updating} variant="outlined"
            sx={{ borderRadius: 2.5, textTransform: 'none', fontWeight: 700, fontSize: '0.85rem', borderColor: '#e2e8f0', color: '#64748b' }}>
            Cancel
          </Button>
          <Button onClick={handleStatusUpdate} disabled={updating} variant="contained"
            sx={{ borderRadius: 2.5, textTransform: 'none', fontWeight: 700, fontSize: '0.85rem', boxShadow: 'none',
              bgcolor: confirmAction?.newStatus === 'Verified' ? '#16a34a' : '#dc2626',
              '&:hover': { bgcolor: confirmAction?.newStatus === 'Verified' ? '#15803d' : '#b91c1c', boxShadow: 'none' }
            }}>
            {updating ? <CircularProgress size={16} color="inherit" sx={{ mr: 1 }} /> : null}
            {confirmAction?.newStatus === 'Verified' ? 'Yes, Verify' : 'Yes, Cancel'}
          </Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
}

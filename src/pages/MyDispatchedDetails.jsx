import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  IconButton,
  TextField,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  Chip,
  Select,
  MenuItem,
  Pagination,
  Divider
} from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';

import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CloseIcon from '@mui/icons-material/Close';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import { API_BASE_URL } from '../config';
import ReceiptIcon from '@mui/icons-material/Receipt';
import FilePresentIcon from '@mui/icons-material/FilePresent';

export default function MyDispatchedDetails({ orders = [], parties = [], mrs = [], userName, userId, userRole }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [showSinglePreview, setShowSinglePreview] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [fetchedOrders, setFetchedOrders] = useState([]);
  const [totalOrders, setTotalOrders] = useState(0);
  const rowsPerPage = 10;

  const handleViewOrder = async (order) => {
    setSelectedOrder(order);
    try {
      const res = await fetch(`${API_BASE_URL}/api/orders/${order.dbId || order.id}`);
      if (res.ok) {
        const fullOrder = await res.json();
        setSelectedOrder(fullOrder);
      }
    } catch (err) {
      console.error("Failed to fetch full order details in MyDispatchedDetails:", err);
    }
  };

  const getGroupsList = (order) => {
    if (!order) return [];
    let groups = order.groups;
    if (groups && typeof groups === 'string') {
      try { groups = JSON.parse(groups); } catch (e) { groups = null; }
    }
    return Array.isArray(groups) ? groups : [];
  };

  const getDispatchCategory = (order) => {
    if (!order) return '—';
    const st = (order.status || '').trim();
    if (st !== 'Dispatched from Company') {
      return '—';
    }

    let sendDetails = order.sendThroughDetails;
    if (sendDetails && typeof sendDetails === 'string') {
      try { sendDetails = JSON.parse(sendDetails); } catch (e) { sendDetails = {}; }
    }
    sendDetails = sendDetails || {};

    if (sendDetails.finalDispatched === true) {
      return 'Final Dispatch';
    }
    if (sendDetails.finalDispatched === false) {
      return 'Part Dispatch';
    }

    const groups = getGroupsList(order);
    if (groups.length > 0) {
      const dispatchedGroups = groups.filter(g => g && (g.dispatched === true || g.selected === true));
      if (dispatchedGroups.length > 0) {
        if (dispatchedGroups.length === groups.length) {
          return 'Final Dispatch';
        }
        return 'Part Dispatch';
      }
    }

    return 'Part Dispatch';
  };

  useEffect(() => {
    const fetchDispatched = async () => {
      try {
        const params = new URLSearchParams();
        params.append('status', 'Dispatched from Company');
        const hasClientFilter = Boolean(fromDate || toDate || selectedCategory || searchQuery);
        if (hasClientFilter) {
          params.append('limit', 1000);
        } else {
          params.append('page', currentPage);
          params.append('limit', rowsPerPage);
        }
        if (searchQuery) params.append('search', searchQuery);
        if (userRole === 'digital_user' && (userName || userId)) {
          params.append('dispatchedBy', userName || userId);
        }

        const res = await fetch(`${API_BASE_URL}/api/orders?${params.toString()}`);
        if (res.ok) {
          const data = await res.json();
          if (data && Array.isArray(data.orders)) {
            setFetchedOrders(data.orders);
            setTotalOrders(data.totalOrders ?? data.orders.length);
          } else if (Array.isArray(data)) {
            setFetchedOrders(data);
            setTotalOrders(data.length);
          }
        }
      } catch (err) {
        console.error('Error fetching dispatched orders:', err);
      }
    };
    fetchDispatched();
  }, [currentPage, searchQuery, fromDate, toDate, selectedCategory, userRole, userName, userId]);

  const formatOrderNoForDisplay = (order) => {
    if (!order) return '';
    if (order.orderNo) {
      return order.orderNo.includes('/') ? order.orderNo.split('/')[0] : order.orderNo;
    }
    return `SCDORD${String(order.dbId || order.id).padStart(3, '0')}`;
  };

  const orderMatchesSearch = (order, query) => {
    if (!query || !query.trim()) return true;
    const q = query.trim().toLowerCase();

    const orderNoStr = formatOrderNoForDisplay(order).toLowerCase();
    if (orderNoStr.includes(q)) return true;
    if (String(order.id || order.dbId || '').toLowerCase().includes(q)) return true;

    if ((order.partyName || '').toLowerCase().includes(q)) return true;
    if ((order.mrName || '').toLowerCase().includes(q)) return true;

    if ((order.invoiceNo || '').toLowerCase().includes(q)) return true;

    const invoicesList = Array.isArray(order.invoices) ? order.invoices : [];
    if (invoicesList.some(inv => inv && inv.invoiceNo && String(inv.invoiceNo).toLowerCase().includes(q))) {
      return true;
    }

    let groups = order.groups;
    if (typeof groups === 'string') {
      try { groups = JSON.parse(groups); } catch { groups = []; }
    }
    if (Array.isArray(groups)) {
      if (groups.some(g => g && g.invoiceNo && String(g.invoiceNo).toLowerCase().includes(q))) {
        return true;
      }
    }

    return false;
  };

  const orderMatchesDateRange = (order, fromDate, toDate) => {
    if (!fromDate && !toDate) return true;

    const start = fromDate ? dayjs(fromDate).startOf('day') : null;
    const end = toDate ? dayjs(toDate).endOf('day') : null;

    const isDateInRange = (dateVal) => {
      if (!dateVal) return false;
      const d = dayjs(dateVal);
      if (!d.isValid()) return false;
      if (start && d.isBefore(start, 'day')) return false;
      if (end && d.isAfter(end, 'day')) return false;
      return true;
    };

    if (isDateInRange(order.date)) return true;
    if (isDateInRange(order.createdAt)) return true;
    if (isDateInRange(order.updatedAt)) return true;
    if (isDateInRange(order.invoiceDate)) return true;

    if (Array.isArray(order.invoices) && order.invoices.length > 0) {
      const hasMatchingInvoice = order.invoices.some(inv => 
        isDateInRange(inv.invoiceDate) || isDateInRange(inv.createdAt) || isDateInRange(inv.updatedAt)
      );
      if (hasMatchingInvoice) return true;
    }

    let groups = order.groups;
    if (typeof groups === 'string') {
      try { groups = JSON.parse(groups); } catch { groups = []; }
    }
    if (Array.isArray(groups) && groups.length > 0) {
      const hasMatchingGroup = groups.some(g => 
        isDateInRange(g.challanDate) || isDateInRange(g.invoiceDate)
      );
      if (hasMatchingGroup) return true;
    }

    return false;
  };

  const displayOrders = useMemo(() => {
    let list = fetchedOrders.length > 0 ? fetchedOrders : orders.filter(o => o.status === 'Dispatched from Company');
    if (searchQuery) {
      list = list.filter(o => orderMatchesSearch(o, searchQuery));
    }
    if (selectedCategory) {
      list = list.filter(o => getDispatchCategory(o) === selectedCategory);
    }
    if (fromDate || toDate) {
      list = list.filter(o => orderMatchesDateRange(o, fromDate, toDate));
    }
    return list;
  }, [fetchedOrders, orders, searchQuery, selectedCategory, fromDate, toDate]);

  const isClientFiltered = Boolean(fromDate || toDate || selectedCategory || searchQuery);
  const totalCount = isClientFiltered ? displayOrders.length : totalOrders;
  const totalPages = Math.max(1, Math.ceil(totalCount / rowsPerPage));
  const visibleOrders = useMemo(() => {
    if (isClientFiltered) {
      const start = (currentPage - 1) * rowsPerPage;
      return displayOrders.slice(start, start + rowsPerPage);
    }
    return displayOrders;
  }, [displayOrders, currentPage, rowsPerPage, isClientFiltered]);


  const getDocumentsList = (order) => {
    if (!order) return [];
    const docs = order.documents;
    if (Array.isArray(docs)) return docs;
    if (typeof docs === 'string') {
      try {
        return JSON.parse(docs) || [];
      } catch {
        return [];
      }
    }
    return [];
  };

  const getSendThroughDetails = (order) => {
    if (!order) return {};
    const s = order.sendThroughDetails;
    if (typeof s === 'object' && s !== null) return s;
    if (typeof s === 'string') {
      try {
        return JSON.parse(s) || {};
      } catch {
        return {};
      }
    }
    return {};
  };

  // Helper to check if a document is PDF
  const isPdfFile = (doc) => {
    if (!doc || !doc.dataUrl) return false;
    return (
      doc.name.toLowerCase().endsWith('.pdf') ||
      doc.dataUrl.startsWith('data:application/pdf') ||
      doc.dataUrl.startsWith('data:octet-stream')
    );
  };

  // Memoized blob URL for previewing active document inside modal
  const singlePdfBlobUrl = useMemo(() => {
    if (!previewDoc || !previewDoc.dataUrl) return null;
    if (!isPdfFile(previewDoc)) return null;
    try {
      const [header, base64Data] = previewDoc.dataUrl.split(',');
      const mimeMatch = header.match(/:(.*?);/);
      const mime = mimeMatch ? mimeMatch[1] : 'application/pdf';
      const byteChars = atob(base64Data);
      const byteNumbers = new Uint8Array(byteChars.length);
      for (let i = 0; i < byteChars.length; i++) byteNumbers[i] = byteChars.charCodeAt(i);
      const blob = new Blob([byteNumbers], { type: mime });
      return URL.createObjectURL(blob);
    } catch (e) {
      console.error("Error generating blob URL for preview PDF:", e);
      return null;
    }
  }, [previewDoc, showSinglePreview]);

  return (
    <Box sx={{ p: 4, fontFamily: 'Inter, sans-serif' }}>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 0.5 }}>
          <Box sx={{ width: 4, height: 28, bgcolor: '#d32f2f', borderRadius: 2 }} />
          <Typography variant="h5" sx={{ fontWeight: 900, color: '#1e293b', letterSpacing: -0.3 }}>My Dispatched Details</Typography>
        </Box>
        <Typography variant="body2" sx={{ color: '#64748b', ml: 3.5, fontWeight: 500 }}>View all completed and partially-dispatched orders with invoice & challan records</Typography>
      </Box>

      {/* Filter Card */}
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Paper sx={{ p: 3, border: '1px solid #e2e8f0', borderRadius: 3.5, boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)', mb: 4 }}>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
            <TextField
              size="small"
              placeholder="Search by Order ID, Party Name, MR Name or Invoice..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              sx={{ minWidth: 320, flexGrow: 1 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: '#94a3b8', fontSize: 20 }} />
                  </InputAdornment>
                ),
                endAdornment: searchQuery && (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={() => { setSearchQuery(''); setCurrentPage(1); }}>
                      <ClearIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

            {/* Date Fields */}
            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
              <DatePicker
                label="From Date"
                value={fromDate}
                onChange={(val) => { setFromDate(val); setCurrentPage(1); }}
                slotProps={{
                  textField: {
                    size: 'small',
                    sx: { 
                      '& .MuiOutlinedInput-root': { borderRadius: 2.5, fontSize: '0.82rem', width: '150px' }
                    }
                  }
                }}
              />
              <Typography sx={{ color: '#94a3b8', fontSize: '0.78rem', fontWeight: 600 }}>to</Typography>
              <DatePicker
                label="To Date"
                value={toDate}
                onChange={(val) => { setToDate(val); setCurrentPage(1); }}
                slotProps={{
                  textField: {
                    size: 'small',
                    sx: { 
                      '& .MuiOutlinedInput-root': { borderRadius: 2.5, fontSize: '0.82rem', width: '150px' }
                    }
                  }
                }}
              />
            </Box>

            {/* Category Select */}
            <Select
              value={selectedCategory}
              onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }}
              displayEmpty
              size="small"
              sx={{
                borderRadius: 2.5,
                fontSize: '0.82rem',
                minWidth: '150px',
                textAlign: 'left'
              }}
            >
              <MenuItem value="">Select Category</MenuItem>
              <MenuItem value="Part Dispatch">Part Dispatch</MenuItem>
              <MenuItem value="Final Dispatch">Final Dispatch</MenuItem>
            </Select>

            {(searchQuery || selectedCategory || fromDate || toDate) && (
              <Button
                variant="outlined"
                size="small"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('');
                  setFromDate(null);
                  setToDate(null);
                  setCurrentPage(1);
                }}
                sx={{
                  borderColor: '#cbd5e1',
                  color: '#475569',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  borderRadius: 2.5,
                  textTransform: 'none',
                  height: 38,
                  px: 2,
                  '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' }
                }}
              >
                Clear
              </Button>
            )}

            <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600, ml: 'auto' }}>
              Found {totalOrders || displayOrders.length} dispatched orders
            </Typography>
          </Box>
        </Paper>
      </LocalizationProvider>

      {/* Orders Table */}
      <TableContainer component={Paper} sx={{ border: '1px solid #e2e8f0', borderRadius: 3.5, boxShadow: 'none', overflow: 'hidden' }}>
        <Table sx={{ minWidth: 700 }}>
          <TableHead sx={{ bgcolor: '#f8fafc' }}>
            <TableRow>
              <TableCell sx={{ color: '#475569', fontWeight: 800, fontSize: '0.78rem', py: 2 }}>Order ID</TableCell>
              <TableCell sx={{ color: '#475569', fontWeight: 800, fontSize: '0.78rem', py: 2 }}>MR Name</TableCell>
              <TableCell sx={{ color: '#475569', fontWeight: 800, fontSize: '0.78rem', py: 2 }}>Party Name</TableCell>
              <TableCell sx={{ color: '#475569', fontWeight: 800, fontSize: '0.78rem', py: 2 }}>Invoice No.</TableCell>
              <TableCell sx={{ color: '#475569', fontWeight: 800, fontSize: '0.78rem', py: 2 }}>Total Amount</TableCell>
              <TableCell sx={{ color: '#475569', fontWeight: 800, fontSize: '0.78rem', py: 2 }}>Category</TableCell>
              <TableCell align="center" sx={{ color: '#475569', fontWeight: 800, fontSize: '0.78rem', py: 2 }}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {displayOrders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 8 }}>
                  <Typography sx={{ color: '#94a3b8', fontWeight: 600 }}>No dispatched orders found.</Typography>
                </TableCell>
              </TableRow>
            ) : (
              visibleOrders.map((order) => {
                const details = getSendThroughDetails(order);
                const isFinal = details.finalDispatched === true;
                
                // Relational Invoices Calculations
                const invoicesList = Array.isArray(order.invoices) && order.invoices.length > 0 
                  ? order.invoices 
                  : [];

                const displayInvoiceNo = invoicesList.length > 0
                  ? invoicesList.map(inv => inv.invoiceNo).filter(Boolean).join(', ')
                  : (order.invoiceNo || 'N/A');

                const displayTotalAmount = invoicesList.length > 0
                  ? invoicesList.reduce((sum, inv) => sum + (inv.totalInvoiceAmount || 0), 0)
                  : (order.totalInvoiceAmount || 0);

                return (
                  <TableRow key={order.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                    <TableCell sx={{ fontWeight: 800, color: '#d32f2f', fontSize: '0.82rem' }}>
                      {formatOrderNoForDisplay(order)}
                    </TableCell>
                    <TableCell sx={{ color: '#64748b', fontWeight: 700, fontSize: '0.8' }}>
                      {order.mrName || '--'}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 800, color: '#1e293b', fontSize: '0.82rem' }}>
                      {order.partyName || '--'}
                    </TableCell>
                    <TableCell sx={{ color: '#64748b', fontWeight: 600, fontSize: '0.8rem' }}>
                      {displayInvoiceNo}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#16a34a', fontSize: '0.82rem' }}>
                      ₹{displayTotalAmount.toFixed(2)}
                    </TableCell>
                    <TableCell>
                      {(() => {
                        const cat = getDispatchCategory(order);
                        if (cat === 'Final Dispatch') {
                          return (
                            <Chip
                              label="Final Dispatch"
                              size="small"
                              sx={{
                                fontWeight: 800,
                                fontSize: '0.7rem',
                                height: 24,
                                borderRadius: '6px',
                                px: 0.5,
                                bgcolor: '#e0f2fe',
                                color: '#0369a1',
                                border: '1px solid #bae6fd'
                              }}
                            />
                          );
                        }
                        if (cat === 'Part Dispatch') {
                          return (
                            <Chip
                              label="Part Dispatch"
                              size="small"
                              sx={{
                                fontWeight: 800,
                                fontSize: '0.7rem',
                                height: 24,
                                borderRadius: '6px',
                                px: 0.5,
                                bgcolor: '#fef3c7',
                                color: '#b45309',
                                border: '1px solid #fde68a'
                              }}
                            />
                          );
                        }
                        return (
                          <Typography sx={{ fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600 }}>
                            —
                          </Typography>
                        );
                      })()}
                    </TableCell>
                    <TableCell align="center">
                      <IconButton
                        size="small"
                        onClick={() => handleViewOrder(order)}
                        sx={{ color: '#64748b', '&:hover': { color: '#0f172a', bgcolor: '#f1f5f9' } }}
                      >
                        <VisibilityIcon sx={{ fontSize: 18 }} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={(e, val) => setCurrentPage(val)}
            sx={{
              '& .MuiPaginationItem-root': { borderRadius: 1.5, fontSize: '0.75rem', fontWeight: 700 },
              '& .Mui-selected': { bgcolor: '#d32f2f !important', color: 'white !important' }
            }}
          />
        </Box>
      )}

      {/* Detailed View Modal */}
      <Dialog
        open={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        maxWidth="md"
        fullWidth
        sx={{ '& .MuiDialog-paper': { borderRadius: 4 } }}
      >
        <DialogTitle sx={{ fontWeight: 900, color: '#1e293b', pb: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <LocalShippingIcon sx={{ color: '#d32f2f' }} />
            <span>Dispatch Details: {selectedOrder ? formatOrderNoForDisplay(selectedOrder) : ''}</span>
          </Box>
          <IconButton onClick={() => setSelectedOrder(null)} sx={{ color: '#94a3b8' }}>
            <CloseIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </DialogTitle>
        <Divider />
        <DialogContent sx={{ p: 3 }}>
          {selectedOrder && (() => {
            const groupsList = getGroupsList(selectedOrder);
            const dispatchedGroups = groupsList.filter(g => g.dispatched);
            
            const finalInvoicesList = (Array.isArray(selectedOrder.invoices) && selectedOrder.invoices.length > 0)
              ? selectedOrder.invoices
              : [{
                  invoiceNo: selectedOrder.invoiceNo || 'N/A',
                  invoiceDate: selectedOrder.invoiceDate || 'N/A',
                  invoiceAmount: selectedOrder.invoiceAmount || 0,
                  gstAmount: selectedOrder.gstAmount || 0,
                  totalInvoiceAmount: selectedOrder.totalInvoiceAmount || 0,
                  documents: Array.isArray(selectedOrder.documents) ? selectedOrder.documents : [],
                  groups: dispatchedGroups.map(g => g.name)
                }];

            const getInvoiceGroupItems = (invoice) => {
              return dispatchedGroups.filter(g => {
                if (g.invoiceNo === invoice.invoiceNo) return true;
                if (!g.invoiceNo && invoice.invoiceNo === (selectedOrder.invoiceNo || 'N/A')) return true;
                return false;
              });
            };

            return (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, width: '100%', boxSizing: 'border-box' }}>
                {/* ─── INVOICE CARDS SECTION ─── */}
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#1e293b', mb: 0, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <ReceiptIcon sx={{ fontSize: 20, color: '#d32f2f' }} /> Dispatched Invoice Records ({finalInvoicesList.length})
                  </Typography>
                </Box>
                {finalInvoicesList.map((inv, idx) => {
                  const matchedGroups = getInvoiceGroupItems(inv);
                  return (
                    <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3.5, border: '1px solid #e2e8f0', bgcolor: '#f8fafc', width: '100%', boxSizing: 'border-box' }} key={idx}>
                            {/* Invoice Title Header */}
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, borderBottom: '1px solid #e2e8f0', pb: 1 }}>
                              <Typography sx={{ fontWeight: 900, color: '#1e293b', fontSize: '0.9rem' }}>
                                📄 Invoice: <span style={{ color: '#d32f2f' }}>{inv.invoiceNo}</span>
                              </Typography>
                              <Chip 
                                label={`Groups: ${inv.groups.join(', ')}`} 
                                size="small" 
                                sx={{ fontWeight: 700, fontSize: '0.68rem', bgcolor: '#e3f2fd', color: '#1565c0', border: '1px solid #90caf9' }} 
                              />
                            </Box>

                            {/* Invoice Fields Grid */}
                            <Grid container spacing={1.5} sx={{ mb: 2.5 }}>
                              <Grid item xs={6}>
                                <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600 }}>Invoice Date</Typography>
                                <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e293b' }}>{inv.invoiceDate}</Typography>
                              </Grid>
                              <Grid item xs={6}>
                                <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600 }}>Invoice Amount</Typography>
                                <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e293b' }}>₹{(inv.invoiceAmount).toFixed(2)}</Typography>
                              </Grid>
                              <Grid item xs={6}>
                                <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600 }}>GST Amount</Typography>
                                <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e293b' }}>₹{(inv.gstAmount).toFixed(2)}</Typography>
                              </Grid>
                              <Grid item xs={6}>
                                <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600 }}>Total Invoice Amount</Typography>
                                <Typography variant="body2" sx={{ fontWeight: 900, color: '#16a34a' }}>₹{(inv.totalInvoiceAmount).toFixed(2)}</Typography>
                              </Grid>
                            </Grid>

                            {/* Invoice specific dispatched group items */}
                            <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 800, display: 'block', mb: 1, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                              📦 Dispatched Group Items ({matchedGroups.length})
                            </Typography>
                            <TableContainer component={Box} sx={{ border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden', bgcolor: 'white', mb: 2.5 }}>
                              <Table size="small">
                                <TableHead sx={{ bgcolor: '#f1f5f9' }}>
                                  <TableRow>
                                    <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.68rem', py: 0.5 }}>Group</TableCell>
                                    <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.68rem', py: 0.5 }}>Size</TableCell>
                                    <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.68rem', py: 0.5 }}>Count</TableCell>
                                    <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.68rem', py: 0.5 }}>Challan No.</TableCell>
                                    <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.68rem', py: 0.5 }}>Date</TableCell>
                                    <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.68rem', py: 0.5 }}>Remarks</TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {matchedGroups.map((group, gIdx) => (
                                    <TableRow key={group.id || gIdx}>
                                      <TableCell sx={{ fontWeight: 700, color: '#0d47a1', fontSize: '0.72rem', py: 0.5 }}>{group.name || '--'}</TableCell>
                                      <TableCell sx={{ fontSize: '0.72rem', color: '#475569', py: 0.5 }}>{group.size || '--'}</TableCell>
                                      <TableCell sx={{ fontSize: '0.72rem', color: '#475569', py: 0.5 }}>{group.count || '--'}</TableCell>
                                      <TableCell sx={{ fontWeight: 600, color: '#1e293b', fontSize: '0.72rem', py: 0.5 }}>{group.challanNo || '--'}</TableCell>
                                      <TableCell sx={{ fontSize: '0.72rem', color: '#475569', py: 0.5 }}>{group.challanDate || '--'}</TableCell>
                                      <TableCell sx={{ fontSize: '0.72rem', color: '#64748b', py: 0.5, fontStyle: 'italic' }}>{group.remarks || '--'}</TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </TableContainer>

                            {/* Invoice specific documents */}
                            <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 800, display: 'block', mb: 1, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                              📎 Invoice Attachments ({inv.documents.length})
                            </Typography>
                            {inv.documents.length === 0 ? (
                              <Typography variant="body2" sx={{ color: '#94a3b8', fontStyle: 'italic', pl: 0.5, fontSize: '0.75rem' }}>No documents uploaded.</Typography>
                            ) : (
                              <TableContainer component={Box} sx={{ border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden', bgcolor: 'white' }}>
                                <Table size="small">
                                  <TableHead sx={{ bgcolor: '#f1f5f9' }}>
                                    <TableRow>
                                      <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.68rem', py: 0.5 }}>File Name</TableCell>
                                      <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.68rem', py: 0.5 }}>Size</TableCell>
                                      <TableCell align="center" sx={{ fontWeight: 800, color: '#475569', fontSize: '0.68rem', py: 0.5 }}>Action</TableCell>
                                    </TableRow>
                                  </TableHead>
                                  <TableBody>
                                    {inv.documents.map((doc) => (
                                      <TableRow key={doc.id}>
                                        <TableCell sx={{ fontSize: '0.72rem', fontWeight: 600, color: '#1e293b', py: 0.5 }}>{doc.name}</TableCell>
                                        <TableCell sx={{ fontSize: '0.72rem', color: '#64748b', py: 0.5 }}>{doc.size}</TableCell>
                                        <TableCell align="center" sx={{ py: 0.5 }}>
                                          <IconButton
                                            size="small"
                                            onClick={() => {
                                              setPreviewDoc(doc);
                                              setShowSinglePreview(true);
                                            }}
                                            sx={{ color: '#3b82f6', p: 0.25 }}
                                          >
                                            <VisibilityIcon sx={{ fontSize: 14 }} />
                                          </IconButton>
                                        </TableCell>
                                      </TableRow>
                                    ))}
                                  </TableBody>
                                </Table>
                              </TableContainer>
                            )}
                          </Paper>
                      );
                    })}

                {/* ─── COMMUNICATION DETAILS ─── */}
                <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, border: '1px solid #e2e8f0', width: '100%', boxSizing: 'border-box' }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#1e293b', mb: 2 }}>
                      ✉️ Dispatch Communication Details
                    </Typography>
                    <Grid container spacing={1.5}>
                      {(() => {
                        const details = getSendThroughDetails(selectedOrder);
                        const displayFields = [
                          { label: 'Party Mobile 1', val: details.partyMobile1, checked: details.checkPartyMob1 },
                          { label: 'Party Mobile 2', val: details.partyMobile2, checked: details.checkPartyMob2 },
                          { label: 'Party Email 1', val: details.partyEmail1, checked: details.checkPartyEml1 },
                          { label: 'Party Email 2', val: details.partyEmail2, checked: details.checkPartyEml2 },
                          { label: 'ASM Mobile 1', val: details.asmMobile1, checked: details.checkAsmMob1 },
                          { label: 'ASM Mobile 2', val: details.asmMobile2, checked: details.checkAsmMob2 },
                          { label: 'ASM Email', val: details.asmEmail, checked: details.checkAsmEml }
                        ].filter(f => f.val);

                        if (displayFields.length === 0) {
                          return (
                            <Grid item xs={12}>
                              <Typography variant="body2" sx={{ color: '#94a3b8', fontStyle: 'italic' }}>No custom communication details were configured.</Typography>
                            </Grid>
                          );
                        }

                        return displayFields.map((f, i) => (
                          <Grid item xs={12} sm={6} md={4} key={i}>
                            <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600 }}>{f.label}</Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e293b' }}>{f.val}</Typography>
                              {f.checked && <Chip label="Sent ✓" size="small" color="success" sx={{ height: 16, fontSize: '0.55rem', fontWeight: 800 }} />}
                            </Box>
                          </Grid>
                        ));
                      })()}
                    </Grid>
                  </Paper>
              </Box>
            );
          })()}
        </DialogContent>
      </Dialog>

      {/* Single Document Preview Dialog */}
      <Dialog
        open={showSinglePreview}
        onClose={() => { setShowSinglePreview(false); setPreviewDoc(null); }}
        maxWidth="md"
        fullWidth
        sx={{ '& .MuiDialog-paper': { borderRadius: 4 } }}
      >
        <DialogTitle sx={{ fontWeight: 900, color: '#1e293b', pb: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Preview: {previewDoc?.name}</span>
          <Button variant="outlined" size="small" onClick={() => { setShowSinglePreview(false); setPreviewDoc(null); }} sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700 }}>Close</Button>
        </DialogTitle>
        <DialogContent dividers sx={{ py: 2 }}>
          {previewDoc ? (
            <Box sx={{ height: '600px', border: '1px solid #e2e8f0', borderRadius: 2.5, overflow: 'hidden', bgcolor: '#f8fafc', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              {isPdfFile(previewDoc) ? (
                singlePdfBlobUrl ? (
                  <iframe src={singlePdfBlobUrl} width="100%" height="100%" title="Single PDF Preview" style={{ border: 'none' }} />
                ) : (
                  <Typography sx={{ color: '#ef4444', fontWeight: 700 }}>Unable to render PDF Preview</Typography>
                )
              ) : (
                <img src={previewDoc.dataUrl} alt="Attached Preview" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
              )}
            </Box>
          ) : null}
        </DialogContent>
      </Dialog>
    </Box>
  );
}

import React, { useState, useEffect, useMemo } from 'react';
import { API_BASE_URL } from '../config';
import {
  Box, Typography, Card, CardContent, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Chip, IconButton, TextField,
  Select, MenuItem, InputAdornment, Drawer, Grid, Button, Dialog,
  DialogTitle, DialogContent, DialogActions, Divider, Pagination, CircularProgress
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CloseIcon from '@mui/icons-material/Close';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const initialOrders = [
  {
    id: 'SCDORD001', date: '20 May 2025', time: '10:30 AM', partyName: 'SHREE MEDICAL STORE', city: 'Patna, Bihar',
    status: 'Pending', lastUpdated: '20 May 2025, 10:30 AM',
    items: [
      { name: 'Arnica Montana', category: 'Dilution', dilution: '30C', packing: '30ml', qty: 10 },
      { name: 'Belladonna', category: 'Bio', bio: 'Bio 1', packing: '25gm', qty: 5 },
    ],
    remarks: 'Urgent delivery needed', attachment: 'order_photo_28052025.jpg'
  },
  {
    id: 'SCDORD002', date: '19 May 2025', time: '04:15 PM', partyName: 'JANATA MEDICAL HALL', city: 'Gaya, Bihar',
    status: 'Approved', lastUpdated: '19 May 2025, 04:15 PM',
    items: [
      { name: 'Nux Vomica', category: 'Dilution', dilution: '200C', packing: '100ml', qty: 20 },
    ],
    remarks: '', attachment: ''
  },
  {
    id: 'SCDORD003', date: '19 May 2025', time: '11:05 AM', partyName: 'NEW LIFE MEDICALS', city: 'Muzaffarpur, Bihar',
    status: 'Dispatched from Lab', lastUpdated: '20 May 2025, 09:00 AM',
    items: [
      { name: 'Pulsatilla', category: 'MT', mt: 'Q', packing: '450ml', qty: 15 },
      { name: 'Aconitum Napellus', category: 'Dilution', dilution: '6X', packing: '10ml', qty: 8 },
    ],
    remarks: 'Deliver before weekend', attachment: 'order_photo_19052025.jpg'
  },
  {
    id: 'SCDORD004', date: '18 May 2025', time: '03:40 PM', partyName: 'MAA DURGA MEDICAL', city: 'Purnia, Bihar',
    status: 'Dispatched from Company', lastUpdated: '21 May 2025, 02:00 PM',
    items: [
      { name: 'Bryonia Alba', category: 'Dilution', dilution: '1M', packing: '450ml', qty: 25 },
    ],
    remarks: '', attachment: ''
  },
  {
    id: 'SCDORD005', date: '18 May 2025', time: '10:20 AM', partyName: 'SAI MEDICAL HALL', city: 'Arrah, Bihar',
    status: 'Cancelled', lastUpdated: '18 May 2025, 05:00 PM',
    items: [
      { name: 'Arnica Montana', category: 'Bio', bio: 'Bio 2', packing: '100gm', qty: 3 },
    ],
    remarks: 'Out of stock', attachment: ''
  },
];

const getStatusStyles = (status) => {
  switch (status) {
    case 'Pending': return { bgcolor: '#fff7ed', color: '#ea580c', border: '1px solid #ffedd5' };
    case 'Approved': return { bgcolor: '#f0fdf4', color: '#16a34a', border: '1px solid #dcfce7' };
    case 'Dispatched from Lab': return { bgcolor: '#eff6ff', color: '#2563eb', border: '1px solid #dbeafe' };
    case 'Dispatched from Company': return { bgcolor: '#f0fdf4', color: '#15803d', border: '1px solid #dcfce7' };
    case 'Cancelled': return { bgcolor: '#f1f5f9', color: '#64748b', border: '1px solid #e2e8f0' };
    default: return { bgcolor: '#f8fafc', color: '#475569', border: '1px solid #e2e8f0' };
  }
};

const MyOrders = ({ mrCode }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalOrders, setTotalOrders] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [showGroupsPopup, setShowGroupsPopup] = useState(false);


  const getItemsList = (items) => {
    let arr = [];
    if (!items) {
      arr = [];
    } else if (typeof items === 'string') {
      try {
        arr = JSON.parse(items);
      } catch (e) {
        arr = [];
      }
    } else {
      arr = items;
    }
    if (!Array.isArray(arr)) arr = [];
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

  const getCleanOrderNo = (orderNo) => {
    if (!orderNo) return '';
    return orderNo.includes('/') ? orderNo.split('/')[0] : orderNo;
  };

  const getGroupsList = (order) => {
    let groups = order?.groups;
    if (groups && typeof groups === 'string') {
      try { groups = JSON.parse(groups); } catch (e) { groups = null; }
    }
    if (!Array.isArray(groups)) groups = [];
    return groups;
  };

  const getOrderPhotos = (order) => {
    const arr = [];
    if (!order) return arr;
    let photos = order.photos;
    if (photos && typeof photos === 'string') {
      try { photos = JSON.parse(photos); } catch (e) { photos = null; }
    }
    if (Array.isArray(photos)) {
      photos.forEach(p => { if (p) arr.push(p); });
    }
    if (order.photoUrl && !arr.includes(order.photoUrl)) {
      arr.push(order.photoUrl);
    }
    return arr;
  };

  const isPdfFile = (url) => {
    if (!url) return false;
    return url.startsWith('data:application/pdf') || url.toLowerCase().includes('.pdf') || url.toLowerCase().includes('application/pdf') || url.startsWith('data:octet-stream');
  };

  // Convert base64 PDF to Blob URL so Chrome can render large PDFs in iframes
  const currentPdfBlobUrl = useMemo(() => {
    if (!selectedOrder) return null;
    const photos = getOrderPhotos(selectedOrder);
    const current = photos[photoIndex] || photos[0];
    if (!current) return null;
    const isPdf = current.startsWith('data:application/pdf') || current.startsWith('data:octet-stream');
    if (!isPdf) return null;
    try {
      const [header, base64Data] = current.split(',');
      const mimeMatch = header.match(/:(.*?);/);
      const mime = mimeMatch ? mimeMatch[1] : 'application/pdf';
      const byteChars = atob(base64Data);
      const byteNumbers = new Uint8Array(byteChars.length);
      for (let i = 0; i < byteChars.length; i++) byteNumbers[i] = byteChars.charCodeAt(i);
      const blob = new Blob([byteNumbers], { type: mime });
      return URL.createObjectURL(blob);
    } catch (e) {
      return null;
    }
  }, [selectedOrder, photoIndex]);

  const [statusCounts, setStatusCounts] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    dispatchedLab: 0,
    dispatchedCompany: 0,
    cancelled: 0
  });

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.append('page', page);
      params.append('limit', rowsPerPage);
      if (mrCode) params.append('mrCode', mrCode);
      if (search) params.append('search', search);
      if (statusFilter) params.append('status', statusFilter);

      const url = `${API_BASE_URL}/api/orders?${params.toString()}`;
      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        if (data && Array.isArray(data.orders)) {
          setOrders(data.orders);
          setTotalOrders(data.totalOrders ?? data.orders.length);
          if (data.statusCounts) {
            setStatusCounts(data.statusCounts);
          }
        } else if (Array.isArray(data)) {
          setOrders(data);
          setTotalOrders(data.length);
        }
      }
    } catch (err) {
      console.error('Error fetching orders in MyOrders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [mrCode, page, rowsPerPage, search, statusFilter]);

  useEffect(() => {
    setPage(1);
  }, [search, statusFilter]);

  const handleViewOrder = async (order) => {
    setSelectedOrder(order);
    setPhotoIndex(0);
    try {
      const res = await fetch(`${API_BASE_URL}/api/orders/${order.dbId || order.id}`);
      if (res.ok) {
        const fullOrder = await res.json();
        setSelectedOrder(fullOrder);
      }
    } catch (err) {
      console.error("Failed to fetch full order details:", err);
    }
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 900, color: '#1e293b', mb: 0.5, fontSize: '1.3rem' }}>
        My Orders
      </Typography>
      <Typography variant="body2" sx={{ color: '#64748b', mb: 3, fontWeight: 500 }}>
        View and track all your submitted orders
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 2, mb: 3 }}>
        {[
          { label: 'TOTAL ORDERS', value: statusCounts.total || totalOrders, color: '#0d47a1', bg: '#e3f2fd', icon: <ReceiptLongIcon sx={{ fontSize: 22, color: '#0d47a1' }} /> },
          { label: 'PENDING', value: statusCounts.pending, color: '#ea580c', bg: '#fff7ed', icon: <CalendarTodayIcon sx={{ fontSize: 22, color: '#ea580c' }} /> },
          { label: 'APPROVED', value: statusCounts.approved, color: '#16a34a', bg: '#f0fdf4', icon: <ReceiptLongIcon sx={{ fontSize: 22, color: '#16a34a' }} /> },
          { label: 'DISPATCHED FROM LAB', value: statusCounts.dispatchedLab, color: '#2563eb', bg: '#eff6ff', icon: <LocalShippingIcon sx={{ fontSize: 22, color: '#2563eb' }} /> },
        ].map((s, i) => (
          <Card key={i} sx={{ border: '1px solid #e2e8f0', borderRadius: 2 }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: '16px !important', px: 2 }}>
              <Box sx={{ width: 40, height: 40, borderRadius: 1.5, bgcolor: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {s.icon}
              </Box>
              <Box>
                <Typography sx={{ fontSize: '0.65rem', fontWeight: 800, color: '#94a3b8', letterSpacing: 0.5 }}>{s.label}</Typography>
                <Typography sx={{ fontSize: '1.3rem', fontWeight: 900, color: s.color }}>{s.value}</Typography>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Box sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'center', flexWrap: 'wrap' }}>
        <TextField
          placeholder="Search by Order No., Party Name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
          sx={{ flex: 1, minWidth: 200, '& .MuiOutlinedInput-root': { borderRadius: 2, fontSize: '0.85rem' } }}
          InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon sx={{ fontSize: 18, color: '#94a3b8' }} /></InputAdornment> }}
        />
        <Select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          displayEmpty
          size="small"
          sx={{ minWidth: 160, borderRadius: 2, fontSize: '0.85rem' }}
        >
          <MenuItem value="">All Status</MenuItem>
          <MenuItem value="Pending">Pending</MenuItem>
          <MenuItem value="Approved">Approved</MenuItem>
          <MenuItem value="Dispatched from Lab">Dispatched from Lab</MenuItem>
          <MenuItem value="Dispatched from Company">Dispatched from Company</MenuItem>
          <MenuItem value="Cancelled">Cancelled</MenuItem>
        </Select>
        <Button
          variant="outlined"
          size="small"
          onClick={() => { setSearch(''); setStatusFilter(''); }}
          sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700, fontSize: '0.8rem', color: '#64748b', borderColor: '#e2e8f0' }}
        >
          Clear
        </Button>
      </Box>

      <TableContainer sx={{ border: '1px solid #e2e8f0', borderRadius: 2, bgcolor: '#fff' }}>
        <Table>
          <TableHead sx={{ bgcolor: '#f8fafc' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.8rem' }}>Order No.</TableCell>
              <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.8rem' }}>Order Date</TableCell>
              <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.8rem' }}>Party Name</TableCell>
              <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.8rem' }}>Items</TableCell>
              <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.8rem' }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.8rem' }} align="center">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 8 }}>
                  <CircularProgress size={36} sx={{ color: '#d32f2f' }} />
                  <Typography sx={{ mt: 1.5, color: '#64748b', fontSize: '0.85rem', fontWeight: 600 }}>
                    Loading your orders...
                  </Typography>
                </TableCell>
              </TableRow>
            ) : orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 8 }}>
                  <ReceiptLongIcon sx={{ fontSize: 40, color: '#cbd5e1', mb: 1 }} />
                  <Typography sx={{ color: '#64748b', fontSize: '0.85rem', fontWeight: 600 }}>
                    No orders found
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order) => (
              <TableRow key={order.id} sx={{ '&:last-child td': { border: 0 }, '&:hover': { bgcolor: '#f8fafc' } }}>
                <TableCell sx={{ fontWeight: 800, color: order.orderNo === 'Pending' ? '#ea580c' : '#d32f2f', fontSize: '0.85rem' }}>{getCleanOrderNo(order.orderNo)}</TableCell>
                <TableCell>
                  <Typography sx={{ fontSize: '0.82rem', fontWeight: 600, color: '#1e293b' }}>{order.date}</Typography>
                  <Typography sx={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 500 }}>{order.time}</Typography>
                </TableCell>
                <TableCell>
                  <Typography sx={{ fontSize: '0.82rem', fontWeight: 700, color: '#1e293b' }}>{order.partyName}</Typography>
                  <Typography sx={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 500 }}>{order.city}</Typography>
                </TableCell>
                <TableCell>
                  <Typography sx={{ fontSize: '0.82rem', fontWeight: 600, color: '#475569' }}>
                    {getItemsList(order.items).length > 0 ? `${getItemsList(order.items).length} item(s)` : 'Photo Only'}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip label={order.status} size="small" sx={{ fontWeight: 700, fontSize: '0.72rem', ...getStatusStyles(order.status) }} />
                </TableCell>
                <TableCell align="center">
                  <IconButton onClick={() => handleViewOrder(order)} sx={{ color: '#0d47a1', '&:hover': { bgcolor: '#e3f2fd' } }}>
                    <VisibilityIcon sx={{ fontSize: 18 }} />
                  </IconButton>
                </TableCell>
              </TableRow>
            )))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination Footer */}
      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Typography sx={{ color: '#64748b', fontSize: '0.78rem', fontWeight: 600 }}>
          Showing {totalOrders > 0 ? (page - 1) * rowsPerPage + 1 : 0} to {Math.min(page * rowsPerPage, totalOrders)} of {totalOrders} entries
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Pagination
            count={Math.max(1, Math.ceil(totalOrders / rowsPerPage))}
            page={page}
            onChange={(e, val) => setPage(val)}
            size="small"
            sx={{
              '& .MuiPaginationItem-root': { borderRadius: 1.5, fontSize: '0.75rem', fontWeight: 700 },
              '& .Mui-selected': { bgcolor: '#d32f2f !important', color: 'white !important' }
            }}
          />
          <Select
            value={rowsPerPage}
            size="small"
            onChange={(e) => {
              setRowsPerPage(parseInt(e.target.value));
              setPage(1);
            }}
            sx={{ borderRadius: 1.5, fontSize: '0.75rem', fontWeight: 700, height: 32, minWidth: '90px' }}
          >
            <MenuItem value={10}>10 / page</MenuItem>
            <MenuItem value={25}>25 / page</MenuItem>
            <MenuItem value={50}>50 / page</MenuItem>
          </Select>
        </Box>
      </Box>

      <Drawer anchor="right" open={!!selectedOrder} onClose={() => setSelectedOrder(null)} PaperProps={{ sx: { width: { xs: '100%', sm: 480 }, bgcolor: '#ffffff' } }}>
        {selectedOrder && (
          <Box sx={{ p: 3, overflowY: 'auto', height: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography sx={{ fontWeight: 900, color: '#1e293b', fontSize: '1rem' }}>Order Details</Typography>
              <IconButton onClick={() => setSelectedOrder(null)} sx={{ color: '#94a3b8' }}>
                <CloseIcon sx={{ fontSize: 20 }} />
              </IconButton>
            </Box>

            <Card sx={{ bgcolor: '#d32f2f', color: '#fff', mb: 2, borderRadius: 2 }}>
              <CardContent sx={{ py: '16px !important' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography sx={{ fontSize: '0.7rem', opacity: 0.8, fontWeight: 600 }}>ORDER ID</Typography>
                    <Typography sx={{ fontWeight: 900, fontSize: '1.1rem' }}>{getCleanOrderNo(selectedOrder.orderNo)}</Typography>
                  </Box>
                  <Chip
                    label={selectedOrder.status}
                    size="small"
                    onClick={['Dispatched from Lab', 'Dispatched from Company'].includes(selectedOrder.status) ? () => setShowGroupsPopup(true) : undefined}
                    sx={{ fontWeight: 700, bgcolor: 'rgba(255,255,255,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)', ...((['Dispatched from Lab', 'Dispatched from Company'].includes(selectedOrder.status)) ? { cursor: 'pointer' } : {}) }}
                  />
                  {['Dispatched from Lab', 'Dispatched from Company'].includes(selectedOrder.status) && (
                    <IconButton onClick={() => setShowGroupsPopup(true)} sx={{ color: '#fff', p: 0.5, '&:hover': { bgcolor: 'rgba(255,255,255,0.15)' } }} title="View Group Items">
                      <ReceiptLongIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                  )}
                </Box>
              </CardContent>
            </Card>

            <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 2, mb: 2 }}>
              <CardContent>
                <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', mb: 1.5, textTransform: 'uppercase' }}>Order Information</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>Party Name</Typography>
                    <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: '#1e293b' }}>{selectedOrder.partyName}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>Location</Typography>
                    <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: '#1e293b' }}>{selectedOrder.city}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>Order Date</Typography>
                    <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: '#1e293b' }}>{selectedOrder.date} {selectedOrder.time}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>Last Updated</Typography>
                    <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: '#1e293b' }}>{selectedOrder.lastUpdated}</Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 2, mb: 2 }}>
              <CardContent>
                <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', mb: 1.5, textTransform: 'uppercase' }}>Order Items ({getItemsList(selectedOrder.items).length})</Typography>
                {getItemsList(selectedOrder.items).length > 0 ? (
                  getItemsList(selectedOrder.items).map((item, idx) => (
                    <Box key={idx} sx={{ p: 1.5, bgcolor: '#f8fafc', borderRadius: 1.5, mb: idx < getItemsList(selectedOrder.items).length - 1 ? 1 : 0 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: '#1e293b' }}>{item.name}</Typography>
                        <Chip label={item.category} size="small" sx={{ fontSize: '0.68rem', fontWeight: 700, bgcolor: '#e3f2fd', color: '#0d47a1' }} />
                      </Box>
                      <Box sx={{ display: 'flex', gap: 2, mt: 0.5, flexWrap: 'wrap' }}>
                        {item.category === 'Dilution' && <Typography sx={{ fontSize: '0.72rem', color: '#64748b' }}>Dilution: {item.dilution}</Typography>}
                        {item.category === 'Bio' && <Typography sx={{ fontSize: '0.72rem', color: '#64748b' }}>Bio: {item.bio}</Typography>}
                        {item.category === 'MT' && <Typography sx={{ fontSize: '0.72rem', color: '#64748b' }}>MT: {item.mt}</Typography>}
                        <Typography sx={{ fontSize: '0.72rem', color: '#64748b' }}>Packing: {item.packing}</Typography>
                        <Typography sx={{ fontSize: '0.72rem', color: '#64748b' }}>Qty: {item.qty}</Typography>
                      </Box>
                    </Box>
                  ))
                ) : (
                  <Typography sx={{ fontSize: '0.82rem', color: '#64748b', fontStyle: 'italic' }}>
                    No items in this order (Photo Upload only).
                  </Typography>
                )}
              </CardContent>
            </Card>

            {selectedOrder.remarks && (
              <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 2, mb: 2 }}>
                <CardContent>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', mb: 1, textTransform: 'uppercase' }}>Remarks</Typography>
                  <Typography sx={{ fontSize: '0.85rem', color: '#1e293b', fontWeight: 500 }}>{selectedOrder.remarks}</Typography>
                </CardContent>
              </Card>
            )}

            {(selectedOrder.attachment || getOrderPhotos(selectedOrder).length > 0) && (
              <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 2, mb: 2 }}>
                <CardContent>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', mb: 1, textTransform: 'uppercase' }}>Attachment</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 1.5, bgcolor: '#f8fafc', borderRadius: 1.5, mb: getOrderPhotos(selectedOrder).length > 0 ? 1.5 : 0 }}>
                    <Box sx={{ width: 36, height: 36, borderRadius: 1, bgcolor: '#e3f2fd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <ReceiptLongIcon sx={{ fontSize: 18, color: '#0d47a1' }} />
                    </Box>
                    <Box>
                      <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: '#1e293b' }}>{selectedOrder.attachment}</Typography>
                      <Typography sx={{ fontSize: '0.68rem', color: '#94a3b8' }}>Order Photo</Typography>
                    </Box>
                  </Box>
                  {getOrderPhotos(selectedOrder).length > 0 && (
                    <>
                      {(() => {
                        const photos = getOrderPhotos(selectedOrder);
                        const current = photos[photoIndex] || photos[0];
                        const safeIndex = photoIndex < photos.length ? photoIndex : 0;
                        const isPdf = isPdfFile(current);
                        return (
                          <Box sx={{ position: 'relative', border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden', bgcolor: '#f8fafc', p: 0.5 }}>
                            {isPdf ? (
                              <iframe
                                src={currentPdfBlobUrl || current}
                                title="Order Sheet Attachment PDF"
                                style={{ width: '100%', height: '240px', border: 'none', borderRadius: 6, display: 'block' }}
                              />
                            ) : (
                              <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <img
                                  src={current}
                                  alt="Order Sheet Attachment"
                                  style={{ maxWidth: '100%', maxHeight: '240px', objectFit: 'contain', borderRadius: 6, display: 'block', margin: '0 auto' }}
                                />
                              </Box>
                            )}
                            {photos.length > 1 && <>
                              <IconButton onClick={() => setPhotoIndex((safeIndex - 1 + photos.length) % photos.length)} sx={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', zIndex: 2, bgcolor: 'rgba(255,255,255,0.92)', color: '#0d47a1', boxShadow: 1, '&:hover': { bgcolor: '#fff' } }}><ChevronLeftIcon /></IconButton>
                              <IconButton onClick={() => setPhotoIndex((safeIndex + 1) % photos.length)} sx={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', zIndex: 2, bgcolor: 'rgba(255,255,255,0.92)', color: '#0d47a1', boxShadow: 1, '&:hover': { bgcolor: '#fff' } }}><ChevronRightIcon /></IconButton>
                            </>}
                            {photos.length > 1 && (
                              <Box sx={{ textAlign: 'center', py: 0.5 }}>
                                <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, color: '#475569' }}>
                                  {safeIndex + 1} / {photos.length}
                                </Typography>
                              </Box>
                            )}
                          </Box>
                        );
                      })()}
                      {(() => {
                        const photos = getOrderPhotos(selectedOrder);
                        return photos.length > 1 && <Box sx={{ display: 'flex', gap: 1, mt: 1.25, overflowX: 'auto', pb: 0.5 }}>
                          {photos.map((photo, index) => {
                            const pdf = isPdfFile(photo);
                            return <Box key={`${index}-${photo.slice(0, 24)}`} onClick={() => setPhotoIndex(index)} sx={{ width: 76, height: 58, flexShrink: 0, border: photoIndex === index ? '2px solid #0d47a1' : '1px solid #cbd5e1', borderRadius: 1.5, cursor: 'pointer', overflow: 'hidden', bgcolor: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              {pdf ? <Box sx={{ textAlign: 'center' }}><ReceiptLongIcon sx={{ color: '#d32f2f', fontSize: 24 }} /><Typography sx={{ fontSize: '0.55rem', fontWeight: 800, display: 'block' }}>PDF {index + 1}</Typography></Box> : <img src={photo} alt={`Attachment ${index + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                            </Box>;
                          })}
                        </Box>;
                      })()}
                      <Box sx={{ mt: 1, textAlign: 'right' }}>
                        <a
                          href={getOrderPhotos(selectedOrder)[photoIndex] || getOrderPhotos(selectedOrder)[0]}
                          download={`order_photo_${selectedOrder.dbId || selectedOrder.id}.${isPdfFile(getOrderPhotos(selectedOrder)[photoIndex] || getOrderPhotos(selectedOrder)[0]) ? 'pdf' : 'jpg'}`}
                          style={{ fontSize: '0.72rem', color: '#0d47a1', textDecoration: 'none', fontWeight: 800 }}
                        >
                          Download Full {isPdfFile(getOrderPhotos(selectedOrder)[photoIndex] || getOrderPhotos(selectedOrder)[0]) ? 'PDF' : 'Photo'}
                        </a>
                      </Box>
                    </>
                  )}
                </CardContent>
              </Card>
            )}

            <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 2 }}>
              <CardContent>
                <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', mb: 1.5, textTransform: 'uppercase' }}>Status Timeline</Typography>
                {['Submitted', 'Pending', 'Approved', 'Dispatched from Lab', 'Dispatched from Company'].map((step, idx) => {
                  const stepIdx = ['Submitted', 'Pending', 'Approved', 'Dispatched from Lab', 'Dispatched from Company'].indexOf(selectedOrder.status);
                  const isActive = idx <= stepIdx;
                  const isCurrent = idx === stepIdx;
                  const isClickable = 
                    (step === 'Dispatched from Lab' && (selectedOrder.status === 'Dispatched from Lab' || selectedOrder.status === 'Dispatched from Company')) ||
                    (step === 'Dispatched from Company' && selectedOrder.status === 'Dispatched from Company');
                  return (
                    <Box
                      key={step}
                      onClick={isClickable ? () => setShowGroupsPopup(true) : undefined}
                      sx={{
                        display: 'flex', alignItems: 'center', gap: 1.5, mb: idx < 4 ? 1.5 : 0,
                        ...(isClickable ? { cursor: 'pointer', borderRadius: 1.5, p: 0.5, '&:hover': { bgcolor: '#f0f6ff' } } : {})
                      }}
                    >
                      <Box sx={{
                        width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        bgcolor: isActive ? '#16a34a' : '#e2e8f0', color: '#fff', fontSize: '0.65rem', fontWeight: 900,
                        border: isCurrent ? '3px solid #bbf7d0' : 'none', flexShrink: 0
                      }}>
                        {isActive ? '\u2713' : idx + 1}
                      </Box>
                      <Box sx={{ flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography sx={{ fontSize: '0.8rem', fontWeight: isCurrent ? 800 : 500, color: isActive ? '#1e293b' : '#94a3b8' }}>{step}</Typography>
                        {isClickable && (
                          <Typography sx={{ fontSize: '0.68rem', fontWeight: 800, color: '#0d47a1' }}>
                            View Group Items ▸
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  );
                })}
              </CardContent>
            </Card>
          </Box>
        )}
      </Drawer>

      <Dialog open={showGroupsPopup} onClose={() => setShowGroupsPopup(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle sx={{ fontWeight: 900, fontSize: '1rem', color: '#1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
          <span>Group Items — {selectedOrder ? getCleanOrderNo(selectedOrder.orderNo) : ''}</span>
          <IconButton onClick={() => setShowGroupsPopup(false)} sx={{ color: '#94a3b8' }}>
            <CloseIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </DialogTitle>
        <Divider />
        <DialogContent sx={{ pt: 2 }}>
          {selectedOrder && getGroupsList(selectedOrder).filter(g => g.dispatched === true || (g.challanNo && String(g.challanNo).trim() !== '')).length > 0 ? (
            <Box>
              {getGroupsList(selectedOrder).filter(g => g.dispatched === true || (g.challanNo && String(g.challanNo).trim() !== '')).map((group, idx) => (
                <Box key={group.id || idx} sx={{ p: 1.5, bgcolor: idx % 2 === 0 ? '#f8fafc' : '#ffffff', borderRadius: 1.5, mb: 1, border: '1px solid #e2e8f0' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography sx={{ fontSize: '0.9rem', fontWeight: 800, color: '#0d47a1' }}>{group.name || '--'}</Typography>
                      <Chip
                        label={group.dispatched ? "Dispatched from Company" : "Dispatched from Lab"}
                        size="small"
                        sx={{
                          fontSize: '0.62rem',
                          fontWeight: 700,
                          height: 18,
                          borderRadius: '4px',
                          bgcolor: group.dispatched ? '#f0fdf4' : '#eff6ff',
                          color: group.dispatched ? '#15803d' : '#2563eb',
                          border: group.dispatched ? '1px solid #dcfce7' : '1px solid #dbeafe'
                        }}
                      />
                    </Box>
                    <Typography sx={{ fontSize: '0.72rem', fontWeight: 600, color: '#64748b' }}>{group.size || '--'}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <Typography sx={{ fontSize: '0.75rem', color: '#475569' }}>Qty: <b>{group.count ?? 0}</b></Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: '#475569' }}>Remarks: <b>{group.remarks || '--'}</b></Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          ) : (
            <Typography sx={{ fontSize: '0.85rem', color: '#64748b', fontStyle: 'italic' }}>
              No group items found for this order.
            </Typography>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setShowGroupsPopup(false)} variant="contained" sx={{ bgcolor: '#0d47a1', '&:hover': { bgcolor: '#0a3577' }, fontWeight: 700, textTransform: 'none' }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MyOrders;

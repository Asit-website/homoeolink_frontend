import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config';
import {
  Box, Typography, Card, CardContent, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Chip, IconButton, TextField,
  Select, MenuItem, InputAdornment, Drawer, Grid, Button
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CloseIcon from '@mui/icons-material/Close';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';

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
    status: 'Dispatched', lastUpdated: '20 May 2025, 09:00 AM',
    items: [
      { name: 'Pulsatilla', category: 'MT', mt: 'Q', packing: '450ml', qty: 15 },
      { name: 'Aconitum Napellus', category: 'Dilution', dilution: '6X', packing: '10ml', qty: 8 },
    ],
    remarks: 'Deliver before weekend', attachment: 'order_photo_19052025.jpg'
  },
  {
    id: 'SCDORD004', date: '18 May 2025', time: '03:40 PM', partyName: 'MAA DURGA MEDICAL', city: 'Purnia, Bihar',
    status: 'Delivered', lastUpdated: '21 May 2025, 02:00 PM',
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
    case 'Dispatched': return { bgcolor: '#eff6ff', color: '#2563eb', border: '1px solid #dbeafe' };
    case 'Delivered': return { bgcolor: '#f0fdf4', color: '#15803d', border: '1px solid #dcfce7' };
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

  const getItemsList = (items) => {
    if (!items) return [];
    if (typeof items === 'string') {
      try {
        return JSON.parse(items);
      } catch (e) {
        return [];
      }
    }
    return items;
  };

  const getCleanOrderNo = (orderNo) => {
    if (!orderNo) return '';
    return orderNo.includes('/') ? orderNo.split('/')[0] : orderNo;
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const url = mrCode 
          ? `${API_BASE_URL}/api/orders?mrCode=${mrCode}`
          : `${API_BASE_URL}/api/orders`;
        const response = await fetch(url);
        if (response.ok) {
          const data = await response.json();
          setOrders(data);
        }
      } catch (err) {
        console.error('Error fetching orders in MyOrders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [mrCode]);

  const filtered = orders.filter(o => {
    const matchSearch = !search || 
      o.id.toLowerCase().includes(search.toLowerCase()) || 
      (o.orderNo && o.orderNo.toLowerCase().includes(search.toLowerCase())) || 
      o.partyName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'Pending').length,
    approved: orders.filter(o => o.status === 'Approved').length,
    dispatched: orders.filter(o => o.status === 'Dispatched').length,
    delivered: orders.filter(o => o.status === 'Delivered').length,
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
          { label: 'TOTAL ORDERS', value: stats.total, color: '#0d47a1', bg: '#e3f2fd', icon: <ReceiptLongIcon sx={{ fontSize: 22, color: '#0d47a1' }} /> },
          { label: 'PENDING', value: stats.pending, color: '#ea580c', bg: '#fff7ed', icon: <CalendarTodayIcon sx={{ fontSize: 22, color: '#ea580c' }} /> },
          { label: 'APPROVED', value: stats.approved, color: '#16a34a', bg: '#f0fdf4', icon: <ReceiptLongIcon sx={{ fontSize: 22, color: '#16a34a' }} /> },
          { label: 'DISPATCHED', value: stats.dispatched, color: '#2563eb', bg: '#eff6ff', icon: <LocalShippingIcon sx={{ fontSize: 22, color: '#2563eb' }} /> },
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
          <MenuItem value="Dispatched">Dispatched</MenuItem>
          <MenuItem value="Delivered">Delivered</MenuItem>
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
            {filtered.map((order) => (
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
                  <IconButton onClick={() => setSelectedOrder(order)} sx={{ color: '#0d47a1', '&:hover': { bgcolor: '#e3f2fd' } }}>
                    <VisibilityIcon sx={{ fontSize: 18 }} />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                  <Typography sx={{ color: '#94a3b8', fontWeight: 600 }}>No orders found</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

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
                  <Chip label={selectedOrder.status} size="small" sx={{ fontWeight: 700, bgcolor: 'rgba(255,255,255,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }} />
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

            {selectedOrder.attachment && (
              <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 2, mb: 2 }}>
                <CardContent>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', mb: 1, textTransform: 'uppercase' }}>Attachment</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 1.5, bgcolor: '#f8fafc', borderRadius: 1.5, mb: selectedOrder.photoUrl ? 1.5 : 0 }}>
                    <Box sx={{ width: 36, height: 36, borderRadius: 1, bgcolor: '#e3f2fd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <ReceiptLongIcon sx={{ fontSize: 18, color: '#0d47a1' }} />
                    </Box>
                    <Box>
                      <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: '#1e293b' }}>{selectedOrder.attachment}</Typography>
                      <Typography sx={{ fontSize: '0.68rem', color: '#94a3b8' }}>Order Photo</Typography>
                    </Box>
                  </Box>
                  {selectedOrder.photoUrl && (
                    <>
                      <Box sx={{ border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden', bgcolor: '#f8fafc', p: 0.5, textAlign: 'center' }}>
                        {(() => {
                          const isPdf = selectedOrder.photoUrl.startsWith('data:application/pdf') || selectedOrder.photoUrl.toLowerCase().includes('.pdf') || selectedOrder.photoUrl.startsWith('data:octet-stream');
                          return isPdf ? (
                            <iframe 
                              src={selectedOrder.photoUrl} 
                              title="Order Sheet Attachment PDF" 
                              style={{ width: '100%', height: '240px', border: 'none', borderRadius: 6, display: 'block' }} 
                            />
                          ) : (
                            <img 
                              src={selectedOrder.photoUrl} 
                              alt="Order Sheet Attachment" 
                              style={{ maxWidth: '100%', maxHeight: '240px', objectFit: 'contain', borderRadius: 6, display: 'block', margin: '0 auto' }} 
                            />
                          );
                        })()}
                      </Box>
                      <Box sx={{ mt: 1, textAlign: 'right' }}>
                        <a 
                          href={selectedOrder.photoUrl} 
                          download={`order_photo_${selectedOrder.dbId || selectedOrder.id}.${(selectedOrder.photoUrl.startsWith('data:application/pdf') || selectedOrder.photoUrl.toLowerCase().includes('.pdf') || selectedOrder.photoUrl.startsWith('data:octet-stream')) ? 'pdf' : 'jpg'}`} 
                          style={{ fontSize: '0.72rem', color: '#0d47a1', textDecoration: 'none', fontWeight: 800 }}
                        >
                          Download Full {(selectedOrder.photoUrl.startsWith('data:application/pdf') || selectedOrder.photoUrl.toLowerCase().includes('.pdf') || selectedOrder.photoUrl.startsWith('data:octet-stream')) ? 'PDF' : 'Photo'}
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
                {['Submitted', 'Pending', 'Approved', 'Dispatched', 'Delivered'].map((step, idx) => {
                  const stepIdx = ['Submitted', 'Pending', 'Approved', 'Dispatched', 'Delivered'].indexOf(selectedOrder.status);
                  const isActive = idx <= stepIdx;
                  const isCurrent = idx === stepIdx;
                  return (
                    <Box key={step} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: idx < 4 ? 1.5 : 0 }}>
                      <Box sx={{
                        width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        bgcolor: isActive ? '#16a34a' : '#e2e8f0', color: '#fff', fontSize: '0.65rem', fontWeight: 900,
                        border: isCurrent ? '3px solid #bbf7d0' : 'none', flexShrink: 0
                      }}>
                        {isActive ? '\u2713' : idx + 1}
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography sx={{ fontSize: '0.8rem', fontWeight: isCurrent ? 800 : 500, color: isActive ? '#1e293b' : '#94a3b8' }}>{step}</Typography>
                      </Box>
                    </Box>
                  );
                })}
              </CardContent>
            </Card>
          </Box>
        )}
      </Drawer>
    </Box>
  );
};

export default MyOrders;
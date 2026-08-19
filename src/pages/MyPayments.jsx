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
import PaymentIcon from '@mui/icons-material/Payment';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import PauseCircleIcon from '@mui/icons-material/PauseCircle';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';

const initialPayments = [
  {
    id: 'PAY001', date: '20 May 2025', time: '11:30 AM', partyName: 'SHREE MEDICAL STORE', city: 'Patna, Bihar',
    amount: '12450', refNo: 'CHQ001234', docType: 'Payment Receipt', status: 'Verified',
    notes: 'Payment for order SCDORD001', lastUpdated: '21 May 2025, 02:00 PM',
    attachment: { name: 'payment_receipt_20052025.jpg', size: '245 KB' }
  },
  {
    id: 'PAY002', date: '18 May 2025', time: '03:45 PM', partyName: 'JANATA MEDICAL HALL', city: 'Gaya, Bihar',
    amount: '8900', refNo: 'UPI567890', docType: 'UPI Screenshot', status: 'Pending',
    notes: '', lastUpdated: '18 May 2025, 03:45 PM',
    attachment: { name: 'upi_screenshot_18052025.jpg', size: '180 KB' }
  },
  {
    id: 'PAY003', date: '15 May 2025', time: '10:00 AM', partyName: 'NEW LIFE MEDICALS', city: 'Muzaffarpur, Bihar',
    amount: '15200', refNo: 'NEFT987654', docType: 'Bank Deposit Slip', status: 'Verified',
    notes: 'NEFT transfer for bulk order', lastUpdated: '16 May 2025, 11:00 AM',
    attachment: { name: 'bank_deposit_slip_15052025.jpg', size: '320 KB' }
  },
  {
    id: 'PAY004', date: '12 May 2025', time: '02:20 PM', partyName: 'MAA DURGA MEDICAL', city: 'Purnia, Bihar',
    amount: '22100', refNo: '', docType: 'Cheque Photo', status: 'Verified',
    notes: 'Cheque deposited at SBI Branch', lastUpdated: '12 May 2025, 02:20 PM',
    attachment: { name: 'cheque_photo_12052025.jpg', size: '195 KB' }
  },
  {
    id: 'PAY005', date: '10 May 2025', time: '09:15 AM', partyName: 'SAI MEDICAL HALL', city: 'Arrah, Bihar',
    amount: '4350', refNo: 'UPI112233', docType: 'UPI Screenshot', status: 'Rejected',
    notes: 'Wrong amount sent', lastUpdated: '11 May 2025, 05:00 PM',
    attachment: { name: 'upi_screenshot_10052025.jpg', size: '160 KB' }
  },
];

const getStatusStyles = (status) => {
  switch (status) {
    case 'Verified': return { bgcolor: '#f0fdf4', color: '#16a34a', border: '1px solid #dcfce7' };
    case 'Pending': return { bgcolor: '#fff7ed', color: '#ea580c', border: '1px solid #ffedd5' };
    case 'On Hold': return { bgcolor: '#eff6ff', color: '#0369a1', border: '1px solid #bfdbfe' };
    case 'Rejected': return { bgcolor: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca' };
    default: return { bgcolor: '#f8fafc', color: '#475569', border: '1px solid #e2e8f0' };
  }
};

const MyPayments = ({ mrCode }) => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedPayment, setSelectedPayment] = useState(null);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const url = mrCode 
          ? `${API_BASE_URL}/api/payments?mrCode=${mrCode}`
          : `${API_BASE_URL}/api/payments`;
        const response = await fetch(url);
        if (response.ok) {
          const data = await response.json();
          setPayments(data);
        }
      } catch (err) {
        console.error('Error fetching payments:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, [mrCode]);

  const filtered = payments.filter(p => {
    const matchSearch = !search || 
      p.id.toLowerCase().includes(search.toLowerCase()) || 
      p.partyName.toLowerCase().includes(search.toLowerCase()) || 
      (p.refNo && p.refNo.toLowerCase().includes(search.toLowerCase()));
    const matchStatus = !statusFilter || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const stats = {
    total: payments.length,
    verified: payments.filter(p => p.status === 'Verified').length,
    pending: payments.filter(p => p.status === 'Pending').length,
    onHold: payments.filter(p => p.status === 'On Hold').length,
    totalAmount: payments.reduce((sum, p) => sum + (parseFloat(p.amount) || 0), 0),
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 900, color: '#1e293b', mb: 0.5, fontSize: '1.3rem' }}>
        My Payments
      </Typography>
      <Typography variant="body2" sx={{ color: '#64748b', mb: 3, fontWeight: 500 }}>
        View and track all your submitted payment receipts
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 2, mb: 3 }}>
        {[
          { label: 'TOTAL PAYMENTS', value: stats.total, color: '#7c3aed', bg: '#f5f3ff', icon: <PaymentIcon sx={{ fontSize: 22, color: '#7c3aed' }} /> },
          { label: 'TOTAL AMOUNT', value: `\u20B9${stats.totalAmount.toLocaleString()}`, color: '#0d47a1', bg: '#e3f2fd', icon: <AccountBalanceIcon sx={{ fontSize: 22, color: '#0d47a1' }} /> },
          { label: 'VERIFIED', value: stats.verified, color: '#16a34a', bg: '#f0fdf4', icon: <CheckCircleIcon sx={{ fontSize: 22, color: '#16a34a' }} /> },
          { label: 'PENDING', value: stats.pending, color: '#ea580c', bg: '#fff7ed', icon: <PendingIcon sx={{ fontSize: 22, color: '#ea580c' }} /> },
          { label: 'ON HOLD', value: stats.onHold, color: '#0369a1', bg: '#eff6ff', icon: <PauseCircleIcon sx={{ fontSize: 22, color: '#0369a1' }} /> },
        ].map((s, i) => (
          <Card key={i} sx={{ border: '1px solid #e2e8f0', borderRadius: 2 }}>
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: '16px !important', px: 2 }}>
              <Box sx={{ width: 40, height: 40, borderRadius: 1.5, bgcolor: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {s.icon}
              </Box>
              <Box>
                <Typography sx={{ fontSize: '0.65rem', fontWeight: 800, color: '#94a3b8', letterSpacing: 0.5 }}>{s.label}</Typography>
                <Typography sx={{ fontSize: '1.2rem', fontWeight: 900, color: s.color }}>{s.value}</Typography>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Box sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'center', flexWrap: 'wrap' }}>
        <TextField
          placeholder="Search by Payment ID, Party, Ref No..."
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
          <MenuItem value="Verified">Verified</MenuItem>
          <MenuItem value="Pending">Pending</MenuItem>
          <MenuItem value="On Hold">On Hold</MenuItem>
          <MenuItem value="Rejected">Rejected</MenuItem>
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
              <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.8rem' }}>Payment ID</TableCell>
              <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.8rem' }}>Date</TableCell>
              <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.8rem' }}>Party Name</TableCell>
              <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.8rem' }}>Doc Type</TableCell>
              <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.8rem' }}>Amount</TableCell>
              <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.8rem' }}>Ref #</TableCell>
              <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.8rem' }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 800, color: '#475569', fontSize: '0.8rem' }} align="center">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.map((payment) => (
              <TableRow key={payment.id} sx={{ '&:last-child td': { border: 0 }, '&:hover': { bgcolor: '#f8fafc' } }}>
                <TableCell sx={{ fontWeight: 800, color: '#7c3aed', fontSize: '0.85rem' }}>{payment.id}</TableCell>
                <TableCell>
                  <Typography sx={{ fontSize: '0.82rem', fontWeight: 600, color: '#1e293b' }}>{payment.date}</Typography>
                  <Typography sx={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 500 }}>{payment.time}</Typography>
                </TableCell>
                <TableCell>
                  <Typography sx={{ fontSize: '0.82rem', fontWeight: 700, color: '#1e293b' }}>{payment.partyName}</Typography>
                  <Typography sx={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 500 }}>{payment.city}</Typography>
                </TableCell>
                <TableCell>
                  <Chip label={payment.docType} size="small" sx={{ fontWeight: 700, fontSize: '0.7rem', bgcolor: '#f5f3ff', color: '#7c3aed', border: '1px solid #ede9fe' }} />
                </TableCell>
                <TableCell>
                  <Typography sx={{ fontSize: '0.85rem', fontWeight: 800, color: '#1e293b' }}>{payment.amount ? `\u20B9${Number(payment.amount).toLocaleString()}` : '-'}</Typography>
                </TableCell>
                <TableCell>
                  <Typography sx={{ fontSize: '0.82rem', fontWeight: 600, color: '#475569' }}>{payment.refNo || '-'}</Typography>
                </TableCell>
                <TableCell>
                  <Chip label={payment.status} size="small" sx={{ fontWeight: 700, fontSize: '0.72rem', ...getStatusStyles(payment.status) }} />
                </TableCell>
                <TableCell align="center">
                  <IconButton onClick={() => setSelectedPayment(payment)} sx={{ color: '#7c3aed', '&:hover': { bgcolor: '#f5f3ff' } }}>
                    <VisibilityIcon sx={{ fontSize: 18 }} />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                  <Typography sx={{ color: '#94a3b8', fontWeight: 600 }}>No payments found</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Drawer anchor="right" open={!!selectedPayment} onClose={() => setSelectedPayment(null)} PaperProps={{ sx: { width: { xs: '100%', sm: 440 }, bgcolor: '#ffffff' } }}>
        {selectedPayment && (
          <Box sx={{ p: 3, overflowY: 'auto', height: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography sx={{ fontWeight: 900, color: '#1e293b', fontSize: '1rem' }}>Payment Details</Typography>
              <IconButton onClick={() => setSelectedPayment(null)} sx={{ color: '#94a3b8' }}>
                <CloseIcon sx={{ fontSize: 20 }} />
              </IconButton>
            </Box>

            <Card sx={{ bgcolor: '#7c3aed', color: '#fff', mb: 2, borderRadius: 2 }}>
              <CardContent sx={{ py: '16px !important' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography sx={{ fontSize: '0.7rem', opacity: 0.8, fontWeight: 600 }}>PAYMENT ID</Typography>
                    <Typography sx={{ fontWeight: 900, fontSize: '1.1rem' }}>{selectedPayment.id}</Typography>
                  </Box>
                  <Chip label={selectedPayment.status} size="small" sx={{ fontWeight: 700, bgcolor: 'rgba(255,255,255,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)' }} />
                </Box>
                {selectedPayment.amount && (
                  <Typography sx={{ fontSize: '1.5rem', fontWeight: 900, mt: 1.5 }}>{`\u20B9${Number(selectedPayment.amount).toLocaleString()}`}</Typography>
                )}
              </CardContent>
            </Card>

            <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 2, mb: 2 }}>
              <CardContent>
                <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', mb: 1.5, textTransform: 'uppercase' }}>Payment Information</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>Party Name</Typography>
                    <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: '#1e293b' }}>{selectedPayment.partyName}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>Location</Typography>
                    <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: '#1e293b' }}>{selectedPayment.city}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>Date & Time</Typography>
                    <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: '#1e293b' }}>{selectedPayment.date} {selectedPayment.time}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>Last Updated</Typography>
                    <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: '#1e293b' }}>{selectedPayment.lastUpdated}</Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 2, mb: 2 }}>
              <CardContent>
                <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', mb: 1.5, textTransform: 'uppercase' }}>Document Details</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>Document Type</Typography>
                    <Chip label={selectedPayment.docType} size="small" sx={{ fontWeight: 700, fontSize: '0.72rem', bgcolor: '#f5f3ff', color: '#7c3aed', border: '1px solid #ede9fe', mt: 0.5 }} />
                  </Grid>
                  <Grid item xs={6}>
                    <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>Amount</Typography>
                    <Typography sx={{ fontSize: '0.85rem', fontWeight: 800, color: '#1e293b' }}>{selectedPayment.amount ? `\u20B9${Number(selectedPayment.amount).toLocaleString()}` : 'Not specified'}</Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>Ref #</Typography>
                    <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: '#1e293b' }}>{selectedPayment.refNo || 'Not specified'}</Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            {selectedPayment.notes && (
              <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 2, mb: 2 }}>
                <CardContent>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', mb: 1, textTransform: 'uppercase' }}>Notes</Typography>
                  <Typography sx={{ fontSize: '0.85rem', color: '#1e293b', fontWeight: 500 }}>{selectedPayment.notes}</Typography>
                </CardContent>
              </Card>
            )}

            {selectedPayment.status === 'Rejected' && selectedPayment.rejectionRemarks && (
              <Card sx={{ border: '1.5px solid #fca5a5', borderRadius: 2, mb: 2, bgcolor: '#fef2f2' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#dc2626', flexShrink: 0 }} />
                    <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, color: '#dc2626', textTransform: 'uppercase', letterSpacing: 0.5 }}>Rejection Reason</Typography>
                  </Box>
                  <Typography sx={{ fontSize: '0.88rem', color: '#b91c1c', fontWeight: 700, lineHeight: 1.5 }}>{selectedPayment.rejectionRemarks}</Typography>
                </CardContent>
              </Card>
            )}

            {selectedPayment.photoUrl && (
              <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 2, mb: 2 }}>
                <CardContent>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', mb: 1, textTransform: 'uppercase' }}>Document Photo</Typography>
                  <Box sx={{ border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden', bgcolor: '#f8fafc', p: 0.5, textAlign: 'center', mt: 1 }}>
                    {selectedPayment.photoUrl.startsWith('data:application/pdf') ? (
                      <iframe 
                        src={selectedPayment.photoUrl} 
                        title="Payment Receipt PDF Attachment" 
                        width="100%" 
                        height="240px" 
                        style={{ border: 'none', backgroundColor: '#fff' }}
                      />
                    ) : (
                      <img 
                        src={selectedPayment.photoUrl} 
                        alt="Payment Receipt Attachment" 
                        style={{ maxWidth: '100%', maxHeight: '240px', objectFit: 'contain', borderRadius: 6, display: 'block', margin: '0 auto' }} 
                      />
                    )}
                  </Box>
                  <Box sx={{ mt: 1, textAlign: 'right' }}>
                    <a 
                      href={selectedPayment.photoUrl} 
                      download={`payment_receipt_${selectedPayment.id}.${selectedPayment.photoUrl.startsWith('data:application/pdf') ? 'pdf' : 'jpg'}`} 
                      style={{ fontSize: '0.72rem', color: '#7c3aed', textDecoration: 'none', fontWeight: 800 }}
                    >
                      Download {selectedPayment.photoUrl.startsWith('data:application/pdf') ? 'PDF' : 'Receipt'}
                    </a>
                  </Box>
                </CardContent>
              </Card>
            )}

            {!selectedPayment.photoUrl && selectedPayment.attachment && (
              <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 2, mb: 2 }}>
                <CardContent>
                  <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', mb: 1, textTransform: 'uppercase' }}>Document Photo</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 1.5, bgcolor: '#f8fafc', borderRadius: 1.5 }}>
                    <Box sx={{ width: 36, height: 36, borderRadius: 1, bgcolor: '#f5f3ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <ReceiptLongIcon sx={{ fontSize: 18, color: '#7c3aed' }} />
                    </Box>
                    <Box>
                      <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: '#1e293b' }}>{selectedPayment.attachment.name || selectedPayment.attachment}</Typography>
                      <Typography sx={{ fontSize: '0.68rem', color: '#94a3b8' }}>{selectedPayment.attachment.size || ''}</Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            )}

            <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 2 }}>
              <CardContent>
                <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', mb: 1.5, textTransform: 'uppercase' }}>Status Timeline</Typography>
                {['Submitted', 'Under Review', 'Verified'].map((step, idx) => {
                  const statusMap = { 'Submitted': 0, 'Pending': 1, 'Under Review': 1, 'Verified': 2, 'Rejected': 1 };
                  const currentIdx = statusMap[selectedPayment.status] || 0;
                  const isActive = idx <= currentIdx;
                  const isCurrent = idx === currentIdx;
                  return (
                    <Box key={step} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: idx < 2 ? 1.5 : 0 }}>
                      <Box sx={{
                        width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        bgcolor: isActive ? '#16a34a' : '#e2e8f0', color: '#fff', fontSize: '0.65rem', fontWeight: 900,
                        border: isCurrent ? '3px solid #bbf7d0' : 'none', flexShrink: 0
                      }}>
                        {isActive ? '\u2713' : idx + 1}
                      </Box>
                      <Typography sx={{ fontSize: '0.8rem', fontWeight: isCurrent ? 800 : 500, color: isActive ? '#1e293b' : '#94a3b8' }}>{step}</Typography>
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

export default MyPayments;

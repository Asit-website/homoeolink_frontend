import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Avatar,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment
} from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PersonIcon from '@mui/icons-material/Person';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import AssessmentIcon from '@mui/icons-material/Assessment';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PaymentIcon from '@mui/icons-material/Payment';

const PartyList = ({ mrName, mrCode, formattedDate, formattedDay, onSelectParty }) => {
  // Party list dataset
  const parties = [
    { id: 1,  name: 'SHREE MEDICAL STORE',    code: 'P0001', address: 'Exhibition Road, Patna, Bihar - 800001',          area: 'Patna',         phone: '9876543210', email: 'shree@medicalstore.com',   outstanding: '₹ 12,450.00', lastOrder: '24 May 2025' },
    { id: 2,  name: 'ROYAL PHARMA',            code: 'P0002', address: 'Station Road, Muzaffarpur, Bihar - 842001',        area: 'Muzaffarpur',   phone: '9988776655', email: 'royal@pharma.com',           outstanding: '₹ 8,120.00',  lastOrder: '18 May 2025' },
    { id: 3,  name: 'APEX MEDICINES',          code: 'P0003', address: 'GB Road, Gaya, Bihar - 823001',                   area: 'Gaya',          phone: '8877665544', email: 'apex@medicines.com',         outstanding: '₹ 0.00',      lastOrder: '12 May 2025' },
    { id: 4,  name: 'JAI DURGA MEDICALS',      code: 'P0004', address: 'Khalifa Bagh, Bhagalpur, Bihar - 812002',         area: 'Bhagalpur',     phone: '7766554433', email: 'jaidurga@med.com',          outstanding: '₹ 18,900.00', lastOrder: '26 May 2025' },
    { id: 5,  name: 'SHIVAM DRUG HOUSE',       code: 'P0005', address: 'Main Market, Darbhanga, Bihar - 846001',          area: 'Darbhanga',     phone: '9123456780', email: 'shivam@drughouse.com',       outstanding: '₹ 5,300.00',  lastOrder: '10 May 2025' },
    { id: 6,  name: 'LIFE CARE PHARMACY',      code: 'P0006', address: 'Civil Lines, Motihari, Bihar - 845401',           area: 'Motihari',      phone: '9234567801', email: 'lifecare@pharmacy.com',      outstanding: '₹ 2,750.00',  lastOrder: '05 May 2025' },
    { id: 7,  name: 'JANATA MEDICAL HALL',     code: 'P0007', address: 'Kacheri Road, Arrah, Bihar - 802301',             area: 'Arrah',         phone: '9345678912', email: 'janata@medical.com',         outstanding: '₹ 9,640.00',  lastOrder: '22 May 2025' },
    { id: 8,  name: 'SAI MEDICAL STORE',       code: 'P0008', address: 'Hospital Road, Sitamarhi, Bihar - 843302',        area: 'Sitamarhi',     phone: '9456789023', email: 'sai@medstore.com',           outstanding: '₹ 1,100.00',  lastOrder: '15 May 2025' },
    { id: 9,  name: 'NEW LIFE MEDICALS',       code: 'P0009', address: 'Thana Road, Begusarai, Bihar - 851101',           area: 'Begusarai',     phone: '9567890134', email: 'newlife@medicals.com',       outstanding: '₹ 14,200.00', lastOrder: '27 May 2025' },
    { id: 10, name: 'GUPTA MEDICAL STORE',     code: 'P0010', address: 'Market Road, Samastipur, Bihar - 848101',         area: 'Samastipur',    phone: '9678901245', email: 'gupta@medical.com',          outstanding: '₹ 3,800.00',  lastOrder: '02 May 2025' },
    { id: 11, name: 'MAA DURGA MEDICAL',       code: 'P0011', address: 'Bus Stand Road, Hajipur, Bihar - 844101',         area: 'Hajipur',       phone: '9789012356', email: 'maadurga@medical.com',       outstanding: '₹ 7,500.00',  lastOrder: '19 May 2025' },
    { id: 12, name: 'ASHIRWAD MEDICALS',       code: 'P0012', address: 'College Road, Chapra, Bihar - 841301',            area: 'Chapra',        phone: '9890123467', email: 'ashirwad@medicals.com',      outstanding: '₹ 0.00',      lastOrder: '08 May 2025' },
    { id: 13, name: 'PAWAN DRUG AGENCY',       code: 'P0013', address: 'Gandhi Nagar, Purnia, Bihar - 854301',            area: 'Purnia',        phone: '9901234578', email: 'pawan@drugagency.com',       outstanding: '₹ 21,000.00', lastOrder: '29 May 2025' },
    { id: 14, name: 'KRISHNA PHARMA',          code: 'P0014', address: 'Station Road, Nalanda, Bihar - 803101',           area: 'Nalanda',       phone: '9012345689', email: 'krishna@pharma.com',         outstanding: '₹ 6,700.00',  lastOrder: '14 May 2025' },
    { id: 15, name: 'RAMA MEDICALS',           code: 'P0015', address: 'NH-83, Jehanabad, Bihar - 804417',                area: 'Jehanabad',     phone: '8901234590', email: 'rama@medicals.com',          outstanding: '₹ 4,250.00',  lastOrder: '11 May 2025' },
    { id: 16, name: 'SUNRISE PHARMACY',        code: 'P0016', address: 'Main Road, Buxar, Bihar - 802101',                area: 'Buxar',         phone: '8812345601', email: 'sunrise@pharmacy.com',       outstanding: '₹ 11,800.00', lastOrder: '25 May 2025' },
    { id: 17, name: 'HEALTH PLUS MEDICALS',    code: 'P0017', address: 'Thana Chowk, Katihar, Bihar - 854105',           area: 'Katihar',       phone: '8723456712', email: 'healthplus@medicals.com',     outstanding: '₹ 0.00',      lastOrder: '17 May 2025' },
    { id: 18, name: 'CITY MEDICAL CENTRE',     code: 'P0018', address: 'Hanuman Nagar, Kishanganj, Bihar - 855107',       area: 'Kishanganj',    phone: '8634567823', email: 'city@medicalcentre.com',      outstanding: '₹ 9,320.00',  lastOrder: '03 May 2025' },
    { id: 19, name: 'BALAJI DRUG STORE',       code: 'P0019', address: 'Lakhibagh, Supaul, Bihar - 852131',               area: 'Supaul',        phone: '8545678934', email: 'balaji@drugstore.com',        outstanding: '₹ 2,100.00',  lastOrder: '20 May 2025' },
    { id: 20, name: 'MAHADEV MEDICALS',        code: 'P0020', address: 'Bypass Road, Madhubani, Bihar - 847211',          area: 'Madhubani',     phone: '8456789045', email: 'mahadev@medicals.com',        outstanding: '₹ 16,500.00', lastOrder: '28 May 2025' },
  ];

  const ITEMS_PER_PAGE = 10;
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedParty, setSelectedParty] = useState(null);
  const [showActionDialog, setShowActionDialog] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);


  const handlePartySelect = (party) => {
    setSelectedParty(party);
    setShowActionDialog(true);
  };

  const handleLogVisit = () => {
    onSelectParty(selectedParty);
    setShowActionDialog(false);
  };

  const filteredParties = parties.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredParties.length / ITEMS_PER_PAGE);
  const paginatedParties = filteredParties.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    setCurrentPage(1); // reset to page 1 on search
  };


  return (
    <Box sx={{ textAlign: 'left' }}>
      
      {/* Welcome Banner Card */}
      <Card sx={{ 
        background: 'linear-gradient(135deg, #b71c1c 0%, #d32f2f 100%)', 
        color: 'white', 
        borderRadius: 4, 
        mb: 4.5, 
        boxShadow: '0 10px 25px -5px rgba(211, 47, 47, 0.25), 0 8px 10px -6px rgba(211, 47, 47, 0.15)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
          <Grid container alignItems="center" spacing={3}>
            <Grid item xs={12} sm={8}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: 'white', width: 52, height: 52 }}>
                  <PersonIcon sx={{ fontSize: 30 }} />
                </Avatar>
                <Box>
                  <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: 1, opacity: 0.8, fontWeight: 700, fontSize: '0.7rem' }}>
                    Welcome Back,
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 900, mt: 0.1 }}>
                    {mrName}
                  </Typography>
                  <Typography variant="caption" sx={{ bgcolor: 'rgba(255,255,255,0.15)', px: 1, py: 0.2, borderRadius: 1, mt: 0.5, display: 'inline-block', fontWeight: 700, fontSize: '0.68rem' }}>
                    MR Code: {mrCode}
                  </Typography>
                </Box>
              </Box>
            </Grid>
            
            <Grid item xs={12} sm={4} sx={{ display: 'flex', justifyContent: { xs: 'flex-start', sm: 'flex-end' } }}>
              <Box sx={{ 
                background: 'rgba(255, 255, 255, 0.08)', 
                border: '1px solid rgba(255, 255, 255, 0.15)', 
                borderRadius: 3, 
                p: 1.8, 
                display: 'flex', 
                alignItems: 'center', 
                gap: 1.5
              }}>
                <CalendarTodayIcon sx={{ fontSize: 20 }} />
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.82rem' }}>
                    {formattedDate}
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.8, fontSize: '0.68rem' }}>
                    {formattedDay}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* SEARCH & FILTER STRIP */}
      <Box sx={{ 
        display: 'flex', 
        bgcolor: '#ffffff', 
        p: 1.5, 
        borderRadius: 2.5, 
        border: '1px solid #e2e8f0', 
        mb: 3, 
        gap: 2,
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: { xs: 'stretch', sm: 'center' }
      }}>
        <Box sx={{ 
          bgcolor: '#b71c1c', 
          color: 'white', 
          fontWeight: 900, 
          px: 2.5, 
          py: 1.2, 
          borderRadius: 1.5,
          fontSize: '0.82rem',
          letterSpacing: 0.5,
          textAlign: 'center',
          minWidth: '120px'
        }}>
          PARTY LIST
        </Box>
        
        {/* Search field */}
        <TextField
          placeholder="Search by Party Name / Code"
          variant="outlined"
          size="small"
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          sx={{ 
            flexGrow: 1,
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              fontSize: '0.85rem',
              bgcolor: '#f8fafc'
            }
          }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <SearchIcon sx={{ color: '#94a3b8', fontSize: 20 }} />
              </InputAdornment>
            ),
          }}
        />

        {/* Filter button */}
        <Button
          variant="outlined"
          startIcon={<FilterListIcon />}
          sx={{ 
            color: '#4a5568', 
            borderColor: '#cbd5e1', 
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 700,
            fontSize: '0.85rem',
            py: 1,
            px: 2,
            '&:hover': {
              borderColor: '#94a3b8',
              bgcolor: '#f8fafc'
            }
          }}
        >
          Filter
        </Button>
      </Box>

      {/* PARTY DATA TABLE */}
      <TableContainer component={Paper} sx={{ borderRadius: 3.5, border: '1px solid #e2e8f0', boxShadow: 'none', overflow: 'hidden' }}>
        <Table aria-label="parties table">
          <TableHead sx={{ bgcolor: '#b71c1c' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 800, color: 'white', fontSize: '0.92rem', py: 2.2, pl: 3 }}>Party Name</TableCell>
              <TableCell sx={{ fontWeight: 800, color: 'white', fontSize: '0.92rem', py: 2.2, width: '30%', pr: 3 }}>Area</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedParties.map((party) => (
              <TableRow 
                key={party.id} 
                onClick={() => handlePartySelect(party)}
                sx={{ 
                  cursor: 'pointer',
                  '&:hover': { bgcolor: '#fff5f5' },
                  transition: 'background-color 0.2s ease',
                  borderBottom: '1.5px solid #f1f5f9'
                }}
              >
                <TableCell sx={{ py: 2, pl: 3 }}>
                  <Typography variant="body2" sx={{ fontWeight: 800, color: '#1e293b' }}>
                    {party.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600, display: 'block', mt: 0.3 }}>
                    Code: {party.code} | Address: {party.address}
                  </Typography>
                </TableCell>
                <TableCell sx={{ py: 2, pr: 3, fontWeight: 700, color: '#4a5568' }}>
                  {party.area}
                </TableCell>
              </TableRow>
            ))}
            {filteredParties.length === 0 && (
              <TableRow>
                <TableCell colSpan={2} sx={{ py: 5, textAlign: 'center', color: '#94a3b8', fontWeight: 600 }}>
                  No parties found matching the search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* ── PAGINATION BAR ── */}
      {filteredParties.length > 0 && (
        <Box sx={{
          mt: 0,
          px: 3,
          py: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 2,
          bgcolor: 'white',
          borderRadius: '0 0 14px 14px',
          border: '1px solid #e2e8f0',
          borderTop: 'none'
        }}>
          <Typography sx={{ color: '#64748b', fontSize: '0.78rem', fontWeight: 600 }}>
            Showing {((currentPage - 1) * ITEMS_PER_PAGE) + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, filteredParties.length)} of {filteredParties.length} entries
          </Typography>

          <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
            {/* Prev */}
            <Button
              size="small"
              variant="outlined"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
              sx={{ minWidth: 36, p: 0.8, borderRadius: 1.5, borderColor: '#e2e8f0', color: '#64748b', fontSize: '0.78rem', fontWeight: 700, textTransform: 'none', '&:hover': { bgcolor: '#f8fafc' } }}
            >&lt;</Button>

            {/* Page Numbers */}
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(page => page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1)
              .reduce((acc, page, idx, arr) => {
                if (idx > 0 && page - arr[idx - 1] > 1) acc.push('...');
                acc.push(page);
                return acc;
              }, [])
              .map((item, idx) =>
                item === '...' ? (
                  <Typography key={`ellipsis-${idx}`} sx={{ px: 0.5, color: '#94a3b8', fontWeight: 700, alignSelf: 'center', fontSize: '0.78rem' }}>...</Typography>
                ) : (
                  <Button
                    key={item}
                    size="small"
                    variant={currentPage === item ? 'contained' : 'outlined'}
                    onClick={() => setCurrentPage(item)}
                    sx={{
                      minWidth: 36, p: 0.8, borderRadius: 1.5, fontSize: '0.75rem', fontWeight: currentPage === item ? 800 : 700, textTransform: 'none',
                      ...(currentPage === item
                        ? { bgcolor: '#b71c1c', color: 'white', boxShadow: 'none', '&:hover': { bgcolor: '#9b1515', boxShadow: 'none' } }
                        : { borderColor: '#e2e8f0', color: '#64748b', '&:hover': { bgcolor: '#f8fafc', borderColor: '#cbd5e1' } }
                      )
                    }}
                  >{item}</Button>
                )
              )
            }

            {/* Next */}
            <Button
              size="small"
              variant="outlined"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
              sx={{ minWidth: 36, p: 0.8, borderRadius: 1.5, borderColor: '#e2e8f0', color: '#64748b', fontSize: '0.78rem', fontWeight: 700, textTransform: 'none', '&:hover': { bgcolor: '#f8fafc' } }}
            >&gt;</Button>
          </Box>
        </Box>
      )}

      {/* -------------------- 1. PARTY ACTION DIALOG -------------------- */}
      <Dialog 
        open={showActionDialog} 
        onClose={() => setShowActionDialog(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3, p: 1 } }}
      >
        <DialogTitle sx={{ fontWeight: 800, color: '#1e293b', fontSize: '1.1rem', pb: 1, textAlign: 'left' }}>
          Select Action for Party
        </DialogTitle>
        <DialogContent sx={{ pb: 1, textAlign: 'left' }}>
          <Typography variant="subtitle2" sx={{ color: '#d32f2f', fontWeight: 800, mb: 2 }}>
            {selectedParty?.name} ({selectedParty?.code})
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.8 }}>
            
            {/* Option 1: View Details */}
            <Box 
              onClick={() => {
                setShowActionDialog(false);
                setShowDetailsDialog(true);
              }}
              sx={{
                p: 2,
                borderRadius: 2.5,
                border: '1px solid #e2e8f0',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                transition: 'all 0.2s ease',
                '&:hover': {
                  bgcolor: '#f8fafc',
                  borderColor: '#94a3b8'
                }
              }}
            >
              <Box sx={{ bgcolor: 'rgba(211, 47, 47, 0.08)', color: '#d32f2f', p: 1.2, borderRadius: 2 }}>
                <AssessmentIcon sx={{ fontSize: 24 }} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 800, color: '#1e293b' }}>
                  1. View Details
                </Typography>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>
                  (for tracking and old summary)
                </Typography>
              </Box>
            </Box>

            {/* Option 2: Log Visit - Create Order */}
            <Box 
              onClick={() => {
                onSelectParty(selectedParty, 'order');
                setShowActionDialog(false);
              }}
              sx={{
                p: 2,
                borderRadius: 2.5,
                border: '1px solid #e2e8f0',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                transition: 'all 0.2s ease',
                '&:hover': {
                  bgcolor: '#fff5f5',
                  borderColor: '#fca5a5'
                }
              }}
            >
              <Box sx={{ bgcolor: 'rgba(211, 47, 47, 0.08)', color: '#d32f2f', p: 1.2, borderRadius: 2 }}>
                <AssignmentIcon sx={{ fontSize: 24 }} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 800, color: '#d32f2f' }}>
                  2. Log Visit - Create Order
                </Typography>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>
                  (place new order for this party)
                </Typography>
              </Box>
            </Box>

            {/* Option 3: Log Visit - Record Payment */}
            <Box 
              onClick={() => {
                onSelectParty(selectedParty, 'payment');
                setShowActionDialog(false);
              }}
              sx={{
                p: 2,
                borderRadius: 2.5,
                border: '1px solid #e2e8f0',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                transition: 'all 0.2s ease',
                '&:hover': {
                  bgcolor: '#faf5ff',
                  borderColor: '#d8b4fe'
                }
              }}
            >
              <Box sx={{ bgcolor: 'rgba(139, 92, 246, 0.08)', color: '#8b5cf6', p: 1.2, borderRadius: 2 }}>
                <PaymentIcon sx={{ fontSize: 24 }} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 800, color: '#8b5cf6' }}>
                  3. Log Visit - Record Payment
                </Typography>
                <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>
                  (submit payment receipt for this party)
                </Typography>
              </Box>
            </Box>

          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setShowActionDialog(false)} sx={{ color: '#64748b', fontWeight: 'bold' }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* -------------------- 2. PARTY DETAILS DIALOG -------------------- */}
      <Dialog 
        open={showDetailsDialog} 
        onClose={() => setShowDetailsDialog(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ fontWeight: 800, bgcolor: '#b71c1c', color: 'white', py: 2, textAlign: 'left' }}>
          Party Details
        </DialogTitle>
        <DialogContent sx={{ p: 3, textAlign: 'left', mt: 2 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.2 }}>
            <Box>
              <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 700 }}>Party Name</Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#1e293b' }}>{selectedParty?.name}</Typography>
              <Typography variant="caption" sx={{ bgcolor: '#f1f5f9', px: 1, py: 0.2, borderRadius: 0.8, color: '#64748b', fontWeight: 700, mt: 0.5, display: 'inline-block' }}>
                Code: {selectedParty?.code}
              </Typography>
            </Box>

            <Box>
              <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 700 }}>Contact Details</Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e293b', mt: 0.3 }}>Phone: {selectedParty?.phone}</Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e293b' }}>Email: {selectedParty?.email}</Typography>
            </Box>

            <Box>
              <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 700 }}>Address & Area</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e293b', mt: 0.3, lineHeight: 1.4 }}>{selectedParty?.address}</Typography>
              <Typography variant="body2" sx={{ fontWeight: 800, color: '#475569', mt: 0.5 }}>Area: {selectedParty?.area}</Typography>
            </Box>

            <Box sx={{ borderTop: '1px solid #f1f5f9', pt: 2, display: 'flex', justifycontent: 'space-between' }}>
              <Box>
                <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 700 }}>Last Order</Typography>
                <Typography variant="body2" sx={{ fontWeight: 800, color: '#1e293b' }}>{selectedParty?.lastOrder}</Typography>
              </Box>
              <Box sx={{ textAlign: 'right' }}>
                <Typography variant="caption" sx={{ color: '#ef4444', fontWeight: 700 }}>Outstanding</Typography>
                <Typography variant="body2" sx={{ fontWeight: 900, color: '#ef4444' }}>{selectedParty?.outstanding}</Typography>
              </Box>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2, borderTop: '1px solid #f1f5f9' }}>
          <Button onClick={() => setShowDetailsDialog(false)} sx={{ color: '#64748b', fontWeight: 'bold' }}>
            Close
          </Button>
          <Button 
            variant="contained" 
            onClick={() => {
              setShowDetailsDialog(false);
              setShowActionDialog(true);
            }}
            sx={{ bgcolor: '#d32f2f', color: 'white', fontWeight: 'bold', '&:hover': { bgcolor: '#b71c1c' } }}
          >
            Log Visit / Actions
          </Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
};

export default PartyList;

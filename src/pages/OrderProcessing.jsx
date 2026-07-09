import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  IconButton,
  Select,
  MenuItem,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Divider,
  FormControlLabel,
  Checkbox,
  Radio,
  RadioGroup
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';

// Icons
import SearchIcon from '@mui/icons-material/Search';
import RefreshIcon from '@mui/icons-material/Refresh';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import PrintIcon from '@mui/icons-material/Print';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import GetAppIcon from '@mui/icons-material/GetApp';
import InfoIcon from '@mui/icons-material/Info';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import prescriptionImg from '../assets/prescription.png';

const OrderProcessing = ({ selectedOrder, orders, setOrders, onBack }) => {
  // Determine active order (fallback to first order if none selected)
  const activeOrder = selectedOrder || orders[0] || {
    id: 'SCDORD001',
    date: '20 May 2025',
    time: '10:30 AM',
    mrName: 'MR RAHUL KUMAR',
    mrCode: 'MR1258',
    partyName: 'SHREE MEDICAL STORE',
    city: 'Patna, Bihar',
    status: 'Pending'
  };

  // Order Processing States
  const [procOrderIdPart1, setProcOrderIdPart1] = useState(activeOrder.id);
  const [procOrderIdPart2, setProcOrderIdPart2] = useState('20-05-2026');
  const [procOrderIdPart3, setProcOrderIdPart3] = useState('M, D');
  const [procCatM, setProcCatM] = useState(true);
  const [procCatD, setProcCatD] = useState(true);
  const [procCatB, setProcCatB] = useState(false);
  const [procCatDD, setProcCatDD] = useState(false);
  const [procOrderStatus, setProcOrderStatus] = useState('approve');
  const [procGroupSize, setProcGroupSize] = useState('');
  const [procGroups, setProcGroups] = useState([
    { id: 1, name: 'M', size: '30 ml', count: 1 },
    { id: 2, name: 'D', size: '100 ml', count: 1 },
    { id: 3, name: 'B', size: '25 GM', count: 1 }
  ]);
  const [procRejectionCause, setProcRejectionCause] = useState('');
  const [procRemarks, setProcRemarks] = useState('');
  const [procZoom, setProcZoom] = useState(100);

  // Print Order States
  const [isPrinting, setIsPrinting] = useState(false);
  const [paperSize, setPaperSize] = useState('A4');
  const [orientation, setOrientation] = useState('portrait');
  const [margins, setMargins] = useState('Normal');
  const [copies, setCopies] = useState(1);
  const [incHeader, setIncHeader] = useState(true);
  const [incFooter, setIncFooter] = useState(true);
  const [incSig, setIncSig] = useState(true);

  // Sync category check states with part3 string
  useEffect(() => {
    const activeCats = [];
    if (procCatM) activeCats.push('M');
    if (procCatD) activeCats.push('D');
    if (procCatB) activeCats.push('B');
    if (procCatDD) activeCats.push('DD');
    setProcOrderIdPart3(activeCats.join(', ') || '-');
  }, [procCatM, procCatD, procCatB, procCatDD]);

  if (isPrinting) {
    return (
      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 3.5 }}>
        {/* Header row */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 900, color: '#1e293b', letterSpacing: -0.3 }}>
              Print Order
            </Typography>
            <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, mt: 0.5 }}>
              Preview and print the order
            </Typography>
          </Box>
          <Button 
            variant="outlined" 
            onClick={() => setIsPrinting(false)}
            startIcon={<span>←</span>}
            sx={{ borderColor: '#cbd5e1', color: '#475569', fontSize: '0.8rem', fontWeight: 700, borderRadius: 2.5, textTransform: 'none', px: 2, height: 38, '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' } }}
          >
            Back to Order Processing
          </Button>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '24px', width: '100%', mt: 1 }}>
          {/* Left side: Prescription Image Preview */}
          <Box sx={{ width: { xs: '100%', md: '58%' }, minWidth: '320px', display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            {/* Dynamic CSS Print Style block */}
            <style>{`
              @media print {
                @page {
                  size: ${paperSize.toLowerCase()} ${orientation};
                  margin: ${margins === 'Narrow' ? '8mm' : margins === 'Wide' ? '25mm' : '15mm'};
                }
              }
            `}</style>

            <Box 
              id="printable-area"
              sx={{ 
                width: '100%', 
                aspectRatio: orientation === 'portrait' ? 'auto' : '1.414 / 1',
                bgcolor: '#ffffff',
                border: '1px solid #cbd5e1',
                borderRadius: 2.5,
                p: 0,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.3s ease'
              }}
            >
              {/* Header section: Party & Order details */}
              {incHeader && (
                <Box sx={{ p: 2, borderBottom: '1px solid #cbd5e1', bgcolor: '#f8fafc', display: 'flex', flexDirection: 'column', gap: 0.8 }}>
                  <Typography sx={{ fontSize: '0.85rem', fontWeight: 800, color: '#0d47a1', textAlign: 'left' }}>
                    {activeOrder.partyName}
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
                    <Typography sx={{ fontSize: '0.72rem', color: '#475569', fontWeight: 700 }}>
                      Order ID: <span style={{ color: '#0f172a' }}>{procOrderIdPart1 || '-'}/{procOrderIdPart2 || '-'}/{procOrderIdPart3 || '-'}</span>
                    </Typography>
                    <Typography sx={{ fontSize: '0.72rem', color: '#475569', fontWeight: 700 }}>
                      Date: <span style={{ color: '#0f172a' }}>{activeOrder.date} {activeOrder.time}</span>
                    </Typography>
                    <Typography sx={{ fontSize: '0.72rem', color: '#475569', fontWeight: 700 }}>
                      MR: <span style={{ color: '#0f172a' }}>{activeOrder.mrName} ({activeOrder.mrCode || 'MR1258'})</span>
                    </Typography>
                  </Box>
                </Box>
              )}

              {/* Prescription Image Area */}
              <Box sx={{ 
                flexGrow: 1, 
                overflow: 'hidden', 
                width: '100%', 
                height: orientation === 'portrait' ? 'auto' : '100%', 
                p: 0, 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: orientation === 'portrait' ? 'flex-start' : 'center',
                bgcolor: '#ffffff'
              }}>
                <img 
                  src={prescriptionImg} 
                  alt="Prescription Preview" 
                  style={{ 
                    width: orientation === 'portrait' ? '100%' : 'auto', 
                    height: orientation === 'portrait' ? 'auto' : '100%', 
                    objectFit: 'contain', 
                    display: 'block'
                  }} 
                />
              </Box>

              {/* Order ID Badge (Inside Printable Area) */}
              {incFooter && (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 1.5, borderTop: '1px solid #cbd5e1', bgcolor: '#ffffff' }}>
                  <Box sx={{ py: 0.8, px: 3, border: '1px solid #dc2626', borderRadius: 1.5, bgcolor: '#fef2f2', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography sx={{ fontSize: '0.8rem', fontWeight: 800, color: '#dc2626', letterSpacing: 0.8, textTransform: 'uppercase' }}>
                      ORDER ID : {procOrderIdPart1 || '-'}/{procOrderIdPart2 || '-'}/{procOrderIdPart3 || '-'}
                    </Typography>
                  </Box>
                </Box>
              )}

              {/* Signature section */}
              {incSig && (
                <Box sx={{ px: 3, pb: 2, pt: 1.5, borderTop: '1px solid #cbd5e1', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', bgcolor: '#f8fafc' }}>
                  <Typography sx={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700 }}>Verified By DEO</Typography>
                  <Box sx={{ textAlign: 'center' }}>
                    <Box sx={{ borderBottom: '1px dashed #94a3b8', width: 90, mb: 0.5 }} />
                    <Typography sx={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700 }}>Signature & Stamp</Typography>
                  </Box>
                </Box>
              )}
            </Box>
          </Box>

          {/* Right side: Print Settings */}
          <Box sx={{ width: { xs: '100%', md: '39%' }, minWidth: '320px' }}>
            <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 4, boxShadow: 'none', p: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Typography sx={{ fontWeight: 800, fontSize: '0.85rem', color: '#475569', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                Print Settings
              </Typography>

              {/* Paper Size */}
              <Box sx={{ textAlign: 'left' }}>
                <Typography sx={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', mb: 1 }}>
                  Paper Size
                </Typography>
                <Select
                  size="small"
                  fullWidth
                  value={paperSize}
                  onChange={(e) => setPaperSize(e.target.value)}
                  sx={{ borderRadius: 2, fontSize: '0.8rem' }}
                >
                  <MenuItem value="A4">A4</MenuItem>
                  <MenuItem value="Letter">Letter</MenuItem>
                  <MenuItem value="Legal">Legal</MenuItem>
                </Select>
              </Box>

              {/* Orientation */}
              <Box sx={{ textAlign: 'left' }}>
                <Typography sx={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', mb: 1 }}>
                  Orientation
                </Typography>
                <RadioGroup 
                  row 
                  value={orientation} 
                  onChange={(e) => setOrientation(e.target.value)}
                >
                  <FormControlLabel 
                    value="portrait" 
                    control={<Radio size="small" />} 
                    label={<Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569' }}>Portrait</Typography>} 
                  />
                  <FormControlLabel 
                    value="landscape" 
                    control={<Radio size="small" />} 
                    label={<Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569' }}>Landscape</Typography>} 
                  />
                </RadioGroup>
              </Box>

              {/* Margins */}
              <Box sx={{ textAlign: 'left' }}>
                <Typography sx={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', mb: 1 }}>
                  Margins
                </Typography>
                <Select
                  size="small"
                  fullWidth
                  value={margins}
                  onChange={(e) => setMargins(e.target.value)}
                  sx={{ borderRadius: 2, fontSize: '0.8rem' }}
                >
                  <MenuItem value="Normal">Normal</MenuItem>
                  <MenuItem value="Narrow">Narrow</MenuItem>
                  <MenuItem value="Wide">Wide</MenuItem>
                </Select>
              </Box>

              {/* Copies */}
              <Box sx={{ textAlign: 'left' }}>
                <Typography sx={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', mb: 1 }}>
                  Copies
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Button 
                    variant="outlined" 
                    onClick={() => setCopies(prev => Math.max(1, prev - 1))}
                    sx={{ minWidth: 32, width: 32, height: 32, p: 0, borderRadius: 1.5, borderColor: '#cbd5e1', color: '#475569' }}
                  >
                    -
                  </Button>
                  <TextField
                    size="small"
                    value={copies}
                    onChange={(e) => setCopies(Math.max(1, parseInt(e.target.value) || 1))}
                    inputProps={{ style: { textAlign: 'center', fontSize: '0.8rem', padding: '6px 0' } }}
                    sx={{ width: 50, '& .MuiOutlinedInput-root': { borderRadius: 1.5 } }}
                  />
                  <Button 
                    variant="outlined" 
                    onClick={() => setCopies(prev => prev + 1)}
                    sx={{ minWidth: 32, width: 32, height: 32, p: 0, borderRadius: 1.5, borderColor: '#cbd5e1', color: '#475569' }}
                  >
                    +
                  </Button>
                </Box>
              </Box>

              {/* Include */}
              <Box sx={{ textAlign: 'left' }}>
                <Typography sx={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', mb: 1 }}>
                  Include
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                  <FormControlLabel
                    control={<Checkbox size="small" checked={incHeader} onChange={(e) => setIncHeader(e.target.checked)} />}
                    label={<Typography sx={{ fontSize: '0.76rem', fontWeight: 700, color: '#475569' }}>Header</Typography>}
                  />
                  <FormControlLabel
                    control={<Checkbox size="small" checked={incFooter} onChange={(e) => setIncFooter(e.target.checked)} />}
                    label={<Typography sx={{ fontSize: '0.76rem', fontWeight: 700, color: '#475569' }}>Footer (Order ID)</Typography>}
                  />
                  <FormControlLabel
                    control={<Checkbox size="small" checked={incSig} onChange={(e) => setIncSig(e.target.checked)} />}
                    label={<Typography sx={{ fontSize: '0.76rem', fontWeight: 700, color: '#475569' }}>Signature & Stamp</Typography>}
                  />
                </Box>
              </Box>

              {/* Mini Preview Thumbnail */}
              <Box sx={{ textAlign: 'left' }}>
                <Typography sx={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', mb: 1 }}>
                  Preview
                </Typography>
                <Box sx={{ border: '1px solid #cbd5e1', borderRadius: 2, p: 1, bgcolor: '#f8fafc', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <Box sx={{ width: 90, height: 110, border: '1px solid #94a3b8', bgcolor: 'white', p: 0.5, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}>
                    {incHeader && <Box sx={{ height: 4, bgcolor: '#cbd5e1', mb: 0.5 }} />}
                    <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img src={prescriptionImg} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                    </Box>
                    {incFooter && <Box sx={{ height: 4, bgcolor: '#fca5a5', border: '0.5px solid #ef4444', mt: 0.5 }} />}
                  </Box>
                </Box>
              </Box>

              {/* Action Buttons */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mt: 1 }}>
                <Button
                  variant="contained"
                  onClick={() => window.print()}
                  startIcon={<PrintIcon />}
                  sx={{ bgcolor: '#0d47a1', color: 'white', textTransform: 'none', fontWeight: 800, fontSize: '0.85rem', height: 40, borderRadius: 2.5, boxShadow: 'none', '&:hover': { bgcolor: '#002171', boxShadow: 'none' } }}
                >
                  Print
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<GetAppIcon />}
                  sx={{ borderColor: '#cbd5e1', color: '#475569', textTransform: 'none', fontWeight: 700, fontSize: '0.85rem', height: 40, borderRadius: 2.5, '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' } }}
                >
                  Download PDF
                </Button>
                <Button
                  variant="text"
                  onClick={() => setIsPrinting(false)}
                  sx={{ color: '#64748b', textTransform: 'none', fontWeight: 700, fontSize: '0.85rem' }}
                >
                  Cancel
                </Button>
              </Box>
            </Card>
          </Box>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 3.5 }}>
      {/* Header row */}
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 900, color: '#1e293b', letterSpacing: -0.3 }}>
            Order Processing
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, mt: 0.5 }}>
            View, verify and process incoming orders
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
          <Button 
            variant="outlined" 
            onClick={() => {
              setProcZoom(100);
              setProcRejectionCause('');
              setProcRemarks('');
              setProcGroups([
                { id: 1, name: 'M', size: '30 ml', count: 1 },
                { id: 2, name: 'D', size: '100 ml', count: 1 },
                { id: 3, name: 'B', size: '25 GM', count: 1 }
              ]);
              setProcCatM(true);
              setProcCatD(true);
              setProcCatB(false);
              setProcCatDD(false);
            }}
            startIcon={<RefreshIcon />}
            sx={{ borderColor: '#cbd5e1', color: '#475569', fontSize: '0.8rem', fontWeight: 700, borderRadius: 2.5, textTransform: 'none', px: 2, height: 38, '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' } }}
          >
            Refresh
          </Button>
          <Button 
            variant="contained" 
            onClick={() => {
              setProcOrderIdPart1(activeOrder.id);
              setProcOrderIdPart2('20-05-2026');
            }}
            startIcon={<TaskAltIcon />}
            sx={{ bgcolor: '#d32f2f', color: 'white', fontSize: '0.8rem', fontWeight: 800, borderRadius: 2.5, textTransform: 'none', px: 2.5, height: 38, boxShadow: 'none', '&:hover': { bgcolor: '#b71c1c', boxShadow: 'none' } }}
          >
            Generate Order ID
          </Button>
          <Button 
            variant="outlined" 
            onClick={() => setIsPrinting(true)}
            startIcon={<PrintIcon />}
            endIcon={<KeyboardArrowDownIcon />}
            sx={{ borderColor: '#cbd5e1', color: '#475569', fontSize: '0.8rem', fontWeight: 700, borderRadius: 2.5, textTransform: 'none', px: 2, height: 38, '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' } }}
          >
            Print Order
          </Button>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '24px', width: '100%', mt: 1 }}>
        {/* Left side: View Order Card */}
        <Box sx={{ width: { xs: '100%', md: '38%' }, minWidth: '320px' }}>
          <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 4, boxShadow: 'none', height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Section Header */}
            <Box sx={{ p: 2.5, borderBottom: '1px solid #f1f5f9' }}>
              <Typography sx={{ fontWeight: 800, fontSize: '0.85rem', color: '#475569', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                View Order
              </Typography>
            </Box>

            {/* Image Viewer Toolbar */}
            <Box sx={{ px: 2.5, py: 1.2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #f1f5f9', bgcolor: '#f8fafc' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <IconButton size="small" onClick={() => setProcZoom(prev => Math.min(prev + 20, 200))} sx={{ bgcolor: 'white', border: '1px solid #e2e8f0' }}>
                  <ZoomInIcon sx={{ fontSize: 16 }} />
                </IconButton>
                <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569' }}>
                  1 / 1
                </Typography>
                <IconButton size="small" onClick={() => setProcZoom(prev => Math.max(prev - 20, 60))} sx={{ bgcolor: 'white', border: '1px solid #e2e8f0' }}>
                  <ZoomOutIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton size="small" onClick={() => setProcZoom(100)} sx={{ bgcolor: 'white', border: '1px solid #e2e8f0', title: 'Reset zoom' }}>
                  <FullscreenIcon sx={{ fontSize: 16 }} />
                </IconButton>
                <IconButton size="small" sx={{ bgcolor: 'white', border: '1px solid #e2e8f0' }}>
                  <GetAppIcon sx={{ fontSize: 16 }} />
                </IconButton>
                <IconButton size="small" sx={{ bgcolor: 'white', border: '1px solid #e2e8f0' }}>
                  <PrintIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Box>
            </Box>

            {/* Image Viewport */}
            <Box sx={{ p: 2, flexGrow: 1, bgcolor: '#ffffff' }}>
              <Box 
                sx={{ 
                  width: '100%', 
                  height: '520px', 
                  overflow: 'auto', 
                  borderRadius: 2,
                  border: '1px solid #e2e8f0',
                  bgcolor: '#ffffff',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'flex-start'
                }}
                className="dark-scroll"
              >
                <img 
                  src={prescriptionImg} 
                  alt="Doctor Prescription Order" 
                  style={{ 
                    width: '100%', 
                    height: 'auto', 
                    transform: `scale(${procZoom / 100})`, 
                    transformOrigin: 'top center', 
                    transition: 'transform 0.2s ease-in-out',
                    objectFit: 'contain'
                  }} 
                />
              </Box>
            </Box>

            {/* Footer metadata info */}
            <Box sx={{ p: 2, borderTop: '1px solid #e2e8f0', bgcolor: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography sx={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>
                  File Info: <strong>JPG File</strong> (245 KB)
                </Typography>
                <Typography sx={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>
                  Uploaded: <strong>20 May 2025 10:30 AM</strong>
                </Typography>
              </Box>
              <IconButton size="small">
                <InfoIcon sx={{ fontSize: 16, color: '#94a3b8' }} />
              </IconButton>
            </Box>
          </Card>
        </Box>

        {/* Right side: Order Details & Processing */}
        <Box sx={{ width: { xs: '100%', md: '59%' }, minWidth: '360px' }}>
          <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 4, boxShadow: 'none', p: 3, display: 'flex', flexDirection: 'column', gap: 3.5 }}>
            {/* Header */}
            <Typography sx={{ fontWeight: 800, fontSize: '0.85rem', color: '#475569', textTransform: 'uppercase', letterSpacing: 0.5 }}>
              Order Details & Processing
            </Typography>

            {/* Row 1: Extracted details & Order ID fields */}
            <Grid container spacing={3}>
              {/* Left: Extracted metadata */}
              <Grid item xs={12} sm={6} sx={{ borderRight: { sm: '1px solid #e2e8f0' }, pr: { sm: 3 } }}>
                <Typography sx={{ fontWeight: 800, fontSize: '0.78rem', color: '#1e293b', mb: 2 }}>
                  Order Details (Extracted)
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
                    <Typography sx={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 600, flexShrink: 0 }}>Party Name</Typography>
                    <Typography sx={{ fontSize: '0.76rem', color: '#1e293b', fontWeight: 800, textAlign: 'right' }}>
                      {activeOrder.partyName}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
                    <Typography sx={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 600, flexShrink: 0 }}>Order Date</Typography>
                    <Typography sx={{ fontSize: '0.76rem', color: '#1e293b', fontWeight: 800, textAlign: 'right' }}>
                      {activeOrder.date} {activeOrder.time}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
                    <Typography sx={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 600, flexShrink: 0 }}>MR Name</Typography>
                    <Typography sx={{ fontSize: '0.76rem', color: '#1e293b', fontWeight: 800, textAlign: 'right' }}>
                      {activeOrder.mrName} ({activeOrder.mrCode || 'MR1258'})
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
                    <Typography sx={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 600, flexShrink: 0 }}>Remarks</Typography>
                    <Typography sx={{ fontSize: '0.76rem', color: '#94a3b8', fontWeight: 800, textAlign: 'right' }}>-</Typography>
                  </Box>
                </Box>
              </Grid>

              {/* Right: generated Order ID input row */}
              <Grid item xs={12} sm={6} sx={{ pl: { sm: 3 } }}>
                <Typography sx={{ fontWeight: 800, fontSize: '0.78rem', color: '#1e293b', mb: 2 }}>
                  Order ID
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mb: 1.5 }}>
                  <TextField 
                    size="small" 
                    value={procOrderIdPart1} 
                    onChange={(e) => setProcOrderIdPart1(e.target.value)} 
                    sx={{ width: '120px', '& .MuiOutlinedInput-root': { borderRadius: 2, fontSize: '0.8rem' } }} 
                  />
                  <Typography sx={{ color: '#94a3b8', fontWeight: 800 }}>/</Typography>
                  <TextField 
                    size="small" 
                    value={procOrderIdPart2} 
                    onChange={(e) => setProcOrderIdPart2(e.target.value)} 
                    sx={{ width: '100px', '& .MuiOutlinedInput-root': { borderRadius: 2, fontSize: '0.8rem' } }} 
                  />
                  <Typography sx={{ color: '#94a3b8', fontWeight: 800 }}>/</Typography>
                  <TextField 
                    size="small" 
                    value={procOrderIdPart3} 
                    onChange={(e) => setProcOrderIdPart3(e.target.value)} 
                    sx={{ width: '80px', '& .MuiOutlinedInput-root': { borderRadius: 2, fontSize: '0.8rem' } }} 
                  />
                  <IconButton 
                    size="small" 
                    onClick={() => {
                      setProcOrderIdPart1(activeOrder.id);
                      setProcOrderIdPart2('20-05-2026');
                    }}
                    sx={{ bgcolor: '#f1f5f9', color: '#64748b' }}
                  >
                    <RefreshIcon sx={{ fontSize: 14 }} />
                  </IconButton>
                </Box>
                <Typography sx={{ fontSize: '0.74rem', color: '#b71c1c', fontWeight: 800 }}>
                  Preview: {procOrderIdPart1 || '-'}/{procOrderIdPart2 || '-'}/{procOrderIdPart3 || '-'}
                </Typography>
              </Grid>
            </Grid>

            <Divider />

            {/* Row 2: Select Categories & Order Status */}
            <Grid container spacing={3}>
              {/* Left: Department checkboxes */}
              <Grid item xs={12} sm={7}>
                <Typography sx={{ fontWeight: 800, fontSize: '0.78rem', color: '#1e293b', mb: 1.5 }}>
                  Department Wise Category (Select Applicable)
                </Typography>
                <Grid container spacing={1}>
                  <Grid item xs={6}>
                    <FormControlLabel
                      control={<Checkbox size="small" checked={procCatM} onChange={(e) => setProcCatM(e.target.checked)} sx={{ color: '#cbd5e1', '&.Mui-checked': { color: '#d32f2f' } }} />}
                      label={<Typography sx={{ fontSize: '0.76rem', fontWeight: 700, color: '#475569' }}>M - MOTHER TINCTURE</Typography>}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <FormControlLabel
                      control={<Checkbox size="small" checked={procCatD} onChange={(e) => setProcCatD(e.target.checked)} sx={{ color: '#cbd5e1', '&.Mui-checked': { color: '#d32f2f' } }} />}
                      label={<Typography sx={{ fontSize: '0.76rem', fontWeight: 700, color: '#475569' }}>D - DILUTION</Typography>}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <FormControlLabel
                      control={<Checkbox size="small" checked={procCatB} onChange={(e) => setProcCatB(e.target.checked)} sx={{ color: '#cbd5e1', '&.Mui-checked': { color: '#d32f2f' } }} />}
                      label={<Typography sx={{ fontSize: '0.76rem', fontWeight: 700, color: '#475569' }}>B - BIOCHEMIC</Typography>}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <FormControlLabel
                      control={<Checkbox size="small" checked={procCatDD} onChange={(e) => setProcCatDD(e.target.checked)} sx={{ color: '#cbd5e1', '&.Mui-checked': { color: '#d32f2f' } }} />}
                      label={<Typography sx={{ fontSize: '0.76rem', fontWeight: 700, color: '#475569' }}>DD - 3 DILUTION</Typography>}
                    />
                  </Grid>
                </Grid>
              </Grid>

              {/* Right: Order Status */}
              <Grid item xs={12} sm={5} sx={{ borderLeft: { sm: '1px solid #e2e8f0' }, pl: { sm: 3 } }}>
                <Typography sx={{ fontWeight: 800, fontSize: '0.78rem', color: '#1e293b', mb: 1.5 }}>
                  Order Status
                </Typography>
                <RadioGroup 
                  value={procOrderStatus} 
                  onChange={(e) => setProcOrderStatus(e.target.value)}
                >
                  <FormControlLabel 
                    value="approve" 
                    control={<Radio size="small" sx={{ color: '#cbd5e1', '&.Mui-checked': { color: '#16a34a' } }} />} 
                    label={<Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: '#16a34a', display: 'flex', alignItems: 'center', gap: 0.5 }}><CheckCircleIcon sx={{ fontSize: 16 }} /> Approve Order</Typography>} 
                  />
                  <FormControlLabel 
                    value="reject" 
                    control={<Radio size="small" sx={{ color: '#cbd5e1', '&.Mui-checked': { color: '#dc2626' } }} />} 
                    label={<Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: '#dc2626', display: 'flex', alignItems: 'center', gap: 0.5 }}><CancelIcon sx={{ fontSize: 16 }} /> Reject Order</Typography>} 
                  />
                </RadioGroup>
              </Grid>
            </Grid>

            <Divider />

            {/* Row 3: Group Name - packing size item entry */}
            <Box>
              <Typography sx={{ fontWeight: 800, fontSize: '0.78rem', color: '#1e293b', mb: 2 }}>
                Group Name (Packing Size-wise Item Entry)
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2.5 }}>
                <Select 
                  displayEmpty 
                  size="small" 
                  value={procGroupSize}
                  onChange={(e) => setProcGroupSize(e.target.value)}
                  sx={{ borderRadius: 2.5, fontSize: '0.82rem', minWidth: '220px', textAlign: 'left' }}
                >
                  <MenuItem value="">Select Group / Packing Size</MenuItem>
                  <MenuItem value="30 ml">Mother Tincture - 30 ml</MenuItem>
                  <MenuItem value="100 ml">Dilution - 100 ml</MenuItem>
                  <MenuItem value="25 GM">Biochemic - 25 GM</MenuItem>
                  <MenuItem value="10 ml">3 Dilution - 10 ml</MenuItem>
                </Select>
                <Button 
                  variant="outlined" 
                  onClick={() => {
                    if (!procGroupSize) return;
                    const sizeMap = {
                      '30 ml': 'M',
                      '100 ml': 'D',
                      '25 GM': 'B',
                      '10 ml': 'DD'
                    };
                    const name = sizeMap[procGroupSize] || 'M';
                    const newGroup = {
                      id: Date.now(),
                      name: name,
                      size: procGroupSize,
                      count: 1
                    };
                    setProcGroups([...procGroups, newGroup]);
                    setProcGroupSize('');
                  }}
                  startIcon={<AddIcon />}
                  sx={{ borderColor: '#cbd5e1', color: '#475569', fontSize: '0.8rem', fontWeight: 700, borderRadius: 2.5, textTransform: 'none', px: 2, height: 38, '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' } }}
                >
                  Add Group
                </Button>
              </Box>

              <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 2.5 }}>
                <Table size="small">
                  <TableHead sx={{ bgcolor: '#f8fafc' }}>
                    <TableRow>
                      {['Group Name', 'Packing Size', 'Items Count', 'Action'].map(h => (
                        <TableCell key={h} align={h === 'Action' ? 'center' : 'left'} sx={{ color: '#475569', fontWeight: 800, fontSize: '0.74rem', py: 1 }}>{h}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {procGroups.map((g) => (
                      <TableRow key={g.id} sx={{ '&:last-child td': { border: 0 } }}>
                        <TableCell sx={{ fontWeight: 800, color: '#1e293b', py: 1 }}>{g.name}</TableCell>
                        <TableCell sx={{ fontWeight: 600, color: '#475569', py: 1 }}>{g.size}</TableCell>
                        <TableCell sx={{ py: 1 }}>
                          <TextField 
                            size="small" 
                            type="number" 
                            value={g.count} 
                            onChange={(e) => {
                              const updatedVal = Math.max(1, parseInt(e.target.value) || 1);
                              setProcGroups(procGroups.map(item => item.id === g.id ? { ...item, count: updatedVal } : item));
                            }}
                            sx={{ width: '70px', '& .MuiOutlinedInput-root': { borderRadius: 1.5, fontSize: '0.78rem', height: '28px' } }} 
                          />
                        </TableCell>
                        <TableCell align="center" sx={{ py: 1 }}>
                          <IconButton 
                            size="small" 
                            onClick={() => setProcGroups(procGroups.filter(item => item.id !== g.id))}
                            sx={{ color: '#dc2626', '&:hover': { bgcolor: 'rgba(220,38,38,0.06)' } }}
                          >
                            <DeleteIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                    {procGroups.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={4} align="center" sx={{ py: 2, color: '#94a3b8', fontSize: '0.74rem' }}>
                          No groups added. Select size and click Add Group.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>

            <Divider />

            {/* Row 4: Rejection Cause (Required if Rejected) */}
            <Box>
              <Typography sx={{ fontWeight: 800, fontSize: '0.78rem', color: '#1e293b', mb: 1, display: 'flex', justifyContent: 'space-between' }}>
                <span>Rejection Cause <span style={{ color: '#94a3b8', fontSize: '0.7rem', fontWeight: 500 }}>(Required if Rejected)</span></span>
                <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 500 }}>{procRejectionCause.length}/250</span>
              </Typography>
              <TextField
                multiline
                rows={2}
                fullWidth
                disabled={procOrderStatus === 'approve'}
                value={procRejectionCause}
                onChange={(e) => setProcRejectionCause(e.target.value.slice(0, 250))}
                placeholder="Enter rejection cause..."
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5, fontSize: '0.8rem' } }}
              />
            </Box>

            {/* Row 5: Additional Remarks */}
            <Box>
              <Typography sx={{ fontWeight: 800, fontSize: '0.78rem', color: '#1e293b', mb: 1, display: 'flex', justifyContent: 'space-between' }}>
                <span>Additional Remarks <span style={{ color: '#94a3b8', fontSize: '0.7rem', fontWeight: 500 }}>(Optional)</span></span>
                <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 500 }}>{procRemarks.length}/250</span>
              </Typography>
              <TextField
                multiline
                rows={2}
                fullWidth
                value={procRemarks}
                onChange={(e) => setProcRemarks(e.target.value.slice(0, 250))}
                placeholder="Enter remarks if any..."
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5, fontSize: '0.8rem' } }}
              />
            </Box>

            {/* Footer Actions buttons */}
            <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
              <Button
                variant="contained"
                fullWidth
                onClick={() => {
                  setOrders(orders.map(o => o.id === activeOrder.id ? { ...o, status: 'Approved', deptCategory: procOrderIdPart3, totalGroups: procGroups.length } : o));
                  onBack();
                }}
                startIcon={<CheckCircleIcon />}
                sx={{ bgcolor: '#16a34a', color: 'white', textTransform: 'none', fontWeight: 800, fontSize: '0.85rem', height: 42, borderRadius: 2.5, boxShadow: 'none', '&:hover': { bgcolor: '#117b37', boxShadow: 'none' } }}
              >
                Approve Order
              </Button>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => {
                  if (procOrderStatus !== 'reject') {
                    setProcOrderStatus('reject');
                    return;
                  }
                  if (!procRejectionCause.trim()) {
                    alert('Please enter rejection cause to reject the order.');
                    return;
                  }
                  setOrders(orders.map(o => o.id === activeOrder.id ? { ...o, status: 'Cancelled' } : o));
                  onBack();
                }}
                startIcon={<CancelIcon />}
                sx={{ borderColor: '#dc2626', color: '#dc2626', textTransform: 'none', fontWeight: 700, fontSize: '0.85rem', height: 42, borderRadius: 2.5, '&:hover': { borderColor: '#b91c1c', bgcolor: 'rgba(220,38,38,0.04)' } }}
              >
                Reject Order
              </Button>
            </Box>

            <Typography sx={{ fontSize: '0.7rem', color: '#94a3b8', textAlign: 'left', fontWeight: 500, fontStyle: 'italic' }}>
              Note: After approving the order, the Order ID will be generated and order status will be updated. You can then print the order.
            </Typography>
          </Card>
        </Box>
      </Box>
    </Box>
  );
};

export default OrderProcessing;

import React, { useState, useRef, useEffect } from 'react';
import { API_BASE_URL } from '../config';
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
  InputAdornment
} from '@mui/material';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import SaveIcon from '@mui/icons-material/Save';
import CloseIcon from '@mui/icons-material/Close';
import DescriptionIcon from '@mui/icons-material/Description';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';

import CustomNotification from '../components/CustomNotification';

const Payments = ({ partyDetails, setActiveTab, mrName, mrCode, redirectTab }) => {
  const [attachedFile, setAttachedFile] = useState(null);
  const [docType, setDocType] = useState('Payment Receipt');
  const [bankName, setBankName] = useState('');
  const [bankList, setBankList] = useState([]);
  const [amount, setAmount] = useState('');
  const [refNo, setRefNo] = useState('');
  const [notes, setNotes] = useState('');
  const [notification, setNotification] = useState({ open: false, title: '', message: '', type: 'success', onClose: null });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  useEffect(() => {
    const fetchBanks = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/banks`);
        if (response.ok) {
          const data = await response.json();
          setBankList(data.filter(b => b.status === 'Active'));
        }
      } catch (error) {
        console.error('Error fetching Banks:', error);
      }
    };
    fetchBanks();
  }, []);

  const handleCloseNotification = () => {
    setNotification(prev => ({ ...prev, open: false }));
    if (notification.onClose) {
      notification.onClose();
    }
  };

  const handleFileAttach = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const fileSizeKB = Math.round(file.size / 1024);
      const isImg = file.type.startsWith('image/');
      
      if (isImg) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const img = new Image();
          img.src = event.target.result;
          img.onload = () => {
            const canvas = document.createElement('canvas');
            const MAX_WIDTH = 1024;
            const MAX_HEIGHT = 1024;
            let width = img.width;
            let height = img.height;

            if (width > height) {
              if (width > MAX_WIDTH) {
                height *= MAX_WIDTH / width;
                width = MAX_WIDTH;
              }
            } else {
              if (height > MAX_HEIGHT) {
                width *= MAX_HEIGHT / height;
                height = MAX_HEIGHT;
              }
            }

            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);

            const compressedBase64 = canvas.toDataURL('image/jpeg', 0.6);
            
            // Calculate size of base64 in KB
            const stringLength = compressedBase64.length - 'data:image/jpeg;base64,'.length;
            const sizeInBytes = 4 * Math.ceil(stringLength / 3) * 0.5624896;
            const compressedSizeKB = Math.round(sizeInBytes / 1024);

            setAttachedFile({
              name: file.name,
              size: `${compressedSizeKB} KB (Compressed)`,
              base64: compressedBase64
            });
          };
        };
        reader.readAsDataURL(file);
      } else {
        const reader = new FileReader();
        reader.onloadend = () => {
          setAttachedFile({
            name: file.name,
            size: fileSizeKB > 1024 ? `${(fileSizeKB / 1024).toFixed(1)} MB` : `${fileSizeKB} KB`,
            base64: reader.result
          });
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleSaveSubmission = async () => {
    if (!attachedFile && docType !== 'Cash') {
      setNotification({
        open: true,
        title: 'Document Required',
        message: 'Please attach or upload a payment receipt photo/document first to proceed.',
        type: 'warning',
        onClose: null
      });
      return;
    }

    if (docType !== 'Cash' && !bankName) {
      setNotification({
        open: true,
        title: 'Bank Required',
        message: 'Please select a bank name to proceed.',
        type: 'warning',
        onClose: null
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        partyId: partyDetails?.id || 1,
        partyName: partyDetails?.name || 'SELECT A PARTY',
        partyCode: partyDetails?.code || 'N/A',
        mrName: mrName || 'RAHUL',
        mrCode: mrCode || 'rahuldasss',
        docType,
        bankName: docType === 'Cash' ? '' : bankName,
        amount: amount || null,
        refNo: refNo || '',
        notes: notes || '',
        photoUrl: attachedFile?.base64 || '',
        status: 'Pending'
      };

      const response = await fetch(`${API_BASE_URL}/api/payments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const data = await response.json();
        setNotification({
          open: true,
          title: 'Receipt Submitted!',
          message: `Congratulations! Your payment receipt (${data.paymentNo || ''}) has been successfully submitted to SCD Research Laboratory for verification.`,
          type: 'success',
          onClose: () => setActiveTab(redirectTab || 'dashboard')
        });
      } else {
        const errData = await response.json();
        setNotification({
          open: true,
          title: 'Submission Failed',
          message: errData.message || 'Server error. Failed to save payment submission.',
          type: 'error',
          onClose: null
        });
      }
    } catch (err) {
      setNotification({
        open: true,
        title: 'Submission Error',
        message: 'Unable to connect to backend server. Please check connection and try again.',
        type: 'error',
        onClose: null
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box>
      
      {/* Breadcrumb / Back Navigation */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3.5, textAlign: 'left' }}>
        <Button
          variant="text"
          startIcon={<ArrowBackIcon />}
          onClick={() => setActiveTab('dashboard')}
          sx={{ 
            color: '#d32f2f', 
            textTransform: 'none', 
            fontWeight: 800,
            fontSize: '0.88rem',
            '&:hover': { bgcolor: 'rgba(211,47,47,0.04)' }
          }}
        >
          Back
        </Button>
        <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: 700 }}>
          Payments &gt; Add Payment Receipt
        </Typography>
      </Box>

      {/* Selected Party Banner */}
      <Card sx={{ 
        background: 'linear-gradient(135deg, #6b21a8 0%, #8b5cf6 100%)', 
        color: 'white', 
        borderRadius: 3.5, 
        mb: 4,
        boxShadow: '0 6px 20px rgba(107, 33, 168, 0.15)',
        position: 'relative',
        textAlign: 'left'
      }}>
        <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'center' }, gap: 2.5 }}>
            
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: 1, opacity: 0.8, fontWeight: 700, fontSize: '0.72rem' }}>
                Payment Party Information
              </Typography>
              
              <Grid container spacing={{ xs: 2, md: 4 }} sx={{ mt: 0.5 }}>
                <Grid item xs={12} sm={4}>
                  <Typography variant="caption" sx={{ opacity: 0.7, fontSize: '0.72rem', display: 'block' }}>
                    Party Name
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, mt: 0.3 }}>
                    {partyDetails?.name || 'SELECT A PARTY'}
                  </Typography>
                  <Typography variant="caption" sx={{ bgcolor: 'rgba(255,255,255,0.15)', px: 1, py: 0.2, borderRadius: 0.8, mt: 0.5, display: 'inline-block', fontSize: '0.68rem', fontWeight: 700 }}>
                    {partyDetails?.code || 'N/A'}
                  </Typography>
                </Grid>

                <Grid item xs={12} sm={5}>
                  <Typography variant="caption" sx={{ opacity: 0.7, fontSize: '0.72rem', display: 'block' }}>
                    Address
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.3, lineHeight: 1.4 }}>
                    {partyDetails?.address || 'N/A'}
                  </Typography>
                </Grid>

                <Grid item xs={12} sm={3}>
                  <Typography variant="caption" sx={{ opacity: 0.7, fontSize: '0.72rem', display: 'block' }}>
                    Area
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 800, mt: 0.3 }}>
                    {partyDetails?.area || 'N/A'}
                  </Typography>
                </Grid>
              </Grid>
            </Box>

            {/* Change Party Button */}
            <Button 
              variant="outlined" 
              onClick={() => setActiveTab('party_list')}
              sx={{ 
                color: 'white', 
                borderColor: 'rgba(255,255,255,0.4)', 
                fontWeight: 800,
                fontSize: '0.8rem',
                textTransform: 'none',
                borderRadius: 2,
                px: 2.5,
                py: 1,
                '&:hover': {
                  borderColor: 'white',
                  bgcolor: 'rgba(255,255,255,0.08)'
                }
              }}
            >
              Change Party
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Main Form container Card */}
      <Card sx={{ borderRadius: 4, border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.02)', bgcolor: '#ffffff' }}>
        <CardContent sx={{ p: { xs: 2.5, md: 4.5 } }}>
          
          {/* Header block with red Icon */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4, borderBottom: '1px solid #f1f5f9', pb: 2.5, textAlign: 'left' }}>
            <Box sx={{ bgcolor: 'rgba(211, 47, 47, 0.08)', color: '#d32f2f', p: 1.5, borderRadius: 2.5 }}>
              <ReceiptLongIcon sx={{ fontSize: 28 }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e293b', fontSize: '1.25rem', letterSpacing: -0.2 }}>
                Add Payment Receipt
              </Typography>
              <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600, fontSize: '0.78rem' }}>
                Upload payment receipt and add payment details
              </Typography>
            </Box>
          </Box>

          <Box sx={{ textAlign: 'left' }}>
            
            {/* SECTION A: Document Photo */}
            <Typography variant="caption" sx={{ fontWeight: 800, color: '#475569', mb: 1, display: 'block', textTransform: 'uppercase', letterSpacing: 0.5 }}>
              Document Photo {docType !== 'Cash' ? <span style={{ color: '#ef4444' }}>*</span> : '(Optional)'}
            </Typography>

            {/* Photo buttons grid */}
            <Grid container spacing={3} sx={{ mb: 3.5 }}>
              <Grid item xs={12} md={7}>
                <Box sx={{ display: 'flex', gap: 2.2, flexDirection: { xs: 'column', sm: 'row' }, width: '100%' }}>
                  {/* Take Photo Box */}
                  <Box 
                    onClick={() => cameraInputRef.current?.click()}
                    sx={{
                      display: { xs: 'block', md: 'none' },
                      flex: 1,
                      width: '100%',
                      border: '2px dashed #fca5a5',
                      borderRadius: 3.5,
                      p: 3,
                      textAlign: 'center',
                      cursor: 'pointer',
                      bgcolor: '#fff8f8',
                      transition: 'all 0.25s ease',
                      '&:hover': {
                        borderColor: '#d32f2f',
                        bgcolor: '#fef2f2'
                      }
                    }}
                  >
                    <CameraAltIcon sx={{ fontSize: 32, color: '#d32f2f', mb: 1.2 }} />
                    <Typography variant="body2" sx={{ fontWeight: 800, color: '#d32f2f', fontSize: '0.85rem' }}>
                      Take Photo
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#718096', mt: 0.5, display: 'block', fontSize: '0.72rem' }}>
                      Capture receipt using camera
                    </Typography>
                  </Box>

                  {/* Choose Gallery Box */}
                  <Box 
                    onClick={() => fileInputRef.current?.click()}
                    sx={{
                      flex: 1,
                      width: '100%',
                      border: '2px dashed #fca5a5',
                      borderRadius: 3.5,
                      p: 3,
                      textAlign: 'center',
                      cursor: 'pointer',
                      bgcolor: '#fff8f8',
                      transition: 'all 0.25s ease',
                      '&:hover': {
                        borderColor: '#d32f2f',
                        bgcolor: '#fef2f2'
                      }
                    }}
                  >
                    <PhotoLibraryIcon sx={{ fontSize: 32, color: '#d32f2f', mb: 1.2 }} />
                    <Typography variant="body2" sx={{ fontWeight: 800, color: '#d32f2f', fontSize: '0.85rem' }}>
                      Choose from Gallery
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#718096', mt: 0.5, display: 'block', fontSize: '0.72rem' }}>
                      Select image from your device
                    </Typography>
                  </Box>
                </Box>

                {/* Hidden Native File Inputs */}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  style={{ display: 'none' }} 
                  accept="image/*,application/pdf"
                  onChange={handleFileAttach}
                />
                <input 
                  type="file" 
                  ref={cameraInputRef} 
                  style={{ display: 'none' }} 
                  accept="image/*"
                  capture="environment"
                  onChange={handleFileAttach}
                />
              </Grid>

              {/* Attached file Card */}
              {attachedFile && (
                <Grid item xs={12} md={5}>
                  <Box sx={{
                    width: '100%',
                    border: '1px solid #e2e8f0',
                    borderRadius: 3.5,
                    p: 2.2,
                    bgcolor: '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    height: '100%'
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.8 }}>
                      <Box sx={{ bgcolor: 'rgba(211, 47, 47, 0.08)', p: 1.2, borderRadius: 2, color: '#d32f2f' }}>
                        <DescriptionIcon sx={{ fontSize: 26 }} />
                      </Box>
                      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                        <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 700, fontSize: '0.65rem', textTransform: 'uppercase' }}>
                          Attached File
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: '#1e293b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', mt: 0.2 }}>
                          {attachedFile.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mt: 0.2 }}>
                          {attachedFile.size}
                        </Typography>
                      </Box>
                      
                      <IconButton 
                        onClick={() => setAttachedFile(null)}
                        sx={{ color: '#94a3b8', '&:hover': { color: '#ef4444' } }}
                      >
                        <CloseIcon sx={{ fontSize: 20 }} />
                      </IconButton>
                    </Box>

                    <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '0.68rem', mt: 1.5, display: 'block', borderTop: '1px solid #f1f5f9', pt: 1 }}>
                      Allowed formats: JPG, PNG, PDF | Max size: 5MB
                    </Typography>
                  </Box>
                </Grid>
              )}
            </Grid>

            {/* SECTION B: Document Type Selection */}
            <Box sx={{ mb: 3.5 }}>
              <Typography variant="caption" sx={{ fontWeight: 800, color: '#475569', mb: 1, display: 'block', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                Document Type <span style={{ color: '#ef4444' }}>*</span>
              </Typography>
              <Select
                value={docType}
                onChange={(e) => setDocType(e.target.value)}
                fullWidth
                size="medium"
                sx={{ 
                  borderRadius: 3, 
                  fontSize: '0.9rem',
                  bgcolor: '#f8fafc',
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: '#cbd5e1' }
                }}
              >
                <MenuItem value="Payment Receipt">Payment Receipt</MenuItem>
                <MenuItem value="Cheque Photo">Cheque Photo</MenuItem>
                <MenuItem value="Bank Deposit Slip">Bank Deposit Slip</MenuItem>
                <MenuItem value="UPI Screenshot">UPI Screenshot</MenuItem>
                <MenuItem value="Cash">Cash</MenuItem>
              </Select>
            </Box>

            {/* SECTION B2: Bank Name Selection */}
            {docType !== 'Cash' && (
              <Box sx={{ mb: 3.5 }}>
                <Typography variant="caption" sx={{ fontWeight: 800, color: '#475569', mb: 1, display: 'block', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  Bank Name <span style={{ color: '#ef4444' }}>*</span>
                </Typography>
                <Select
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  displayEmpty
                  fullWidth
                  size="medium"
                  sx={{ 
                    borderRadius: 3, 
                    fontSize: '0.9rem',
                    bgcolor: '#f8fafc',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: '#cbd5e1' }
                  }}
                >
                  <MenuItem value="" disabled>
                    {bankList.length === 0 ? 'No banks available' : 'Select Bank'}
                  </MenuItem>
                  {bankList.map(bank => (
                    <MenuItem key={bank.id} value={bank.name}>{bank.name}</MenuItem>
                  ))}
                </Select>
              </Box>
            )}

            {/* SECTION C: Amount & Ref No (Side by side on desktop, stacked on mobile) */}
            <Grid container spacing={3.5} sx={{ mb: 3.5 }}>
              {/* Amount */}
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" sx={{ fontWeight: 800, color: '#475569', mb: 1, display: 'block', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  Amount (Optional)
                </Typography>
                <TextField
                  placeholder="₹ 0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  fullWidth
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      fontSize: '0.9rem',
                      bgcolor: '#f8fafc',
                      '& fieldset': { borderColor: '#cbd5e1' }
                    }
                  }}
                />
              </Grid>

              {/* Ref Number */}
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" sx={{ fontWeight: 800, color: '#475569', mb: 1, display: 'block', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  Ref # (Optional)
                </Typography>
                <TextField
                  placeholder={
                    docType === 'Cash' ? 'Receipt/Memo #' :
                    docType === 'Cheque Photo' ? 'Cheque #' :
                    docType === 'UPI Screenshot' ? 'UPI Transaction ID' :
                    docType === 'Bank Deposit Slip' ? 'Slip Number / Ref #' :
                    'Transaction ID / Ref #'
                  }
                  value={refNo}
                  onChange={(e) => setRefNo(e.target.value)}
                  fullWidth
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      fontSize: '0.9rem',
                      bgcolor: '#f8fafc',
                      '& fieldset': { borderColor: '#cbd5e1' }
                    }
                  }}
                />
              </Grid>
            </Grid>

            {/* SECTION D: Notes */}
            <Box sx={{ mb: 4.5 }}>
              <Typography variant="caption" sx={{ fontWeight: 800, color: '#475569', mb: 1, display: 'block', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                Notes
              </Typography>
              <Box sx={{ position: 'relative' }}>
                <TextField
                  multiline
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value.slice(0, 500))}
                  placeholder="Add any additional details here..."
                  fullWidth
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3.5,
                      fontSize: '0.9rem',
                      bgcolor: '#f8fafc',
                      '& fieldset': { borderColor: '#cbd5e1' }
                    }
                  }}
                />
                <Typography variant="caption" sx={{ position: 'absolute', bottom: 12, right: 16, color: '#94a3b8', fontWeight: 600 }}>
                  {notes.length} / 500
                </Typography>
              </Box>
            </Box>

            {/* SECTION E: Save Submission Button */}
            <Button
              fullWidth
              variant="contained"
              onClick={handleSaveSubmission}
              startIcon={<SaveIcon />}
              sx={{
                bgcolor: '#d32f2f',
                color: 'white',
                fontWeight: 800,
                textTransform: 'none',
                borderRadius: 3,
                py: 1.5,
                boxShadow: '0 4px 12px rgba(211, 47, 47, 0.15)',
                '&:hover': {
                  bgcolor: '#b71c1c',
                  boxShadow: '0 6px 16px rgba(211, 47, 47, 0.25)'
                }
              }}
            >
              Save Submission
            </Button>

          </Box>

        </CardContent>
      </Card>

      {/* Center Alert Notification Modal */}
      <CustomNotification 
        open={notification.open}
        onClose={handleCloseNotification}
        title={notification.title}
        message={notification.message}
        type={notification.type}
      />

    </Box>
  );
};

export default Payments;

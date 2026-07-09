import React, { useState, useRef } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Select,
  MenuItem,
  TextField
} from '@mui/material';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import SendIcon from '@mui/icons-material/Send';
import SaveIcon from '@mui/icons-material/Save';
import CloseIcon from '@mui/icons-material/Close';
import DescriptionIcon from '@mui/icons-material/Description';
import CustomNotification from '../components/CustomNotification';

const PlaceOrder = ({ partyDetails, setActiveTab, backTab = 'party_list' }) => {
  const [attachedFile, setAttachedFile] = useState({ name: 'order_photo_28052025.jpg', size: '245 KB' });
  const [notification, setNotification] = useState({ open: false, title: '', message: '', type: 'success', onClose: null });

  const handleCloseNotification = () => {
    setNotification(prev => ({ ...prev, open: false }));
    if (notification.onClose) {
      notification.onClose();
    }
  };
  
  // Dynamic rows: Initialize with 5 rows
  const [orderRows, setOrderRows] = useState([
    { id: 1, item: '', bio: '', dilution: '', mt: '', packing: '', quantity: 0 },
    { id: 2, item: '', bio: '', dilution: '', mt: '', packing: '', quantity: 0 },
    { id: 3, item: '', bio: '', dilution: '', mt: '', packing: '', quantity: 0 },
    { id: 4, item: '', bio: '', dilution: '', mt: '', packing: '', quantity: 0 },
    { id: 5, item: '', bio: '', dilution: '', mt: '', packing: '', quantity: 0 },
  ]);
  const [remarks, setRemarks] = useState('');
  
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  // Form helper actions
  const handleAddRow = () => {
    const newId = orderRows.length > 0 ? Math.max(...orderRows.map(r => r.id)) + 1 : 1;
    setOrderRows([...orderRows, { id: newId, item: '', bio: '', dilution: '', mt: '', packing: '', quantity: 0 }]);
  };

  const handleDeleteRow = (id) => {
    setOrderRows(orderRows.filter(row => row.id !== id));
  };

  const handleUpdateRowField = (id, field, value) => {
    setOrderRows(orderRows.map(row => {
      if (row.id === id) {
        return { ...row, [field]: value };
      }
      return row;
    }));
  };

  const handleFileAttach = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const fileSizeKB = Math.round(file.size / 1024);
      setAttachedFile({
        name: file.name,
        size: fileSizeKB > 1024 ? `${(fileSizeKB / 1024).toFixed(1)} MB` : `${fileSizeKB} KB`
      });
    }
  };

  return (
    <Box>
      
      {/* Breadcrumb Navigation */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3, fontSize: '0.78rem', color: '#64748b', fontWeight: 700, textAlign: 'left' }}>
        <span style={{ cursor: 'pointer' }} onClick={() => setActiveTab(backTab)}>Home</span>
        <span>&gt;</span>
        <span style={{ cursor: 'pointer' }} onClick={() => setActiveTab(backTab)}>Orders</span>
        <span>&gt;</span>
        <span style={{ color: '#d32f2f' }}>Place New Order</span>
      </Box>

      {/* SECTION A: ORDER INFORMATION (Red Box) */}
      <Card sx={{ 
        bgcolor: '#b71c1c', 
        color: 'white', 
        borderRadius: 3.5, 
        mb: 4,
        boxShadow: '0 6px 20px rgba(183, 28, 28, 0.15)',
        position: 'relative'
      }}>
        <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'center' }, gap: 2.5 }}>
            
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, textAlign: 'left' }}>
              <Typography variant="caption" sx={{ textTransform: 'uppercase', letterSpacing: 1, opacity: 0.8, fontWeight: 700, fontSize: '0.72rem' }}>
                Order Information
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
                borderColor: 'rgba(255,255,255,0.3)',
                textTransform: 'none',
                fontWeight: 700,
                px: 2.5,
                py: 1,
                borderRadius: 2,
                alignSelf: { xs: 'stretch', md: 'auto' },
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

      {/* SECTION B: ADD ORDER PHOTO */}
      <Box sx={{ mb: 4.5, textAlign: 'left' }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#1e293b', mb: 2, fontSize: '0.88rem', letterSpacing: 0.2 }}>
          ADD ORDER PHOTO (Optional)
        </Typography>

        <Grid container spacing={3}>
          
          {/* Photo Actions Row */}
          <Grid item xs={12} md={7}>
            <Box sx={{ display: 'flex', gap: 2.2, flexDirection: { xs: 'column', sm: 'row' }, width: '100%' }}>
              {/* Take Photo Box */}
              <Box 
                onClick={() => cameraInputRef.current?.click()}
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
                <CameraAltIcon sx={{ fontSize: 32, color: '#d32f2f', mb: 1.2 }} />
                <Typography variant="body2" sx={{ fontWeight: 800, color: '#d32f2f', fontSize: '0.85rem' }}>
                  Take Photo
                </Typography>
                <Typography variant="caption" sx={{ color: '#718096', mt: 0.5, display: 'block', fontSize: '0.72rem' }}>
                  Capture using camera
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
                  Select image from device
                </Typography>
              </Box>
            </Box>

            {/* Hidden Native File Input */}
            <input 
              type="file" 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
              accept="image/*,application/pdf"
              onChange={handleFileAttach}
            />

            {/* Hidden Camera File Input */}
            <input 
              type="file" 
              ref={cameraInputRef} 
              style={{ display: 'none' }} 
              accept="image/*"
              capture="environment"
              onChange={handleFileAttach}
            />
          </Grid>

          {/* Attached File display box */}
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
                      Attached File (Optional)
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
                  Allowed: JPG, PNG, PDF | Max size: 5MB
                </Typography>
              </Box>
            </Grid>
          )}

        </Grid>
      </Box>

      {/* SECTION C: DILUTION / MOTHER TINCTURE / BIO TABLE */}
      <Box sx={{ mb: 4.5, textAlign: 'left' }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#1e293b', mb: 2, fontSize: '0.88rem', letterSpacing: 0.2 }}>
          ADD DILUTION / MOTHER TINCTURE / BIO
        </Typography>

        {/* Desktop View: Standard spreadsheet table */}
        <TableContainer component={Paper} sx={{ display: { xs: 'none', md: 'block' }, borderRadius: 3.5, border: '1px solid #e2e8f0', boxShadow: 'none', overflowX: 'auto', width: '100%' }}>
          <Table sx={{ minWidth: 800 }} aria-label="dilution table">
            <TableHead sx={{ bgcolor: '#fff5f5' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 800, color: '#b71c1c', fontSize: '0.8rem', width: '70px', py: 1.8 }}>Sl. No.</TableCell>
                <TableCell sx={{ fontWeight: 800, color: '#b71c1c', fontSize: '0.8rem', width: '280px', py: 1.8 }}>Item</TableCell>
                <TableCell sx={{ fontWeight: 800, color: '#b71c1c', fontSize: '0.8rem', width: '120px', py: 1.8 }}>Bio</TableCell>
                <TableCell sx={{ fontWeight: 800, color: '#b71c1c', fontSize: '0.8rem', width: '140px', py: 1.8 }}>Dilution</TableCell>
                <TableCell sx={{ fontWeight: 800, color: '#b71c1c', fontSize: '0.8rem', width: '110px', py: 1.8 }}>MT</TableCell>
                <TableCell sx={{ fontWeight: 800, color: '#b71c1c', fontSize: '0.8rem', width: '130px', py: 1.8 }}>Packing Size</TableCell>
                <TableCell sx={{ fontWeight: 800, color: '#b71c1c', fontSize: '0.8rem', width: '110px', py: 1.8 }}>Quantity</TableCell>
                <TableCell sx={{ fontWeight: 800, color: '#b71c1c', fontSize: '0.8rem', width: '60px', py: 1.8, textAlign: 'center' }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orderRows.map((row, index) => (
                <TableRow key={row.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                  
                  {/* Sl. No. */}
                  <TableCell sx={{ fontWeight: 700, color: '#4a5568', py: 1.5 }}>
                    {index + 1}
                  </TableCell>

                  {/* Item Dropdown */}
                  <TableCell sx={{ py: 1.5 }}>
                    <Select
                      value={row.item}
                      onChange={(e) => handleUpdateRowField(row.id, 'item', e.target.value)}
                      displayEmpty
                      fullWidth
                      size="small"
                      sx={{ borderRadius: 2, fontSize: '0.85rem' }}
                    >
                      <MenuItem value="">Select Item</MenuItem>
                      <MenuItem value="Arnica Montana">Arnica Montana</MenuItem>
                      <MenuItem value="Aconitum Napellus">Aconitum Napellus</MenuItem>
                      <MenuItem value="Belladonna">Belladonna</MenuItem>
                      <MenuItem value="Bryonia Alba">Bryonia Alba</MenuItem>
                      <MenuItem value="Nux Vomica">Nux Vomica</MenuItem>
                      <MenuItem value="Pulsatilla">Pulsatilla</MenuItem>
                    </Select>
                  </TableCell>

                  {/* Bio Dropdown */}
                  <TableCell sx={{ py: 1.5 }}>
                    <Select
                      value={row.bio}
                      onChange={(e) => handleUpdateRowField(row.id, 'bio', e.target.value)}
                      displayEmpty
                      fullWidth
                      size="small"
                      sx={{ borderRadius: 2, fontSize: '0.85rem' }}
                    >
                      <MenuItem value="">Select</MenuItem>
                      <MenuItem value="Bio 1">Bio 1</MenuItem>
                      <MenuItem value="Bio 2">Bio 2</MenuItem>
                    </Select>
                  </TableCell>

                  {/* Dilution input */}
                  <TableCell sx={{ py: 1.5 }}>
                    <TextField
                      value={row.dilution}
                      onChange={(e) => handleUpdateRowField(row.id, 'dilution', e.target.value)}
                      placeholder="e.g. 30C"
                      size="small"
                      fullWidth
                      inputProps={{ style: { fontSize: '0.85rem', padding: '8px 10px' } }}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                    />
                  </TableCell>

                  {/* MT Dropdown */}
                  <TableCell sx={{ py: 1.5 }}>
                    <Select
                      value={row.mt}
                      onChange={(e) => handleUpdateRowField(row.id, 'mt', e.target.value)}
                      displayEmpty
                      fullWidth
                      size="small"
                      sx={{ borderRadius: 2, fontSize: '0.85rem' }}
                    >
                      <MenuItem value="">Select</MenuItem>
                      <MenuItem value="Q">Q</MenuItem>
                      <MenuItem value="Other">Other</MenuItem>
                    </Select>
                  </TableCell>

                  {/* Packing Size Dropdown */}
                  <TableCell sx={{ py: 1.5 }}>
                    <Select
                      value={row.packing}
                      onChange={(e) => handleUpdateRowField(row.id, 'packing', e.target.value)}
                      displayEmpty
                      fullWidth
                      size="small"
                      sx={{ borderRadius: 2, fontSize: '0.85rem' }}
                    >
                      <MenuItem value="">Select Size</MenuItem>
                      <MenuItem value="30ml">30 ml</MenuItem>
                      <MenuItem value="100ml">100 ml</MenuItem>
                      <MenuItem value="450ml">450 ml</MenuItem>
                    </Select>
                  </TableCell>

                  {/* Quantity Counter */}
                  <TableCell sx={{ py: 1.5 }}>
                    <TextField
                      type="number"
                      value={row.quantity}
                      onChange={(e) => handleUpdateRowField(row.id, 'quantity', Math.max(0, parseInt(e.target.value) || 0))}
                      size="small"
                      fullWidth
                      inputProps={{ min: 0, style: { fontSize: '0.85rem', textAlign: 'center', padding: '8px 5px' } }}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                    />
                  </TableCell>

                  {/* Delete row action */}
                  <TableCell sx={{ py: 1.5, textAlign: 'center' }}>
                    <IconButton 
                      onClick={() => handleDeleteRow(row.id)}
                      disabled={orderRows.length === 1}
                      sx={{ color: '#94a3b8', '&:hover': { color: '#ef4444' } }}
                    >
                      <DeleteIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                  </TableCell>

                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Mobile View: Stacked input cards for mobile screens */}
        <Box sx={{ display: { xs: 'block', md: 'none' } }}>
          {orderRows.map((row, index) => (
            <Card 
              key={row.id} 
              variant="outlined" 
              sx={{ 
                mb: 2.5, 
                borderRadius: 3.5, 
                borderColor: '#e2e8f0', 
                bgcolor: '#ffffff', 
                boxShadow: '0 2px 5px rgba(0,0,0,0.01)',
                p: 2.2 
              }}
            >
              {/* Item Card Header */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, borderBottom: '1px solid #f1f5f9', pb: 1.2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#b71c1c' }}>
                  Sl. No. {index + 1}
                </Typography>
                <IconButton 
                  onClick={() => handleDeleteRow(row.id)}
                  disabled={orderRows.length === 1}
                  sx={{ color: '#94a3b8', '&:hover': { color: '#ef4444' } }}
                  size="small"
                >
                  <DeleteIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </Box>

              {/* Form fields grid for mobile */}
              <Grid container spacing={2}>
                {/* Item Select */}
                <Grid item xs={12}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#475569', mb: 0.8, display: 'block' }}>
                    Item
                  </Typography>
                  <Select
                    value={row.item}
                    onChange={(e) => handleUpdateRowField(row.id, 'item', e.target.value)}
                    displayEmpty
                    fullWidth
                    size="small"
                    sx={{ borderRadius: 2, fontSize: '0.85rem' }}
                  >
                    <MenuItem value="">Select Item</MenuItem>
                    <MenuItem value="Arnica Montana">Arnica Montana</MenuItem>
                    <MenuItem value="Aconitum Napellus">Aconitum Napellus</MenuItem>
                    <MenuItem value="Belladonna">Belladonna</MenuItem>
                    <MenuItem value="Bryonia Alba">Bryonia Alba</MenuItem>
                    <MenuItem value="Nux Vomica">Nux Vomica</MenuItem>
                    <MenuItem value="Pulsatilla">Pulsatilla</MenuItem>
                  </Select>
                </Grid>

                {/* Bio Select */}
                <Grid item xs={6}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#475569', mb: 0.8, display: 'block' }}>
                    Bio
                  </Typography>
                  <Select
                    value={row.bio}
                    onChange={(e) => handleUpdateRowField(row.id, 'bio', e.target.value)}
                    displayEmpty
                    fullWidth
                    size="small"
                    sx={{ borderRadius: 2, fontSize: '0.85rem' }}
                  >
                    <MenuItem value="">Select</MenuItem>
                    <MenuItem value="Bio 1">Bio 1</MenuItem>
                    <MenuItem value="Bio 2">Bio 2</MenuItem>
                  </Select>
                </Grid>

                {/* Dilution input */}
                <Grid item xs={6}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#475569', mb: 0.8, display: 'block' }}>
                    Dilution
                  </Typography>
                  <TextField
                    value={row.dilution}
                    onChange={(e) => handleUpdateRowField(row.id, 'dilution', e.target.value)}
                    placeholder="e.g. 30C"
                    size="small"
                    fullWidth
                    inputProps={{ style: { fontSize: '0.85rem', padding: '8.5px 10px' } }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                </Grid>

                {/* MT Select */}
                <Grid item xs={6}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#475569', mb: 0.8, display: 'block' }}>
                    MT
                  </Typography>
                  <Select
                    value={row.mt}
                    onChange={(e) => handleUpdateRowField(row.id, 'mt', e.target.value)}
                    displayEmpty
                    fullWidth
                    size="small"
                    sx={{ borderRadius: 2, fontSize: '0.85rem' }}
                  >
                    <MenuItem value="">Select</MenuItem>
                    <MenuItem value="Q">Q</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                  </Select>
                </Grid>

                {/* Packing Size Select */}
                <Grid item xs={6}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#475569', mb: 0.8, display: 'block' }}>
                    Packing Size
                  </Typography>
                  <Select
                    value={row.packing}
                    onChange={(e) => handleUpdateRowField(row.id, 'packing', e.target.value)}
                    displayEmpty
                    fullWidth
                    size="small"
                    sx={{ borderRadius: 2, fontSize: '0.85rem' }}
                  >
                    <MenuItem value="">Select Size</MenuItem>
                    <MenuItem value="30ml">30 ml</MenuItem>
                    <MenuItem value="100ml">100 ml</MenuItem>
                    <MenuItem value="450ml">450 ml</MenuItem>
                  </Select>
                </Grid>

                {/* Quantity counter */}
                <Grid item xs={12}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#475569', mb: 0.8, display: 'block' }}>
                    Quantity
                  </Typography>
                  <TextField
                    type="number"
                    value={row.quantity}
                    onChange={(e) => handleUpdateRowField(row.id, 'quantity', Math.max(0, parseInt(e.target.value) || 0))}
                    size="small"
                    fullWidth
                    inputProps={{ min: 0, style: { fontSize: '0.85rem', textAlign: 'center', padding: '8.5px 5px' } }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                </Grid>
              </Grid>
            </Card>
          ))}
        </Box>

        {/* Add More Rows Button */}
        <Button
          variant="outlined"
          onClick={handleAddRow}
          startIcon={<AddIcon />}
          sx={{ 
            mt: 2, 
            color: '#d32f2f', 
            borderColor: 'rgba(211, 47, 47, 0.4)',
            textTransform: 'none',
            fontWeight: 700,
            borderRadius: 2,
            fontSize: '0.82rem',
            '&:hover': {
              borderColor: '#d32f2f',
              bgcolor: '#fff8f8'
            }
          }}
        >
          Add More Rows
        </Button>
      </Box>

      {/* SECTION D: REMARKS */}
      <Box sx={{ mb: 5, textAlign: 'left' }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#1e293b', mb: 1.5, fontSize: '0.88rem', letterSpacing: 0.2 }}>
          REMARKS
        </Typography>
        
        <Box sx={{ position: 'relative' }}>
          <TextField
            multiline
            rows={4}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value.slice(0, 500))}
            placeholder="Add any remarks..."
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3.5,
                fontSize: '0.88rem',
                bgcolor: '#ffffff'
              }
            }}
          />
          <Typography variant="caption" sx={{ position: 'absolute', bottom: 12, right: 16, color: '#94a3b8', fontWeight: 600 }}>
            {remarks.length} / 500
          </Typography>
        </Box>
      </Box>

      {/* SECTION E: FOOTER ACTIONS */}
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' }, 
        justifyContent: 'flex-end', 
        gap: 2, 
        borderTop: '1px solid #e2e8f0', 
        pt: 3.5, 
        pb: 2 
      }}>
        <Button
          variant="outlined"
          onClick={() => setActiveTab(backTab)}
          startIcon={<CloseIcon />}
          sx={{
            color: '#d32f2f',
            borderColor: 'rgba(211, 47, 47, 0.4)',
            fontWeight: 700,
            textTransform: 'none',
            borderRadius: 2.5,
            px: 3.5,
            py: 1.1,
            '&:hover': {
              borderColor: '#d32f2f',
              bgcolor: '#fff8f8'
            }
          }}
        >
          Cancel
        </Button>

        <Button
          variant="outlined"
          onClick={() => {
            setNotification({
              open: true,
              title: 'Draft Saved',
              message: 'Your order has been saved successfully as a draft and is ready for further modifications.',
              type: 'warning',
              onClose: () => setActiveTab(backTab)
            });
          }}
          startIcon={<SaveIcon />}
          sx={{
            color: '#d32f2f',
            borderColor: 'rgba(211, 47, 47, 0.4)',
            fontWeight: 700,
            textTransform: 'none',
            borderRadius: 2.5,
            px: 3.5,
            py: 1.1,
            '&:hover': {
              borderColor: '#d32f2f',
              bgcolor: '#fff8f8'
            }
          }}
        >
          Save as Draft
        </Button>

        <Button
          variant="contained"
          onClick={() => {
            setNotification({
              open: true,
              title: 'Order Submitted!',
              message: 'Congratulations! Your Order has been successfully submitted to Dr. S.C. Deb Homoeo Research Laboratory.',
              type: 'success',
              onClose: () => setActiveTab(backTab)
            });
          }}
          startIcon={<SendIcon />}
          sx={{
            bgcolor: '#d32f2f',
            color: 'white',
            fontWeight: 800,
            textTransform: 'none',
            borderRadius: 2.5,
            px: 4,
            py: 1.1,
            boxShadow: '0 4px 12px rgba(211, 47, 47, 0.15)',
            '&:hover': {
              bgcolor: '#b71c1c',
              boxShadow: '0 6px 16px rgba(211, 47, 47, 0.25)'
            }
          }}
        >
          Submit Order
        </Button>
      </Box>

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

export default PlaceOrder;

import React, { useState, useEffect, useRef } from 'react';
import { API_BASE_URL } from '../config';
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
  TextField,
  Autocomplete
  ,Dialog, DialogContent, DialogActions, Slider, Checkbox, FormControlLabel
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

const PlaceOrder = ({ partyDetails, setActiveTab, backTab = 'party_list', mrName, mrCode }) => {
  const [attachedFiles, setAttachedFiles] = useState([]);
  const [viewFile, setViewFile] = useState(null);
  const [notification, setNotification] = useState({ open: false, title: '', message: '', type: 'success', onClose: null });

  const [bioProducts, setBioProducts] = useState([]);
  const [dilutionProducts, setDilutionProducts] = useState([]);
  const [tinctureProducts, setTinctureProducts] = useState([]);
  const [patentProducts, setPatentProducts] = useState([]);

  useEffect(() => {
    const fetchMasterData = async () => {
      try {
        const [bioRes, dilRes, tinctRes, patRes] = await Promise.all([
          fetch(`${API_BASE_URL}/api/bios`),
          fetch(`${API_BASE_URL}/api/dilutions`),
          fetch(`${API_BASE_URL}/api/tinctures`),
          fetch(`${API_BASE_URL}/api/patents`)
        ]);
        if (bioRes.ok) setBioProducts(await bioRes.json());
        if (dilRes.ok) setDilutionProducts(await dilRes.json());
        if (tinctRes.ok) setTinctureProducts(await tinctRes.json());
        if (patRes.ok) setPatentProducts(await patRes.json());
      } catch (err) {
        console.error('Error fetching master lists in PlaceOrder:', err);
      }
    };
    fetchMasterData();
  }, []);

  const activeBios = bioProducts.filter(p => p.status === 'Active' || !p.status);
  const activeDilutions = dilutionProducts.filter(p => p.status === 'Active' || !p.status);
  const activeTinctures = tinctureProducts.filter(p => p.status === 'Active' || !p.status);
  const activePatents = patentProducts.filter(p => p.status === 'Active' || !p.status);

  const mapBioPackSize = (size) => {
    if (!size) return '';
    const s = size.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (s.includes('25')) return '25gm';
    if (s.includes('100')) return '100gm';
    if (s.includes('450')) return '450gm';
    if (s.includes('500')) return '500gm';
    return '';
  };

  const mapDilutionPotency = (potency) => {
    if (!potency) return '';
    const p = potency.trim().toUpperCase();
    const options = [
      '3 CH', '6 CH', '12 CH', '30 CH', '200 CH', '1M', '10M', '50M', 'CM',
      '2X', '3X', '6X', '12X', '2 BACK POTENCY', '4 BACK POTENCY',
      '5 BACK POTENCY', '11 BACK POTENCY', '28 BACK POTENCY', '29 BACK POTENCY',
      '199 BACK POTENCY', '999 BACK POTENCY', '9999 BACK POTENCY'
    ];
    const cleanP = p.replace(/\s+/g, '');
    const matched = options.find(opt => opt.toUpperCase().replace(/\s+/g, '') === cleanP);
    return matched || '';
  };

  const mapDilutionPackSize = (size) => {
    if (!size) return '';
    const s = size.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (s.includes('10ml') || s === '10ml') return '10ml';
    if (s.includes('30ml') || s === '30ml') return '30ml';
    if (s.includes('100ml') || s === '100ml') return '100ml';
    if (s.includes('450ml') || s === '450ml') return '450ml';
    if (s.includes('10')) return '10ml';
    if (s.includes('30')) return '30ml';
    if (s.includes('100')) return '100ml';
    if (s.includes('450')) return '450ml';
    return '';
  };

  const mapMtPackSize = (size) => {
    if (!size) return '';
    const s = size.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (s.includes('15')) return '15ml';
    if (s.includes('30')) return '30ml';
    if (s.includes('100')) return '100ml';
    if (s.includes('450')) return '450ml';
    return '';
  };

  const extractPackSizeFromName = (name) => {
    if (!name) return '';
    const match = name.match(/(\d+(?:\.\d+)?)\s*(ML|GM|GMS|G|KG|L|LTR)\b/i);
    if (match) {
      const num = match[1];
      let unit = match[2].toLowerCase();
      if (unit === 'gms' || unit === 'g') unit = 'gm';
      return `${num}${unit}`;
    }
    return '';
  };

  const mapPatentPackSize = (size) => {
    if (!size) return '';
    const clean = size.trim().toLowerCase().replace(/\s+/g, '');
    const match = clean.match(/^(\d+(?:\.\d+)?)\s*(ml|gm|g)$/);
    if (match) {
      const num = match[1];
      const unit = match[2] === 'g' ? 'gm' : match[2];
      return `${num}${unit}`;
    }
    return size.trim();
  };
  const getItemOptions = (category) => {
    if (!category) return [];
    let source = [];
    if (category === 'Bio') source = activeBios;
    else if (category === 'Dilution') source = activeDilutions;
    else if (category === 'MT') source = activeTinctures;
    else if (category === 'Patent') source = activePatents;
    
    return Array.from(new Set(source.map(p => p.name))).sort();
  };

  const getPotencyOptions = (category) => {
    if (category === 'Bio') {
      return [
        '1X TABLET', '2X TABLET', '3X TABLET', '4X TABLET', '6X TABLET', '12X TABLET', '30X TABLET', '200X TABLET',
        '1X TRITURATION', '2X TRITURATION', '3X TRITURATION', '4X TRITURATION', '6X TRITURATION', '12X TRITURATION', '30X TRITURATION', '200X TRITURATION'
      ];
    }
    if (category === 'Dilution') {
      return [
        '3 CH', '6 CH', '12 CH', '30 CH', '200 CH', '1M', '10M', '50M', 'CM', '2X', '3X', '6X', '12X',
        '2 BACK POTENCY', '4 BACK POTENCY', '5 BACK POTENCY', '11 BACK POTENCY', '28 BACK POTENCY', '29 BACK POTENCY',
        '199 BACK POTENCY', '999 BACK POTENCY', '9999 BACK POTENCY'
      ];
    }
    if (category === 'MT') {
      return ['Q'];
    }
    return [];
  };

  const getPotencyValue = (row) => {
    if (row.category === 'Bio') return row.bio || null;
    if (row.category === 'Dilution') return row.dilution || null;
    if (row.category === 'MT') return row.mt || null;
    return null;
  };

  const handlePotencyChange = (rowId, category, newValue) => {
    const val = newValue || '';
    if (category === 'Bio') handleUpdateRowField(rowId, 'bio', val);
    else if (category === 'Dilution') handleUpdateRowField(rowId, 'dilution', val);
    else if (category === 'MT') handleUpdateRowField(rowId, 'mt', val);
  };

  const getPackingOptions = (row) => {
    const category = row?.category;
    const defaultSizes = (category === 'Bio' ? ['25gm', '100gm', '450gm', '500gm'] : 
      category === 'Dilution' ? ['10ml', '30ml', '100ml', '450ml'] : 
      category === 'MT' ? ['15ml', '30ml', '100ml', '450ml'] : 
      ['15ml', '30ml', '100ml', '450ml', '25gm', '100gm', '500gm']);
      
    if (row?.packing && !defaultSizes.includes(row.packing)) {
      return [row.packing, ...defaultSizes];
    }
    return defaultSizes;
  };

  // Remembered packing size per category (Only applicable to Bio, Dilution, and MT; NOT Patent)
  const [categoryPackSizes, setCategoryPackSizes] = useState({ Bio: '', Dilution: '', MT: '' });

  const handleCategoryChange = (rowId, category) => {
    setPreferredCategory(category);
    setOrderRows(ensureTrailingEmptyRow(orderRows.map(row => {
      if (row.id === rowId) {
        return {
          ...row,
          category,
          categoryChosen: category !== '',
          item: '',
          bio: '',
          dilution: '',
          mt: category === 'MT' ? 'Q' : '',
          packing: '',
          quantity: 0
        };
      }
      return row;
    }), category, categoryPackSizes));
  };

  const handleItemChange = (rowId, itemName) => {
    let newRememberedPack = null;
    let targetCat = null;

    setOrderRows(ensureTrailingEmptyRow(orderRows.map(row => {
      if (row.id === rowId) {
        let updatedRow = { ...row, item: itemName };
        const cat = row.category;
        targetCat = cat;
        const rememberedPack = (cat === 'Bio' || cat === 'Dilution' || cat === 'MT') ? (categoryPackSizes[cat] || '') : '';

        if (cat === 'Bio') {
          const match = activeBios.find(p => p.name === itemName);
          if (match) {
            const isBioPlus = itemName && (itemName.toUpperCase().startsWith('BIO PLUS') || itemName.toUpperCase().startsWith('BIOPLUS') || itemName.toUpperCase().startsWith('BIO-PLUS'));
            updatedRow.bio = isBioPlus ? '' : mapDilutionPotency(match.power);
            const sizeFromName = extractPackSizeFromName(match.name);
            const itemDefaultPack = mapBioPackSize(sizeFromName || match.packSize);
            updatedRow.packing = rememberedPack || itemDefaultPack;
            if (updatedRow.packing) {
              newRememberedPack = updatedRow.packing;
            }
          } else if (rememberedPack) {
            updatedRow.packing = rememberedPack;
          }
        } else if (cat === 'Dilution') {
          const match = activeDilutions.find(p => p.name === itemName);
          if (match) {
            updatedRow.dilution = mapDilutionPotency(match.potency);
            const sizeFromName = extractPackSizeFromName(match.name);
            const itemDefaultPack = mapDilutionPackSize(sizeFromName || match.packSize);
            updatedRow.packing = rememberedPack || itemDefaultPack;
            if (updatedRow.packing) {
              newRememberedPack = updatedRow.packing;
            }
          } else if (rememberedPack) {
            updatedRow.packing = rememberedPack;
          }
        } else if (cat === 'MT') {
          const match = activeTinctures.find(p => p.name === itemName);
          if (match) {
            updatedRow.mt = 'Q';
            const sizeFromName = extractPackSizeFromName(match.name);
            const itemDefaultPack = mapMtPackSize(sizeFromName || match.packSize);
            updatedRow.packing = rememberedPack || itemDefaultPack;
            if (updatedRow.packing) {
              newRememberedPack = updatedRow.packing;
            }
          } else if (rememberedPack) {
            updatedRow.packing = rememberedPack;
          }
        } else if (cat === 'Patent') {
          const match = activePatents.find(p => p.name === itemName);
          if (match) {
            const sizeFromName = extractPackSizeFromName(match.name);
            const sizeFromMaster = match.packSize || match.packing || match.size || '';
            updatedRow.packing = mapPatentPackSize(sizeFromName || sizeFromMaster);
          } else {
            const sizeFromName = extractPackSizeFromName(itemName);
            updatedRow.packing = mapPatentPackSize(sizeFromName);
          }
        }
        return updatedRow;
      }
      return row;
    }), preferredCategory, newRememberedPack && (targetCat === 'Bio' || targetCat === 'Dilution' || targetCat === 'MT') ? { ...categoryPackSizes, [targetCat]: newRememberedPack } : categoryPackSizes));

    if (newRememberedPack && (targetCat === 'Bio' || targetCat === 'Dilution' || targetCat === 'MT')) {
      setCategoryPackSizes(prev => ({ ...prev, [targetCat]: newRememberedPack }));
    }
  };

  const validateOrder = () => {
    if (attachedFiles.length > 0) {
      return true;
    }
    let hasAnyRow = false;
    for (const row of orderRows) {
      if (!row.category && !row.item && row.quantity <= 0) continue;
      hasAnyRow = true;
      if (!row.category) { setNotification({ open: true, title: 'Validation Error', message: 'Please select a category for each row.', type: 'error' }); return false; }
      if (!row.item) { setNotification({ open: true, title: 'Validation Error', message: 'Please select an item for each row.', type: 'error' }); return false; }
      if (!row.packing) { setNotification({ open: true, title: 'Validation Error', message: 'Please select a packing size for each row.', type: 'error' }); return false; }
      if (row.quantity <= 0) { setNotification({ open: true, title: 'Validation Error', message: 'Please enter a quantity greater than zero for each row.', type: 'error' }); return false; }
      const isBioPlus = row.category === 'Bio' && row.item && (row.item.toUpperCase().startsWith('BIO PLUS') || row.item.toUpperCase().startsWith('BIOPLUS') || row.item.toUpperCase().startsWith('BIO-PLUS'));
      if (row.category === 'Bio' && !isBioPlus && !row.bio) { setNotification({ open: true, title: 'Validation Error', message: 'Please select Power for Bio items.', type: 'error' }); return false; }
      if (row.category === 'Dilution' && !row.dilution) { setNotification({ open: true, title: 'Validation Error', message: 'Please select Potency for Dilution items.', type: 'error' }); return false; }
      if (row.category === 'MT' && !row.mt) { setNotification({ open: true, title: 'Validation Error', message: 'Please select MT value for Mother Tincture items.', type: 'error' }); return false; }
    }
    if (!hasAnyRow) {
      setNotification({ open: true, title: 'Validation Error', message: 'Please add at least one item with a quantity greater than zero.', type: 'error' });
      return false;
    }
    return true;
  };

  const getPotencyHeaderLabel = () => {
    const categories = Array.from(new Set(
      orderRows
        .map(r => r.category)
        .filter(cat => cat && cat !== 'Patent')
    ));
    if (categories.length === 0) return 'Potency / Power';
    return categories.map(cat => cat === 'Bio' ? 'Power' : (cat === 'Dilution' ? 'Potency' : 'MT')).join(' / ');
  };

  // Returns true if at least one row has a potency-relevant category (Bio/Dilution/MT)
  const showPotencyColumn = () => orderRows.some(r => r.category === 'Bio' || r.category === 'Dilution' || r.category === 'MT');

  const handleCloseNotification = () => {
    setNotification(prev => ({ ...prev, open: false }));
    if (notification.onClose) {
      notification.onClose();
    }
  };
  
  // Dynamic rows: Initialize with 1 row
  const [orderRows, setOrderRows] = useState([
    { id: 1, item: '', category: '', categoryChosen: false, bio: '', dilution: '', mt: '', packing: '', quantity: 0, remarks: '' },
  ]);
  const [remarks, setRemarks] = useState('');
  const [preferredCategory, setPreferredCategory] = useState('');
  const [cropQueue, setCropQueue] = useState([]);
  const [cropImage, setCropImage] = useState(null);
  const [cropArea, setCropArea] = useState({ left: 0, top: 0, right: 100, bottom: 100 });
  const cropDragRef = useRef(null);
  const [showSubmitPreview, setShowSubmitPreview] = useState(false);
  const [submissionAcknowledged, setSubmissionAcknowledged] = useState(false);
  
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  // Form helper actions
  const handleAddRow = () => {
    const newId = orderRows.length > 0 ? Math.max(...orderRows.map(r => r.id)) + 1 : 1;
    setOrderRows([...orderRows, { id: newId, item: '', category: preferredCategory, categoryChosen: false, bio: '', dilution: '', mt: preferredCategory === 'MT' ? 'Q' : '', packing: '', quantity: 0, remarks: '' }]);
  };

  const handleDeleteRow = (id) => {
    setOrderRows(orderRows.filter(row => row.id !== id));
  };

  const handleUpdateRowField = (id, field, value) => {
    let updatedPackSizes = categoryPackSizes;
    if (field === 'packing') {
      const targetRow = orderRows.find(r => r.id === id);
      const cat = targetRow?.category;
      if (cat === 'Bio' || cat === 'Dilution' || cat === 'MT') {
        if (value) {
          updatedPackSizes = { ...categoryPackSizes, [cat]: value };
          setCategoryPackSizes(updatedPackSizes);
        }
      }
    }
    setOrderRows(ensureTrailingEmptyRow(orderRows.map(row => {
      if (row.id === id) {
        return { ...row, [field]: value };
      }
      return row;
    }), preferredCategory, updatedPackSizes));
  };

  // Auto-open a new empty row whenever the last row gets user-entered content.
  // Carried-over category alone doesn't count as filled, so filling several
  // inputs on one row opens only ONE extra row below it.
  const ensureTrailingEmptyRow = (rows, defaultCategory = '', packSizes = categoryPackSizes) => {
    const last = rows[rows.length - 1];
    const isMtUserFilled = last && last.mt && last.mt !== 'Q';
    const lastFilled = last && (
      last.categoryChosen ||
      last.item ||
      last.bio ||
      last.dilution ||
      isMtUserFilled ||
      (parseInt(last.quantity) || 0) > 0 ||
      last.remarks
    );
    if (lastFilled) {
      const newId = rows.length > 0 ? Math.max(...rows.map(r => r.id)) + 1 : 1;
      return [...rows, { id: newId, item: '', category: defaultCategory, categoryChosen: false, bio: '', dilution: '', mt: defaultCategory === 'MT' ? 'Q' : '', packing: '', quantity: 0, remarks: '' }];
    }
    return rows;
  };

  const showCol = (category, col) => {
    if (!category) return true;
    if (category === 'Bio') return col === 'bio';
    if (category === 'Dilution') return col === 'dilution';
    if (category === 'MT') return col === 'mt';
    return false;
  };

  const openNextCrop = (queue) => {
    if (!queue.length) {
      setCropImage(null);
      return;
    }
    const [next, ...rest] = queue;
    setCropQueue(rest);
    const reader = new FileReader();
    reader.onload = (event) => {
      const image = new Image();
      image.onload = () => {
        setCropImage({ file: next, source: event.target.result, image });
        setCropArea({ left: 0, top: 0, right: 100, bottom: 100 });
      };
      image.src = event.target.result;
    };
    reader.readAsDataURL(next);
  };

  const addPdf = (file) => {
    const blobUrl = URL.createObjectURL(file);
    const reader = new FileReader();
    reader.onloadend = () => setAttachedFiles(prev => [...prev, {
      id: Date.now() + Math.random(), name: file.name,
      size: file.size > 1048576 ? `${(file.size / 1048576).toFixed(1)} MB` : `${Math.round(file.size / 1024)} KB`,
      preview: null, base64: reader.result, blobUrl
    }]);
    reader.readAsDataURL(file);
  };

  const handleFileAttach = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const remaining = 10 - attachedFiles.length;
    const toProcess = files.slice(0, remaining);
    toProcess.filter(file => file.type === 'application/pdf').forEach(addPdf);
    const images = toProcess.filter(file => file.type.startsWith('image/'));
    if (images.length) openNextCrop(images);
    e.target.value = '';
  };

  const autoCropImage = () => {
    if (!cropImage) return;
    const { image } = cropImage;
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 600 / Math.max(image.naturalWidth, image.naturalHeight));
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const bg = [data[0], data[1], data[2]];
    let minX = canvas.width, minY = canvas.height, maxX = 0, maxY = 0, found = false;
    for (let y = 0; y < canvas.height; y += 3) for (let x = 0; x < canvas.width; x += 3) {
      const i = (y * canvas.width + x) * 4;
      if (Math.abs(data[i] - bg[0]) + Math.abs(data[i + 1] - bg[1]) + Math.abs(data[i + 2] - bg[2]) > 70) {
        minX = Math.min(minX, x); minY = Math.min(minY, y); maxX = Math.max(maxX, x); maxY = Math.max(maxY, y); found = true;
      }
    }
    if (found && maxX - minX > canvas.width * 0.25 && maxY - minY > canvas.height * 0.25) {
      const pad = 2;
      setCropArea({ left: Math.max(0, (minX / canvas.width) * 100 - pad), top: Math.max(0, (minY / canvas.height) * 100 - pad), right: Math.min(100, (maxX / canvas.width) * 100 + pad), bottom: Math.min(100, (maxY / canvas.height) * 100 + pad) });
    }
  };

  const saveCroppedImage = () => {
    if (!cropImage) return;
    const { image, file } = cropImage;
    const x = Math.round(image.naturalWidth * cropArea.left / 100), y = Math.round(image.naturalHeight * cropArea.top / 100);
    const w = Math.max(1, Math.round(image.naturalWidth * (cropArea.right - cropArea.left) / 100)), h = Math.max(1, Math.round(image.naturalHeight * (cropArea.bottom - cropArea.top) / 100));
    const scale = Math.min(1, 1024 / Math.max(w, h));
    const canvas = document.createElement('canvas'); canvas.width = Math.round(w * scale); canvas.height = Math.round(h * scale);
    canvas.getContext('2d').drawImage(image, x, y, w, h, 0, 0, canvas.width, canvas.height);
    const base64 = canvas.toDataURL('image/jpeg', 0.75);
    setAttachedFiles(prev => [...prev, { id: Date.now() + Math.random(), name: file.name, size: `${Math.round((base64.length * 0.75) / 1024)} KB`, preview: base64, base64 }]);
    openNextCrop(cropQueue);
  };

  const startCropDrag = (event) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    cropDragRef.current = { x: event.clientX, y: event.clientY, area: { ...cropArea } };
  };

  const moveCropArea = (event) => {
    const drag = cropDragRef.current;
    if (!drag) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const dx = ((event.clientX - drag.x) / bounds.width) * 100;
    const dy = ((event.clientY - drag.y) / bounds.height) * 100;
    const width = drag.area.right - drag.area.left;
    const height = drag.area.bottom - drag.area.top;
    const left = Math.max(0, Math.min(100 - width, drag.area.left + dx));
    const top = Math.max(0, Math.min(100 - height, drag.area.top + dy));
    setCropArea({ left, top, right: left + width, bottom: top + height });
  };

  const stopCropDrag = () => { cropDragRef.current = null; };

  const handleRemoveFile = (id) => {
    setAttachedFiles(prev => {
      const removed = prev.find(f => f.id === id);
      if (removed?.preview) URL.revokeObjectURL(removed.preview);
      return prev.filter(f => f.id !== id);
    });
  };

  const openSubmitPreview = () => {
    if (!validateOrder()) return;
    setSubmissionAcknowledged(false);
    setShowSubmitPreview(true);
  };

  const submitOrderToBackend = async (targetStatus, successTitle, successMsg, notificationType) => {
    if (!validateOrder()) {
      return;
    }

    try {
      const filteredItems = orderRows
        .filter(row => row.category && row.item && row.quantity > 0)
        .map((row, idx) => ({
          sno: idx + 1,
          category: row.category,
          name: row.item,
          remarks: row.remarks,
          bio: row.bio || '-',
          dilution: row.dilution || '-',
          mt: row.mt || '-',
          packing: row.packing,
          qty: row.quantity
        }));

      const payload = {
        partyId: partyDetails?.id || 1,
        partyName: partyDetails?.name || 'SELECT A PARTY',
        partyCode: partyDetails?.code || 'N/A',
        mrName: mrName || 'Asit Mandal',
        mrCode: mrCode || 'MR1258',
        remarks: remarks || '',
        photoUrl: attachedFiles.length > 0 ? attachedFiles[0].base64 : '',
        photos: attachedFiles.map(f => f.base64),
        status: targetStatus,
        items: filteredItems
      };

      const response = await fetch(`${API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setNotification({
          open: true,
          title: successTitle,
          message: successMsg,
          type: notificationType,
          onClose: () => setActiveTab(backTab)
        });
      } else {
        const errorData = await response.json();
        setNotification({
          open: true,
          title: 'Error',
          message: errorData.message || 'Failed to submit order.',
          type: 'error'
        });
      }
    } catch (error) {
      console.error('Error submitting order to backend:', error);
      setNotification({
        open: true,
        title: 'Network Error',
        message: 'Could not connect to server. Please try again.',
        type: 'error'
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

            {/* Hidden Native File Input - multiple */}
            <input 
              type="file" 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
              accept="image/*,application/pdf"
              multiple
              onChange={handleFileAttach}
            />

            {/* Hidden Camera File Input */}
            <input 
              type="file" 
              ref={cameraInputRef} 
              style={{ display: 'none' }} 
              accept="image/*"
              capture="environment"
              multiple
              onChange={handleFileAttach}
            />
          </Grid>

          {/* Attached Files display box on the right side */}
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
              height: '100%',
              minHeight: '160px'
            }}>
              {attachedFiles.length === 0 ? (
                <Box sx={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  flexGrow: 1, 
                  color: '#94a3b8',
                  py: 2
                }}>
                  <DescriptionIcon sx={{ fontSize: 32, mb: 1, opacity: 0.5 }} />
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#64748b', textTransform: 'uppercase', fontSize: '0.65rem' }}>
                    Attached Files (Optional)
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#94a3b8', mt: 0.5, fontSize: '0.68rem', textAlign: 'center' }}>
                    No files attached yet. You can upload up to 10 photos/PDFs.
                  </Typography>
                </Box>
              ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5, borderBottom: '1px solid #f1f5f9', pb: 1 }}>
                    <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 700, fontSize: '0.65rem', textTransform: 'uppercase' }}>
                      Attached Files
                    </Typography>
                    <Box sx={{ bgcolor: '#d32f2f', color: 'white', borderRadius: '50%', width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 800 }}>
                      {attachedFiles.length}
                    </Box>
                  </Box>
                  
                  {/* Scrollable list/grid of files */}
                  <Box sx={{ 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    gap: 1.5, 
                    maxHeight: '140px', 
                    overflowY: 'auto', 
                    pr: 0.5,
                    '&::-webkit-scrollbar': { width: '4px' },
                    '&::-webkit-scrollbar-thumb': { bgcolor: '#cbd5e1', borderRadius: '4px' }
                  }}>
                    {attachedFiles.map((file, idx) => (
                      <Box key={file.id} sx={{ position: 'relative', width: 64, height: 64, borderRadius: 2, flexShrink: 0 }}>
                        <Box sx={{ width: 64, height: 64, borderRadius: 2, overflow: 'hidden', border: '1px solid #cbd5e1', bgcolor: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {file.preview ? (
                            <img src={file.preview} alt={`Photo ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          ) : (
                            <DescriptionIcon sx={{ fontSize: 24, color: '#d32f2f' }} />
                          )}
                        </Box>
                        {/* Remove button */}
                        <IconButton
                          onClick={() => handleRemoveFile(file.id)}
                          size="small"
                          sx={{ 
                            position: 'absolute', 
                            top: -6, 
                            right: -6, 
                            bgcolor: '#ef4444', 
                            color: 'white', 
                            width: 16, 
                            height: 16, 
                            '&:hover': { bgcolor: '#b91c1c' }, 
                            zIndex: 1 
                          }}
                        >
                          <CloseIcon sx={{ fontSize: 10 }} />
                        </IconButton>
                        {/* Index badge */}
                        <Box sx={{ position: 'absolute', bottom: -4, left: '50%', transform: 'translateX(-50%)', bgcolor: '#1e293b', color: 'white', borderRadius: 0.5, px: 0.5, fontSize: '0.55rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
                          #{idx + 1}
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Box>
              )}

              <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '0.68rem', mt: 1.5, display: 'block', borderTop: '1px solid #f1f5f9', pt: 1 }}>
                Allowed: JPG, PNG, PDF | Max: 10 files
              </Typography>
            </Box>
          </Grid>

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
                <TableCell sx={{ fontWeight: 800, color: '#b71c1c', fontSize: '0.8rem', width: '130px', py: 1.8 }}>Category <span style={{color:'#d32f2f'}}>*</span></TableCell>
                <TableCell sx={{ fontWeight: 800, color: '#b71c1c', fontSize: '0.8rem', width: '280px', py: 1.8 }}>Item <span style={{color:'#d32f2f'}}>*</span></TableCell>
                {showPotencyColumn() && (
                  <TableCell sx={{ fontWeight: 800, color: '#b71c1c', fontSize: '0.8rem', width: '160px', py: 1.8 }}>{getPotencyHeaderLabel()} <span style={{color:'#d32f2f'}}>*</span></TableCell>
                )}
                <TableCell sx={{ fontWeight: 800, color: '#b71c1c', fontSize: '0.8rem', width: '130px', py: 1.8 }}>Packing Size <span style={{color:'#d32f2f'}}>*</span></TableCell>
                <TableCell sx={{ fontWeight: 800, color: '#b71c1c', fontSize: '0.8rem', width: '110px', py: 1.8 }}>Quantity <span style={{color:'#d32f2f'}}>*</span></TableCell>
                <TableCell sx={{ fontWeight: 800, color: '#b71c1c', fontSize: '0.8rem', width: '180px', py: 1.8 }}>Remarks</TableCell>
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

                  {/* Category Dropdown */}
                  <TableCell sx={{ py: 1.5 }}>
                    <Select
                      value={row.category}
                      onChange={(e) => handleCategoryChange(row.id, e.target.value)}
                      displayEmpty
                      fullWidth
                      size="small"
                      sx={{ borderRadius: 2, fontSize: '0.85rem' }}
                    >
                      <MenuItem value="">Select</MenuItem>
                      <MenuItem value="Bio">Bio</MenuItem>
                      <MenuItem value="Dilution">Dilution</MenuItem>
                      <MenuItem value="MT">MT</MenuItem>
                      <MenuItem value="Patent">Patent</MenuItem>
                    </Select>
                  </TableCell>
 
                  {/* Item Dropdown */}
                  <TableCell sx={{ py: 1.5 }}>
                    <Autocomplete
                      size="small"
                      options={getItemOptions(row.category)}
                      value={row.item || null}
                      onChange={(event, newValue) => {
                        handleItemChange(row.id, newValue || '');
                      }}
                      disabled={!row.category}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          placeholder={row.category ? "Search Item..." : "Select Category First"}
                          size="small"
                          sx={{ 
                            '& .MuiOutlinedInput-root': { 
                              borderRadius: 2, 
                              fontSize: '0.85rem' 
                            } 
                          }}
                        />
                      )}
                      fullWidth
                    />
                  </TableCell>
 
                   {/* Potency / Power Dropdown */}
                  {showPotencyColumn() && <TableCell sx={{ py: 1.5 }}>
                    {row.category === 'Patent' || (row.category === 'Bio' && row.item && (row.item.toUpperCase().startsWith('BIO PLUS') || row.item.toUpperCase().startsWith('BIOPLUS') || row.item.toUpperCase().startsWith('BIO-PLUS'))) ? (
                      <Box sx={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 600, textAlign: 'center' }}>—</Box>
                    ) : (
                      <Autocomplete
                        size="small"
                        options={getPotencyOptions(row.category)}
                        value={getPotencyValue(row)}
                        onChange={(event, newValue) => {
                          handlePotencyChange(row.id, row.category, newValue);
                        }}
                        disabled={!row.category}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            placeholder={row.category ? "Select/Search Potency" : "Select Category"}
                            size="small"
                            sx={{ 
                              '& .MuiOutlinedInput-root': { 
                                borderRadius: 2, 
                                fontSize: '0.85rem' 
                              } 
                            }}
                          />
                        )}
                        fullWidth
                      />
                    )}
                  </TableCell>}
 
                  {/* Packing Size Dropdown */}
                  <TableCell sx={{ py: 1.5 }}>
                    <Autocomplete
                      size="small"
                      options={getPackingOptions(row)}
                      getOptionLabel={(option) => {
                        if (!option) return '';
                        if (option.endsWith('gm')) return `${option.slice(0, -2)} gm`;
                        if (option.endsWith('ml')) return `${option.slice(0, -2)} ml`;
                        return option;
                      }}
                      value={row.packing || null}
                      onChange={(event, newValue) => {
                        handleUpdateRowField(row.id, 'packing', newValue || '');
                      }}
                      disabled={!row.category}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          placeholder={row.category ? "Select Size" : "Select Category"}
                          size="small"
                          sx={{ 
                            '& .MuiOutlinedInput-root': { 
                              borderRadius: 2, 
                              fontSize: '0.85rem' 
                            } 
                          }}
                        />
                      )}
                      fullWidth
                    />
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

                  {/* Remarks */}
                  <TableCell sx={{ py: 1.5 }}>
                    <TextField
                      value={row.remarks}
                      onChange={(e) => handleUpdateRowField(row.id, 'remarks', e.target.value)}
                      placeholder="Remarks"
                      size="small"
                      fullWidth
                      inputProps={{ style: { fontSize: '0.85rem', padding: '8px 10px' } }}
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
              {(() => {
                const isBioPlusItem = row.category === 'Bio' && row.item && (row.item.toUpperCase().startsWith('BIO PLUS') || row.item.toUpperCase().startsWith('BIOPLUS') || row.item.toUpperCase().startsWith('BIO-PLUS'));
                return (
                  <>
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
                          Item <span style={{color:'#d32f2f'}}>*</span>
                        </Typography>
                        <Autocomplete
                          size="small"
                          options={getItemOptions(row.category)}
                          value={row.item || null}
                          onChange={(event, newValue) => {
                            handleItemChange(row.id, newValue || '');
                          }}
                          disabled={!row.category}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              placeholder={row.category ? "Search Item..." : "Select Category First"}
                              size="small"
                              sx={{ 
                                '& .MuiOutlinedInput-root': { 
                                  borderRadius: 2, 
                                  fontSize: '0.85rem' 
                                } 
                              }}
                            />
                          )}
                          fullWidth
                        />
                      </Grid>

                      {/* Category Select */}
                      <Grid item xs={12}>
                        <Typography variant="caption" sx={{ fontWeight: 800, color: '#475569', mb: 0.8, display: 'block' }}>
                          Category <span style={{color:'#d32f2f'}}>*</span>
                        </Typography>
                        <Select
                          value={row.category}
                          onChange={(e) => handleCategoryChange(row.id, e.target.value)}
                          displayEmpty
                          fullWidth
                          size="small"
                          sx={{ borderRadius: 2, fontSize: '0.85rem' }}
                        >
                          <MenuItem value="">Select</MenuItem>
                          <MenuItem value="Bio">Bio</MenuItem>
                          <MenuItem value="Dilution">Dilution</MenuItem>
                          <MenuItem value="MT">MT</MenuItem>
                          <MenuItem value="Patent">Patent</MenuItem>
                        </Select>
                      </Grid>

                      {/* Potency / Power Select */}
                      {row.category !== 'Patent' && !isBioPlusItem && row.category && (
                        <Grid item xs={6}>
                          <Typography variant="caption" sx={{ fontWeight: 800, color: '#475569', mb: 0.8, display: 'block' }}>
                            {row.category === 'Bio' ? 'Power' : 'Potency'} <span style={{color:'#d32f2f'}}>*</span>
                          </Typography>
                          <Autocomplete
                            size="small"
                            options={getPotencyOptions(row.category)}
                            value={getPotencyValue(row)}
                            onChange={(event, newValue) => {
                              handlePotencyChange(row.id, row.category, newValue);
                            }}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                placeholder="Select Potency"
                                size="small"
                                sx={{ 
                                  '& .MuiOutlinedInput-root': { 
                                    borderRadius: 2, 
                                    fontSize: '0.85rem' 
                                  } 
                                }}
                              />
                            )}
                            fullWidth
                          />
                        </Grid>
                      )}

                      {/* Packing Size Select */}
                      <Grid item xs={row.category !== 'Patent' && !isBioPlusItem && row.category ? 6 : 12}>
                        <Typography variant="caption" sx={{ fontWeight: 800, color: '#475569', mb: 0.8, display: 'block' }}>
                          Packing Size <span style={{color:'#d32f2f'}}>*</span>
                        </Typography>
                  <Autocomplete
                    size="small"
                    options={getPackingOptions(row)}
                    getOptionLabel={(option) => {
                      if (!option) return '';
                      if (option.endsWith('gm')) return `${option.slice(0, -2)} gm`;
                      if (option.endsWith('ml')) return `${option.slice(0, -2)} ml`;
                      return option;
                    }}
                    value={row.packing || null}
                    onChange={(event, newValue) => {
                      handleUpdateRowField(row.id, 'packing', newValue || '');
                    }}
                    disabled={!row.category}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        placeholder={row.category ? "Select Size" : "Select Category"}
                        size="small"
                        sx={{ 
                          '& .MuiOutlinedInput-root': { 
                            borderRadius: 2, 
                            fontSize: '0.85rem' 
                          } 
                        }}
                      />
                    )}
                    fullWidth
                  />
                </Grid>

                {/* Quantity counter */}
                <Grid item xs={12}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#475569', mb: 0.8, display: 'block' }}>
                    Quantity <span style={{color:'#d32f2f'}}>*</span>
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

                {/* Remarks */}
                <Grid item xs={12}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#475569', mb: 0.8, display: 'block' }}>
                    Remarks
                  </Typography>
                  <TextField
                    value={row.remarks}
                    onChange={(e) => handleUpdateRowField(row.id, 'remarks', e.target.value)}
                    placeholder="Remarks"
                    size="small"
                    fullWidth
                    inputProps={{ style: { fontSize: '0.85rem', padding: '8.5px 10px' } }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                    </Grid>
                  </Grid>
                </>
              );
            })()}
            </Card>
          ))}
        </Box>

        {/* Add More Rows Button - commented out: rows now auto-open when the last row gets any selection */}
        {/* <Button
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
        </Button> */}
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

        {/* 
        <Button
          variant="outlined"
          onClick={() => submitOrderToBackend(
            'pending', 
            'Draft Saved', 
            'Your order has been saved successfully as a draft and is ready for further modifications.', 
            'warning'
          )}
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
        */}

        <Button
          variant="contained"
          onClick={openSubmitPreview}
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
      <Dialog open={showSubmitPreview} onClose={() => setShowSubmitPreview(false)} maxWidth="lg" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogContent sx={{ pt: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e293b' }}>Review order before submission</Typography>
          <Typography variant="body2" sx={{ color: '#64748b', mt: 0.5, mb: 2.5 }}>
            Please verify all order items and attachments.
          </Typography>
          <Box sx={{ bgcolor: '#fff8f8', borderRadius: 2, px: 2, py: 1.5, mb: 2 }}>
            <Typography variant="body2" sx={{ fontWeight: 800 }}>{partyDetails?.name || 'Selected Party'}</Typography>
            <Typography variant="caption" sx={{ color: '#64748b' }}>{partyDetails?.code || ''}</Typography>
          </Box>
          {orderRows.some(row => row.category && row.item && row.quantity > 0) && <>
          <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1 }}>Order items</Typography>
          <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 2, mb: 2.5 }}>
            <Table size="small">
              <TableHead><TableRow sx={{ bgcolor: '#fef2f2' }}><TableCell>#</TableCell><TableCell>Item / Category</TableCell><TableCell>Power / Potency / Packing</TableCell><TableCell align="center">Qty</TableCell></TableRow></TableHead>
              <TableBody>
                {orderRows.filter(row => row.category && row.item && row.quantity > 0).map((row, index) => (
                  <TableRow key={row.id}><TableCell>{index + 1}</TableCell><TableCell><Typography variant="body2" sx={{ fontWeight: 700 }}>{row.item}</Typography><Typography variant="caption">{row.category}</Typography></TableCell><TableCell>{[row.bio, row.dilution, row.mt, row.packing].filter(Boolean).join(' · ') || '—'}</TableCell><TableCell align="center">{row.quantity}</TableCell></TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          </>}
          <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1 }}>Attachments ({attachedFiles.length})</Typography>
          {attachedFiles.length ? <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 2, mb: 2 }}>
            {attachedFiles.map((file, index) => <Box key={file.id} sx={{ width: { xs: '100%', sm: 220 }, border: '1px solid #e2e8f0', borderRadius: 2, p: 1, bgcolor: '#fff' }}>
              {file.preview ? <img src={file.preview} alt={file.name} style={{ width: '100%', height: 135, objectFit: 'cover', borderRadius: 6, display: 'block' }} /> : <Box sx={{ height: 135, borderRadius: 1, overflow: 'hidden', bgcolor: '#f8fafc', position: 'relative' }}>{file.blobUrl ? (<iframe src={file.blobUrl} title={`PDF preview: ${file.name}`} style={{ width: '100%', height: '100%', border: 'none', display: 'block', pointerEvents: 'none' }} />) : (<Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}><DescriptionIcon color="error" /><Typography variant="caption">PDF preview unavailable</Typography></Box>)}</Box>}
              <Typography variant="body2" display="block" sx={{ mt: 1, fontWeight: 800 }}>{file.preview ? `Image ${index + 1}` : 'PDF document'}</Typography>
              <Typography variant="caption" display="block" sx={{ color: '#64748b', overflowWrap: 'anywhere', lineHeight: 1.25 }}>{file.name}</Typography>
            </Box>)}
          </Box> : <Typography variant="body2" sx={{ color: '#94a3b8', mb: 2 }}>No attachments added.</Typography>}
          {remarks && <Box sx={{ mb: 1 }}><Typography variant="subtitle2" sx={{ fontWeight: 800 }}>Remarks</Typography><Typography variant="body2" sx={{ color: '#64748b' }}>{remarks}</Typography></Box>}
          <FormControlLabel sx={{ mt: 1.5 }} control={<Checkbox checked={submissionAcknowledged} onChange={(e) => setSubmissionAcknowledged(e.target.checked)} color="error" />} label={<Typography variant="body2">I have verified the order details and attachments.</Typography>} />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setShowSubmitPreview(false)} sx={{ color: '#64748b' }}>Back to edit</Button>
          <Button disabled={!submissionAcknowledged} variant="contained" onClick={() => { setShowSubmitPreview(false); submitOrderToBackend('pending', 'Order Submitted!', 'Congratulations! Your Order has been successfully submitted to Dr. S.C. Deb Homoeo Research Laboratory.', 'success'); }} sx={{ bgcolor: '#d32f2f', fontWeight: 800 }}>Acknowledge & Submit</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={Boolean(cropImage)} maxWidth="sm" fullWidth>
        <DialogContent sx={{ pt: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e293b' }}>Crop image</Typography>
          <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mb: 2 }}>
            Auto Crop detects the document area. Use the controls below to adjust it manually.
          </Typography>
          {cropImage && (
            <Box
              onPointerMove={moveCropArea}
              onPointerUp={stopCropDrag}
              onPointerCancel={stopCropDrag}
              sx={{
                position: 'relative',
                width: '100%',
                bgcolor: '#0f172a',
                borderRadius: 2,
                overflow: 'hidden',
                lineHeight: 0,
                touchAction: 'none'
              }}
            >
              <img
                src={cropImage.source}
                alt="Crop preview"
                style={{
                  width: '100%',
                  maxHeight: '42vh',
                  objectFit: 'contain',
                  opacity: 0.55,
                  display: 'block'
                }}
              />
              <Box
                onPointerDown={startCropDrag}
                sx={{
                  position: 'absolute',
                  left: `${cropArea.left}%`,
                  top: `${cropArea.top}%`,
                  width: `${cropArea.right - cropArea.left}%`,
                  height: `${cropArea.bottom - cropArea.top}%`,
                  border: '2px solid #ffffff',
                  boxShadow: '0 0 0 2000px rgba(0,0,0,0.25)',
                  cursor: 'grab',
                  touchAction: 'none',
                  '&:active': { cursor: 'grabbing' }
                }}
              />
            </Box>
          )}
          <Button onClick={autoCropImage} variant="outlined" fullWidth sx={{ mt: 1.5, color: '#d32f2f', borderColor: '#fca5a5', fontWeight: 700, py: 0.5, fontSize: '0.8rem' }}>Auto Crop Document</Button>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mt: 1.5, width: '100%' }}>
            {[
              ['Left', 'left', 0, cropArea.right - 1],
              ['Top', 'top', 0, cropArea.bottom - 1],
              ['Right', 'right', cropArea.left + 1, 100],
              ['Bottom', 'bottom', cropArea.top + 1, 100]
            ].map(([label, field, min, max]) => (
              <Box key={field} sx={{ width: '100%' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0 }}>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#1e293b', fontSize: '0.8rem' }}>{label}</Typography>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#64748b', fontSize: '0.8rem' }}>{cropArea[field]}%</Typography>
                </Box>
                <Slider size="small" value={cropArea[field]} min={min} max={max} onChange={(_, value) => setCropArea(prev => ({ ...prev, [field]: value }))} sx={{ color: '#d32f2f', width: '100%', py: 0.2 }} />
              </Box>
            ))}
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => openNextCrop(cropQueue)} sx={{ color: '#64748b' }}>Skip</Button>
          <Button onClick={saveCroppedImage} variant="contained" sx={{ bgcolor: '#d32f2f', fontWeight: 700 }}>Crop & Attach</Button>
        </DialogActions>
      </Dialog>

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

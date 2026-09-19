import React, { useState, useEffect, useMemo, useRef } from 'react';
import { API_BASE_URL } from '../config';

function getCropFillTransform(cropLeft, cropTop, cropRight, cropBottom) {
  const subW = 100 - cropLeft - cropRight;
  const subH = 100 - cropTop - cropBottom;
  const s = Math.max(100 / Math.max(subW, 1), 100 / Math.max(subH, 1));
  const cx = (cropLeft + 100 - cropRight) / 2;
  const cy = (cropTop + 100 - cropBottom) / 2;
  return `translate(${50 - s * cx}%, ${50 - s * cy}%) scale(${s})`;
}
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  IconButton,
  Select,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Autocomplete,
  Menu,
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
  Slider,
  Radio,
  RadioGroup
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';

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
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

import prescriptionImg from '../assets/prescription.png';
const mockItemsByOrder = {
  'SCDORD001': [
    { category: 'Dilution', item: 'Bryonia', remarks: '5 pills tid', bio: '-', dilution: '30C', mt: '-', packingSize: '30 ml', quantity: 2 },
    { category: 'Dilution', item: 'Aconite', remarks: '5 pills bid', bio: '-', dilution: '30C', mt: '-', packingSize: '30 ml', quantity: 1 },
    { category: 'Dilution', item: 'Belladonna', remarks: '5 pills tid', bio: '-', dilution: '30C', mt: '-', packingSize: '30 ml', quantity: 3 },
    { category: 'Dilution', item: 'Lycopodium', remarks: '5 pills daily', bio: '-', dilution: '30C', mt: '-', packingSize: '30 ml', quantity: 1 },
    { category: 'Dilution', item: 'Arnica M.', remarks: '5 pills as needed', bio: '-', dilution: '30C', mt: '-', packingSize: '30 ml', quantity: 2 },
  ],
  'SCDORD002': [
    { category: 'Mother Tincture', item: 'Thuja Occ.', remarks: 'Apply locally', bio: '-', dilution: '-', mt: 'Q', packingSize: '100 ml', quantity: 1 },
    { category: 'Mother Tincture', item: 'Calendula Off.', remarks: 'Clean wound', bio: '-', dilution: '-', mt: 'Q', packingSize: '30 ml', quantity: 2 }
  ],
  'SCDORD003': [
    { category: 'Biochemic', item: 'Calcarea Fluor.', remarks: '4 tablets 4 times a day', bio: '6x', dilution: '-', mt: '-', packingSize: '25 GM', quantity: 4 },
  ],
  'SCDORD004': [
    { category: 'Dilution', item: 'Nux Vomica', remarks: 'At bedtime', bio: '-', dilution: '200C', mt: '-', packingSize: '30 ml', quantity: 1 }
  ],
  'SCDORD005': [
    { category: 'Mother Tincture', item: 'Berberis Aq.', remarks: '10 drops twice daily', bio: '-', dilution: '-', mt: 'Q', packingSize: '30 ml', quantity: 2 }
  ],
  'SCDORD006': [
    { category: 'Dilution', item: 'Sulphur', remarks: 'Early morning empty stomach', bio: '-', dilution: '1M', mt: '-', packingSize: '30 ml', quantity: 1 }
  ],
  'SCDORD007': [
    { category: 'Dilution', item: 'Gelsemium', remarks: '3 times daily', bio: '-', dilution: '30C', mt: '-', packingSize: '30 ml', quantity: 2 },
    { category: 'Mother Tincture', item: 'Echinacea', remarks: '15 drops twice daily', bio: '-', dilution: '-', mt: 'Q', packingSize: '100 ml', quantity: 1 }
  ],
  'SCDORD008': [
    { category: 'Mother Tincture', item: 'Passiflora Inc.', remarks: '30 drops at night', bio: '-', dilution: '-', mt: 'Q', packingSize: '100 ml', quantity: 1 }
  ],
  'SCDORD009': [
    { category: 'Dilution', item: 'Rhus Tox', remarks: 'Pain relief', bio: '-', dilution: '200C', mt: '-', packingSize: '30 ml', quantity: 2 }
  ],
  'SCDORD010': [
    { category: 'Dilution', item: 'Arsenicum Alb.', remarks: '3 times daily', bio: '-', dilution: '30C', mt: '-', packingSize: '30 ml', quantity: 3 }
  ]
};

const OrderProcessing = ({ selectedOrder, setSelectedOrder, orders, setOrders, userName, userId, userRole, onBack }) => {
  // Determine active order (fallback to first order if none selected)
  // NOTE: fallback is memoized so its object identity stays stable across renders,
  // otherwise effects depending on `activeOrder` re-run every render -> "Too many re-renders".
  const fallbackOrder = useMemo(() => ({
    id: 'SCDORD001',
    date: '20 May 2025',
    time: '10:30 AM',
    mrName: 'MR RAHUL KUMAR',
    mrCode: 'MR1258',
    partyName: 'SHREE MEDICAL STORE',
    city: 'Patna, Bihar',
    status: 'Pending'
  }), []);
  const activeOrder = selectedOrder || orders[0] || fallbackOrder;
  const [dbParties, setDbParties] = useState([]);
  const baseId = activeOrder.id.split('/')[0];
  const getOrderItemsArray = () => {
    if (Array.isArray(activeOrder.items)) return activeOrder.items;
    const mock = mockItemsByOrder[baseId];
    if (Array.isArray(mock)) return mock;
    const defaultMock = mockItemsByOrder['SCDORD001'];
    if (Array.isArray(defaultMock)) return defaultMock;
    return [];
  };
  const getSortedItems = (items) => {
    if (!Array.isArray(items)) return [];
    const categoryOrder = {
      'bio': 1,
      'dilution': 2,
      'mt': 3,
      'mother tincture': 3,
      'patent': 4
    };
    return [...items].sort((a, b) => {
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
  const orderItems = getSortedItems(getOrderItemsArray());

  const activeParty = dbParties.find(p => (p.name || '').toUpperCase() === (activeOrder.partyName || '').toUpperCase());
  const partyAddress = (activeParty && activeParty.address) || activeOrder.partyAddress || '';

  const formatProcDateTime = (d) => {
    const now = d || new Date();
    const day = now.getDate();
    const mon = now.toLocaleString('en-US', { month: 'short' }).toUpperCase();
    const yr = now.getFullYear();
    let hrs = now.getHours();
    const min = String(now.getMinutes()).padStart(2, '0');
    const ampm = hrs >= 12 ? 'PM' : 'AM';
    hrs = hrs % 12 || 12;
    return `${day} ${mon} ${yr} ${hrs}:${min} ${ampm}`;
  };

  const getNextSequentialOrderNo = () => {
    if (!orders || orders.length === 0) return 'SCDORD001';
    const approvedOrders = orders.filter(o => o.orderNo && o.orderNo.includes('/'));
    if (approvedOrders.length === 0) {
      return 'SCDORD001';
    }

    let maxNum = 0;
    approvedOrders.forEach(o => {
      const firstPart = o.orderNo.split('/')[0];
      const numPart = firstPart.replace('SCDORD', '');
      const num = parseInt(numPart);
      if (!isNaN(num) && num > maxNum) {
        maxNum = num;
      }
    });

    const nextNum = maxNum + 1;
    return `SCDORD${nextNum.toString().padStart(3, '0')}`;
  };

  // Helper to parse order ID structure
  const getTodayPart2 = () => {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();
    return `${dd}-${mm}-${yyyy}`;
  };

  const parseOrderId = (id) => {
    if (id && id.includes('/')) {
      const parts = id.split('/');
      return {
        part1: parts[0] || id,
        part2: parts[1] || getTodayPart2(),
        part3: parts[2] || 'M, D',
        generated: true
      };
    }
    const nextSeqNo = getNextSequentialOrderNo();
    return {
      part1: nextSeqNo,
      part2: getTodayPart2(),
      part3: 'M, D',
      generated: false
    };
  };

  const initialParsed = parseOrderId(activeOrder.orderNo || activeOrder.id);
  // Order Processing States
  const [procOrderIdPart1, setProcOrderIdPart1] = useState(initialParsed.part1);
  const [procOrderIdPart2, setProcOrderIdPart2] = useState(initialParsed.part2);
  const [procOrderIdPart3, setProcOrderIdPart3] = useState(initialParsed.part3);
  const [idGenerated, setIdGenerated] = useState(initialParsed.generated);
  const hasCategory = (catName) => {
    return orderItems.some(item => item.category && item.category.toLowerCase().includes(catName.toLowerCase()));
  };
  const [procCatM, setProcCatM] = useState(() => {
    if (activeOrder.deptCategory) return activeOrder.deptCategory.includes('M');
    if (initialParsed.generated && initialParsed.part3) {
      const cats = initialParsed.part3.split(',').map(c => c.trim());
      return cats.includes('M');
    }
    return hasCategory('Tincture') || hasCategory('Mother');
  });
  const [procCatD, setProcCatD] = useState(() => {
    if (activeOrder.deptCategory) return activeOrder.deptCategory.includes('D') && !activeOrder.deptCategory.includes('DD');
    if (initialParsed.generated && initialParsed.part3) {
      const cats = initialParsed.part3.split(',').map(c => c.trim());
      return cats.includes('D') && !cats.includes('DD');
    }
    return hasCategory('Dilution') && !hasCategory('3 Dilution');
  });

  const [procCatB, setProcCatB] = useState(() => {
    if (activeOrder.deptCategory) return activeOrder.deptCategory.includes('B');
    if (initialParsed.generated && initialParsed.part3) {
      const cats = initialParsed.part3.split(',').map(c => c.trim());
      return cats.includes('B');
    }
    return hasCategory('Biochemic') || hasCategory('Bio');
  });
  const [procCatDD, setProcCatDD] = useState(() => {
    if (activeOrder.deptCategory) return activeOrder.deptCategory.includes('DD');
    if (initialParsed.generated && initialParsed.part3) {
      const cats = initialParsed.part3.split(',').map(c => c.trim());
      return cats.includes('DD');
    }
    return hasCategory('3 Dilution') || hasCategory('DD');
  });
  const [procOrderStatus, setProcOrderStatus] = useState(() => {
    const s = activeOrder.status ? activeOrder.status.toLowerCase() : '';
    if (s === 'approved') return 'approve';
    if (s === 'cancelled' || s === 'rejected') return 'reject';
    return '';
  });

  const [procGroupSize, setProcGroupSize] = useState('');
  const [procGroups, setProcGroups] = useState(() => {
    if (Array.isArray(activeOrder.groups) && activeOrder.groups.length > 0) return activeOrder.groups;
    return [];
  });
  const [procRejectionCause, setProcRejectionCause] = useState(activeOrder.rejectionCause || '');
  const [procRemarks, setProcRemarks] = useState(activeOrder.additionalRemarks || '');
  // Date/time when the Order ID was generated (used as PROCESSING DATE & TIME on prints)
  const [procProcessedAt, setProcProcessedAt] = useState(activeOrder.processedAt ? new Date(activeOrder.processedAt) : null);
  // Effect to sync processing states when activeOrder data loads from database
  useEffect(() => {
    if (activeOrder) {
      const parsed = parseOrderId(activeOrder.orderNo || activeOrder.id);
      setProcOrderIdPart1(parsed.part1);
      setProcOrderIdPart2(parsed.part2);
      setProcOrderIdPart3(parsed.part3);
      setIdGenerated(parsed.generated);
      const checkM = activeOrder.deptCategory
        ? activeOrder.deptCategory.includes('M')
        : (parsed.generated && parsed.part3 ? parsed.part3.split(',').map(c => c.trim()).includes('M') : (hasCategory('Tincture') || hasCategory('Mother')));
      setProcCatM(checkM);
      const checkD = activeOrder.deptCategory
        ? (activeOrder.deptCategory.includes('D') && !activeOrder.deptCategory.includes('DD'))
        : (parsed.generated && parsed.part3 ? (parsed.part3.split(',').map(c => c.trim()).includes('D') && !parsed.part3.split(',').map(c => c.trim()).includes('DD')) : (hasCategory('Dilution') && !hasCategory('3 Dilution')));
      setProcCatD(checkD);

      const checkB = activeOrder.deptCategory
        ? activeOrder.deptCategory.includes('B')
        : (parsed.generated && parsed.part3 ? parsed.part3.split(',').map(c => c.trim()).includes('B') : (hasCategory('Biochemic') || hasCategory('Bio')));
      setProcCatB(checkB);
      const checkDD = activeOrder.deptCategory
        ? activeOrder.deptCategory.includes('DD')
        : (parsed.generated && parsed.part3 ? parsed.part3.split(',').map(c => c.trim()).includes('DD') : (hasCategory('3 Dilution') || hasCategory('DD')));
      setProcCatDD(checkDD);
      const s = activeOrder.status ? activeOrder.status.toLowerCase() : '';
      if (s === 'approved') setProcOrderStatus('approve');
      else if (s === 'cancelled' || s === 'rejected') setProcOrderStatus('reject');
      else setProcOrderStatus('');
      if (Array.isArray(activeOrder.groups) && activeOrder.groups.length > 0) {
        setProcGroups(activeOrder.groups);
      } else {
        setProcGroups([]);
      }

      setProcRejectionCause(activeOrder.rejectionCause || '');
      setProcRemarks(activeOrder.additionalRemarks || '');
      setProcProcessedAt(activeOrder.processedAt ? new Date(activeOrder.processedAt) : null);
      setActivePhotoIndex(0);
      setCropSettings({});
    }
  }, [activeOrder?.id, activeOrder?.status, activeOrder?.deptCategory, activeOrder?.groups]);


  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [groupToDelete, setGroupToDelete] = useState(null);
  const [deletingGroup, setDeletingGroup] = useState(false);
  const handleDeleteGroup = (group) => {
    setGroupToDelete(group);
    setDeleteDialogOpen(true);
  };
  const handleDeleteGroupConfirm = async () => {
    if (!groupToDelete) return;
    setDeletingGroup(true);
    const updatedGroups = procGroups.filter(item => item.id !== groupToDelete.id);
    setProcGroups(updatedGroups);
    try {
      const statusParam = activeOrder.status ? activeOrder.status.toLowerCase() : 'pending';
      const response = await fetch(`${API_BASE_URL}/api/orders/${activeOrder.dbId || activeOrder.id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: statusParam,
          groups: updatedGroups
        })
      });
      if (!response.ok) {
        const err = await response.json();
        alert(err.message || 'Failed to update groups in database.');
      }
    } catch (error) {
      console.error('Error updating groups list:', error);
      alert('Error updating groups list in database.');
    } finally {
      setDeletingGroup(false);
      setDeleteDialogOpen(false);
      setGroupToDelete(null);
    }
  };

  const openAttachmentInNewTab = (url) => {
    if (!url) return;
    if (url.startsWith('data:')) {
      try {
        const parts = url.split(';base64,');
        const contentType = parts[0].split(':')[1];
        const raw = window.atob(parts[1]);
        const rawLength = raw.length;
        const uInt8Array = new Uint8Array(rawLength);

        for (let i = 0; i < rawLength; ++i) {
          uInt8Array[i] = raw.charCodeAt(i);
        }

        const blob = new Blob([uInt8Array], { type: contentType });
        const blobUrl = URL.createObjectURL(blob);
        window.open(blobUrl, '_blank');
      } catch (e) {
        console.error("Blob conversion failed:", e);
        const newTab = window.open();
        if (newTab) {
          newTab.document.write(`<iframe src="${url}" style="width:100%; height:100%; border:none;"></iframe>`);
        }
      }
    } else {
      window.open(url, '_blank');
    }
  };

  const handleDownloadAttachment = () => {
    if (!currentPhoto) return;
    const isPdf = currentPhoto.startsWith('data:application/pdf') || currentPhoto.toLowerCase().includes('.pdf') || currentPhoto.startsWith('data:octet-stream');
    const link = document.createElement('a');
    link.href = currentPhoto;
    link.download = `order_attachment_${activeOrder.orderNo || activeOrder.id}_${activePhotoIndex + 1}.${isPdf ? 'pdf' : 'png'}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  const handleDownloadPrintPDF = () => {
    const loadScript = (src) => {
      return new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        document.body.appendChild(script);
      });
    };

    const runPdfGeneration = async () => {
      if (!window.html2canvas) {
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
      }
      if (!window.html2pdf) {
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js');
      }
      generatePDF();
    };

    runPdfGeneration();

    async function generatePDF() {
      const element = document.getElementById('printable-area');
      if (!element) return;

      const outerTable = element.querySelector('.print-layout-table');
      if (!outerTable) return;

      const headerEl = outerTable.querySelector('thead');
      const footerEl = outerTable.querySelector('tfoot');
      if (!headerEl || !footerEl) return;

      try {
        const html2canvas = window.html2canvas;
        const originalStyle = element.getAttribute('style');

        // 1. Force print layout styles temporarily to show all items/photos on print
        const printPages = element.querySelectorAll('.print-page');
        const origPageStyles = [];
        printPages.forEach((page, i) => {
          origPageStyles[i] = page.getAttribute('style');
          page.style.setProperty('aspect-ratio', 'auto', 'important');
          page.style.setProperty('overflow', 'visible', 'important');
          page.style.setProperty('display', 'block', 'important');
          page.style.setProperty('height', 'auto', 'important');
          page.style.setProperty('max-height', 'none', 'important');
          page.style.setProperty('border', 'none', 'important');
          page.style.setProperty('box-shadow', 'none', 'important');
          page.style.setProperty('border-radius', '0', 'important');
        });

        const containers = element.querySelectorAll('.print-images-container');
        const origContainerStyles = [];
        containers.forEach((c, i) => {
          origContainerStyles[i] = c.getAttribute('style');
          c.style.overflow = 'visible';
          c.style.maxHeight = 'none';
          c.style.height = 'auto';
          c.style.padding = '0';
          c.style.setProperty('display', 'block', 'important'); // Fix: force block display to allow page breaking of child images!
        });

        const screenPdfs = element.querySelectorAll('.print-screen-only-pdf');
        const parentMap = new Map();
        screenPdfs.forEach((s) => {
          parentMap.set(s, { parent: s.parentNode, nextSibling: s.nextSibling });
          s.remove();
        });

        const printImages = element.querySelectorAll('.print-image-item');
        const origImgStyles = [];
        printImages.forEach((img, i) => {
          origImgStyles[i] = img.getAttribute('style');
          img.style.setProperty('display', 'block', 'important');
          img.style.setProperty('visibility', 'visible', 'important');
          img.style.setProperty('height', 'auto', 'important');
          img.style.setProperty('width', '100%', 'important');
          img.style.pageBreakInside = 'avoid';
          img.style.breakInside = 'avoid';
        });

        const printImgTags = element.querySelectorAll('.print-image-item img');
        const origImgTagStyles = [];
        printImgTags.forEach((img, i) => {
          origImgTagStyles[i] = img.getAttribute('style');
          img.style.setProperty('width', 'auto', 'important'); // Fix: preserve aspect ratio, do not stretch
          img.style.setProperty('height', '500px', 'important'); // Fix: set fixed height directly so layout engine knows it fits on page 1
          img.style.setProperty('max-width', '100%', 'important');
          img.style.setProperty('max-height', '500px', 'important');
          img.style.setProperty('object-fit', 'contain', 'important');
          img.style.setProperty('display', 'block', 'important');
          img.style.setProperty('margin', '0 auto', 'important'); // Center horizontally
        });

        // Resolve any nested scroll containers
        const allDivs = element.querySelectorAll('div');
        const origDivStyles = [];
        allDivs.forEach((div) => {
          const s = window.getComputedStyle(div);
          if (s.overflowY === 'auto' || s.overflowY === 'scroll' || s.overflow === 'auto' || s.overflow === 'scroll') {
            origDivStyles.push({ 
              element: div, 
              overflow: div.style.overflow, 
              overflowY: div.style.overflowY, 
              height: div.style.height, 
              maxHeight: div.style.maxHeight 
            });
            div.style.overflow = 'visible';
            div.style.overflowY = 'visible';
            div.style.height = 'auto';
            div.style.maxHeight = 'none';
          }
        });

        // 2. Wait 200ms to allow the browser layout engine to paint and render the newly visible images
        await new Promise((resolve) => setTimeout(resolve, 200));

        // 3. Now capture the styled header and footer elements as high-resolution images
        const headerCanvas = await html2canvas(headerEl, { scale: 2, useCORS: true, logging: false });
        const headerImgData = headerCanvas.toDataURL('image/png');

        const footerCanvas = await html2canvas(footerEl, { scale: 2, useCORS: true, logging: false });
        const footerImgData = footerCanvas.toDataURL('image/png');

        // 4. Hide the header/footer in DOM so html2pdf can paginate content without duplicates
        const origHeaderDisplay = headerEl.style.display;
        const origFooterDisplay = footerEl.style.display;
        headerEl.style.display = 'none';
        footerEl.style.display = 'none';

        // Margins in inches: top margin leaves space for header image, bottom leaves space for footer image
        const headerH = incHeader ? 0.95 : 0.15;
        const footerH = 0.55;

        const opt = {
          margin: [headerH, 0.15, footerH, 0.15],
          filename: `${printType === 'attachment' ? 'prescription' : 'order_items'}_${activeOrder.orderNo || activeOrder.id}.pdf`,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { 
            scale: 2, 
            useCORS: true,
            logging: false,
            scrollX: 0,
            scrollY: 0
          },
          jsPDF: { 
            unit: 'in', 
            format: paperSize === 'A4' ? 'a4' : 'letter', 
            orientation: orientation 
          }
        };

        // Determine target capture element: for attachment, bypass layout table and capture container directly
        const captureElement = printType === 'attachment' 
          ? (element.querySelector('.print-images-container') || element)
          : element;

        // 3. Render contents using html2pdf and insert captured header/footer images page by page
        window.html2pdf().set(opt).from(captureElement).toPdf().get('pdf').then((pdf) => {
          // Restore original DOM state immediately
          headerEl.style.display = origHeaderDisplay;
          footerEl.style.display = origFooterDisplay;
          element.setAttribute('style', originalStyle || '');
          printPages.forEach((page, i) => { if (origPageStyles[i]) page.setAttribute('style', origPageStyles[i]); else page.removeAttribute('style'); });
          containers.forEach((c, i) => { if (origContainerStyles[i]) c.setAttribute('style', origContainerStyles[i]); else c.removeAttribute('style'); });
          screenPdfs.forEach((s) => {
            const info = parentMap.get(s);
            if (info && info.parent) {
              info.parent.insertBefore(s, info.nextSibling);
            }
          });
          printImages.forEach((img, i) => { if (origImgStyles[i]) img.setAttribute('style', origImgStyles[i]); else img.removeAttribute('style'); });
          printImgTags.forEach((img, i) => { if (origImgTagStyles[i]) img.setAttribute('style', origImgTagStyles[i]); else img.removeAttribute('style'); });
          origDivStyles.forEach((d) => {
            d.element.style.overflow = d.overflow;
            d.element.style.overflowY = d.overflowY;
            d.element.style.height = d.height;
            d.element.style.maxHeight = d.maxHeight;
          });

          const totalPages = pdf.internal.getNumberOfPages();
          const pageW = pdf.internal.pageSize.getWidth();
          const pageH = pdf.internal.pageSize.getHeight();

          const targetW = pageW - 0.30;
          const headerDrawH = (headerCanvas.height / headerCanvas.width) * targetW;
          const footerDrawH = (footerCanvas.height / footerCanvas.width) * targetW;

          for (let i = 1; i <= totalPages; i++) {
            pdf.setPage(i);

            // Clear header block area
            pdf.setFillColor(255, 255, 255);
            pdf.rect(0, 0, pageW, headerH - 0.02, 'F');

            // Draw header image
            if (incHeader) {
              pdf.addImage(headerImgData, 'PNG', 0.15, 0.08, targetW, headerDrawH);
            }

            // Clear footer block area
            pdf.setFillColor(255, 255, 255);
            pdf.rect(0, pageH - footerH + 0.02, pageW, footerH, 'F');

            // Draw footer image
            pdf.addImage(footerImgData, 'PNG', 0.15, pageH - footerH + 0.12, targetW, footerDrawH);
          }
        }).save();

      } catch (err) {
        console.error('Failed to generate PDF:', err);
        headerEl.style.display = '';
        footerEl.style.display = '';
      }
    }
  };

  const handlePrintAttachment = () => {
    if (!currentPhoto) return;
    const isPdf = currentPhoto.startsWith('data:application/pdf') || currentPhoto.toLowerCase().includes('.pdf') || currentPhoto.startsWith('data:octet-stream');
    if (isPdf) {
      openAttachmentInNewTab(currentPhoto);
      return;
    }
    const printWindow = window.open('', '_blank');
    const c = cropSettings[activePhotoIndex] || { enabled: false, top: 0, right: 0, bottom: 0, left: 0 };
    printWindow.document.write(`
      <html>
        <head>
          <title>Print Attachment - ${activeOrder.orderNo || activeOrder.id} (${activePhotoIndex + 1})</title>
          <style>
            body { margin: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; background: white; }
            img { max-width: 100%; max-height: 100%; object-fit: contain; ${c.enabled ? `clip-path: inset(${c.top}% ${c.right}% ${c.bottom}% ${c.left}%); transform: ${getCropFillTransform(c.left, c.top, c.right, c.bottom)}; transform-origin: top left;` : ''} }
          </style>
        </head>
        <body>
          <img src="${currentPhoto}" onload="window.print(); window.close();" />
        </body>
      </html>
    `);
    printWindow.document.close();
  };


  const [procZoom, setProcZoom] = useState(100);
  const [cropSettings, setCropSettings] = useState({});
  const [imageDims, setImageDims] = useState({});
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const getCropFor = (idx) => cropSettings[idx] || { enabled: false, top: 0, right: 0, bottom: 0, left: 0 };
  const activeCrop = getCropFor(activePhotoIndex);
  const updateActiveCrop = (patch) => {
    setCropSettings(prev => ({
      ...prev,
      [activePhotoIndex]: { ...getCropFor(activePhotoIndex), ...patch }
    }));
  };
  const cropDragRef = useRef(null);

  const getCropArea = () => ({
    left: activeCrop.left,
    top: activeCrop.top,
    right: 100 - activeCrop.right,
    bottom: 100 - activeCrop.bottom
  });

  const setCropArea = (area) => {
    updateActiveCrop({
      left: area.left,
      top: area.top,
      right: 100 - area.right,
      bottom: 100 - area.bottom
    });
  };

  const startCropDrag = (event) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    cropDragRef.current = { x: event.clientX, y: event.clientY, area: getCropArea() };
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

  const autoCropImage = () => {
    if (!currentPhoto) return;
    const isPdf = currentPhoto.startsWith('data:application/pdf') || currentPhoto.toLowerCase().includes('.pdf') || currentPhoto.startsWith('data:octet-stream');
    if (isPdf) return;
    const image = new Image();
    image.onload = () => {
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
        setCropArea({
          left: Math.max(0, (minX / canvas.width) * 100 - pad),
          top: Math.max(0, (minY / canvas.height) * 100 - pad),
          right: Math.min(100, (maxX / canvas.width) * 100 + pad),
          bottom: Math.min(100, (maxY / canvas.height) * 100 + pad)
        });
      }
    };
    image.src = currentPhoto;
  };
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const photoList = Array.isArray(activeOrder.photos) && activeOrder.photos.length > 0
    ? activeOrder.photos
    : (activeOrder.photoUrl ? [activeOrder.photoUrl] : []);
  const currentPhoto = photoList[activePhotoIndex] || activeOrder.photoUrl;

  // Convert base64 PDF to Blob URL so Chrome can render large PDFs in iframes
  const pdfBlobUrl = useMemo(() => {
    if (!currentPhoto) return null;
    const isPdf = currentPhoto.startsWith('data:application/pdf') || currentPhoto.startsWith('data:octet-stream');
    if (!isPdf) return null;
    try {
      const [header, base64Data] = currentPhoto.split(',');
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
  }, [currentPhoto]);

  const [printPhotoList, setPrintPhotoList] = useState([]);
  const [loadingPdf, setLoadingPdf] = useState(false);

  useEffect(() => {
    const loadPhotos = async () => {
      const rawPhotos = Array.isArray(activeOrder.photos) && activeOrder.photos.length > 0
        ? activeOrder.photos
        : (activeOrder.photoUrl ? [activeOrder.photoUrl] : []);

      const processed = [];
      setLoadingPdf(true);

      for (const item of rawPhotos) {
        const isPdf = item && (item.startsWith('data:application/pdf') || item.toLowerCase().includes('.pdf') || item.startsWith('data:octet-stream'));
        if (isPdf) {
          try {
            if (!window.pdfjsLib) {
              await new Promise((resolve) => {
                const script = document.createElement('script');
                script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.min.js';
                script.onload = () => {
                  window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js';
                  resolve();
                };
                document.body.appendChild(script);
              });
            }
            const base64Content = item.split(';base64,')[1];
            const binaryString = window.atob(base64Content);
            const len = binaryString.length;
            const bytes = new Uint8Array(len);
            for (let i = 0; i < len; i++) {
              bytes[i] = binaryString.charCodeAt(i);
            }

            const loadingTask = window.pdfjsLib.getDocument({ data: bytes });
            const pdf = await loadingTask.promise;

            for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
              const page = await pdf.getPage(pageNum);
              const viewport = page.getViewport({ scale: 2.5 }); // High-quality resolution for printing
              const canvas = document.createElement('canvas');
              const context = canvas.getContext('2d');
              canvas.height = viewport.height;
              canvas.width = viewport.width;

              await page.render({ canvasContext: context, viewport: viewport }).promise;
              processed.push(canvas.toDataURL('image/png'));
            }
          } catch (err) {
            console.error('Failed to parse PDF page:', err);
            processed.push(item);
          }
        } else {
          processed.push(item);
        }
      }

      setPrintPhotoList(processed);
      setLoadingPdf(false);
    };

    if (activeOrder) {
      loadPhotos();
    }
  }, [activeOrder]);
  const [groupItems, setGroupItems] = useState([]);

  useEffect(() => {
    const fetchParties = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/parties`);
        if (response.ok) {
          const data = await response.json();
          setDbParties(data);
        }
      } catch (err) {
        console.error('Error fetching parties:', err);
      }
    };
    fetchParties();
  }, []);

  useEffect(() => {
    const fetchGroupItems = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/group-items`);
        if (response.ok) {
          const data = await response.json();
          setGroupItems(data.filter(item => item.status === 'Active' || !item.status));
        }
      } catch (err) {
        console.error('Error fetching group items:', err);
      }
    };
    fetchGroupItems();
  }, []);


  // Print Order States
  const [isPrinting, setIsPrinting] = useState(false);
  const [printType, setPrintType] = useState('attachment');
  const [printAnchorEl, setPrintAnchorEl] = useState(null);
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

  useEffect(() => {
    const handleResize = () => {
      const images = document.querySelectorAll('.print-image-item img');
      images.forEach((img) => {
        const idx = img.getAttribute('data-index');
        if (idx !== null) {
          setImageDims(prev => ({
            ...prev,
            [idx]: { width: img.clientWidth, height: img.clientHeight }
          }));
        }
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const measure = () => {
      const images = document.querySelectorAll('.print-image-item img');
      images.forEach((img) => {
        const idx = img.getAttribute('data-index');
        if (idx !== null) {
          setImageDims(prev => ({
            ...prev,
            [idx]: { width: img.clientWidth, height: img.clientHeight }
          }));
        }
      });
    };
    measure();
    const timer = setTimeout(measure, 150);
    return () => clearTimeout(timer);
  }, [orientation, activePhotoIndex, activeCrop.enabled, printPhotoList]);

  const handleMainPrint = () => {
    window.print();
  };

  const handlePrintItems = () => {
    const orderRemarks = activeOrder.remarks || procRemarks || activeOrder.additionalRemarks || '';
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Order Items list - ${activeOrder.id.split('/')[0]}</title>
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 20px; color: #1e293b; }
            .header-title { font-size: 20px; font-weight: 800; color: #0f172a; margin-bottom: 6px; }
            .header-subtitle { font-size: 12px; color: #64748b; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 0.5px; }
            .meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; padding: 16px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; font-size: 13px; }
            .meta-item { line-height: 1.6; }
            .meta-label { color: #64748b; font-weight: 600; }
            .meta-value { color: #0f172a; font-weight: 700; }
            .remarks-box { margin-top: 20px; padding: 12px 16px; background-color: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 12px; }
            .remarks-label { font-weight: 800; color: #1e293b; margin-right: 6px; }
            table { width: 100%; border-collapse: collapse; margin-top: 10px; }
            th, td { border: 1px solid #e2e8f0; padding: 10px 8px; text-align: left; font-size: 12px; page-break-inside: avoid; }
            th { background-color: #f1f5f9; font-weight: 800; color: #475569; text-transform: uppercase; font-size: 11px; letter-spacing: 0.5px; }
            tr:nth-child(even) { background-color: #f8fafc; }
            @page { margin: 10mm; }
          </style>
        </head>
        <body>
          <div class="header-title">SCD HomoeoLink</div>
          <div class="header-subtitle">Order Items Specification List</div>
          <div class="meta-grid">
            <div class="meta-item">
              <div><span class="meta-label">Order Reference:</span> <span class="meta-value">${activeOrder.id}</span></div>
              <div><span class="meta-label">Order Date:</span> <span class="meta-value">${activeOrder.date} ${activeOrder.time}</span></div>
            </div>
            <div class="meta-item">
              <div><span class="meta-label">Party/Customer:</span> <span class="meta-value">${activeOrder.partyName}</span></div>
              <div><span class="meta-label">Medical Representative:</span> <span class="meta-value">${activeOrder.mrName} (${activeOrder.mrCode || 'MR1258'})</span></div>
            </div>
          </div>
          
          <table>
            <thead>
              <tr>
                <th style="width: 40px">Sl.</th>
                <th>Category</th>
                <th>Item</th>
                <th>Power</th>
                <th>Potency</th>
                <th>MT</th>
                <th>Packing Size</th>
                <th style="text-align: right">Qty.</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              ${orderItems.map((item, idx) => `
                <tr>
                  <td>${idx + 1}</td>
                  <td style="font-weight: 700">${item.category}</td>
                  <td style="font-weight: 700">${item.item || item.name || item.itemName || ''}</td>
                  <td>${item.bio}</td>
                  <td>${item.dilution}</td>
                  <td>${item.mt}</td>
                  <td style="font-weight: 600">${item.packingSize || item.packing || '-'}</td>
                  <td style="text-align: right; font-weight: 800; color: #dc2626">${item.quantity || item.qty || '-'}</td>
                  <td style="color: #64748b">${item.remarks || '-'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          ${orderRemarks ? `
            <div class="remarks-box">
              <span class="remarks-label">ORDER REMARKS:</span> ${orderRemarks}
            </div>
          ` : ''}

          <script>
            window.onload = function() {
              window.print();
              window.close();
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  if (isPrinting) {
    const renderPrintHeader = () => {
      if (!incHeader) return null;
      return (
        <Box sx={{ width: '100%', borderBottom: '1px solid #cbd5e1', bgcolor: '#ffffff', pb: 1 }}>
          <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2 }}>
            {/* LEFT: FROM / TO */}
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 0.2, textAlign: 'left' }}>
              <Typography sx={{ fontSize: '9px', fontWeight: 900, color: '#0f172a', lineHeight: 1.2 }}>
                FROM, <span style={{ textTransform: 'uppercase' }}>{activeParty?.name2 || activeOrder.partyName}</span>
              </Typography>
              {partyAddress && (
                <Typography sx={{ fontSize: '9px', color: '#334155', fontWeight: 600, lineHeight: 1.2 }}>
                  ({partyAddress})
                </Typography>
              )}
              <Typography sx={{ fontSize: '9px', fontWeight: 900, color: '#b71c1c', lineHeight: 1.2 }}>
                TO, DR S C DEB HOMOEO RESEARCH LABORATORY PVT. LTD
              </Typography>
            </Box>
            {/* RIGHT: ASM / SENDING / PROCESSING */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.2, textAlign: 'right', whiteSpace: 'nowrap' }}>
              <Typography sx={{ fontSize: '9px', color: '#334155', fontWeight: 700, lineHeight: 1.2 }}>
                ASM: {activeOrder.mrName} ({activeOrder.mrCode || 'MR1258'})
              </Typography>
              <Typography sx={{ fontSize: '9px', color: '#334155', fontWeight: 700, lineHeight: 1.2 }}>
                SENDING DATE & TIME: {activeOrder.date} {activeOrder.time}
              </Typography>
              <Typography sx={{ fontSize: '9px', color: '#334155', fontWeight: 700, lineHeight: 1.2 }}>
                PROCESSING DATE & TIME: {formatProcDateTime(procProcessedAt)}
              </Typography>
            </Box>
          </Box>
          {/* CENTER: Title */}
          <Box sx={{ py: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Typography sx={{ fontSize: '9px', fontWeight: 900, color: '#1e293b', textTransform: 'uppercase', letterSpacing: 1 }}>
              {printType === 'attachment' ? 'PRESCRIPTION / ATTACHMENT' : 'ORDER ITEM LIST'}
            </Typography>
          </Box>
        </Box>
      );
    };

    const renderPrintFooter = () => {
      const orderRemarks = activeOrder.remarks || procRemarks || activeOrder.additionalRemarks;
      return (
        <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%', boxSizing: 'border-box' }}>
          {orderRemarks && (
            <Box sx={{ px: 2, py: 1, borderTop: '1px dashed #cbd5e1', bgcolor: '#f8fafc', display: 'flex', alignItems: 'flex-start', gap: 1 }}>
              <Typography sx={{ fontSize: '9px', fontWeight: 900, color: '#1e293b', flexShrink: 0 }}>
                REMARKS:
              </Typography>
              <Typography sx={{ fontSize: '9px', fontWeight: 700, color: '#334155', wordBreak: 'break-word' }}>
                {orderRemarks}
              </Typography>
            </Box>
          )}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, px: 2, py: 1.5, borderTop: '1px solid #cbd5e1', bgcolor: '#ffffff', width: '100%', boxSizing: 'border-box' }}>
            {/* LEFT: red small text */}
            <Box sx={{ flex: 1, textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 0.1 }}>
              <Typography sx={{ fontSize: '9px', color: '#dc2626', fontWeight: 700, lineHeight: 1.2 }}>
                *Orders can be submitted via the web portal
              </Typography>
              <Typography sx={{ fontSize: '9px', color: '#dc2626', fontWeight: 700, lineHeight: 1.2 }}>
                no customer signature required.
              </Typography>
            </Box>
            {/* CENTER: ORDER ID pill (only when Footer checkbox on) */}
            {incFooter && (
              <Box sx={{ flexShrink: 0, py: 0.6, px: 2.5, border: '1px solid #cbd5e1', borderRadius: 20, bgcolor: '#f8fafc', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Typography sx={{ fontSize: '9px', fontWeight: 900, color: '#0f172a', letterSpacing: 0.5, textTransform: 'uppercase' }}>
                  ORDER ID: {procOrderIdPart1 || '-'}/{procOrderIdPart2 || '-'}/{procOrderIdPart3 || '-'}
                </Typography>
              </Box>
            )}
            {/* RIGHT: lab name + signature text (only when Signature & Stamp checkbox on) */}
            {incSig && (
              <Box sx={{ flex: 1, textAlign: 'right', display: 'flex', flexDirection: 'column', gap: 0.1 }}>
                <Typography sx={{ fontSize: '9px', color: '#1e293b', fontWeight: 800, lineHeight: 1.2 }}>
                  Dr. S. C. Deb Homoeo Research Laboratory (Pvt.) Ltd.
                </Typography>
                <Typography sx={{ fontSize: '9px', color: '#64748b', fontWeight: 700, lineHeight: 1.2 }}>
                  Order Processing: Signature &amp; Stamp
                </Typography>
              </Box>
            )}
          </Box>
        </Box>
      );
    };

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
            {/* Dynamic CSS Print Style/Screen block */}
            <style>{`
              /* On screen: hide all images except the active one */
              @media screen {
                .print-image-item {
                  display: none !important;
                }
                .print-image-item.active {
                  display: flex !important;
                }
                .print-images-container.has-pdf .print-image-item {
                  display: none !important;
                }
                .print-screen-only-pdf {
                  display: block !important;
                  width: 100% !important;
                  height: 600px !important;
                }
              }
/* Override index.css absolute position and height limits on print */
               @page {
                 size: auto;
                 margin: 0;
               }
               @media print {
                 .print-screen-only-pdf {
                   display: none !important;
                 }
                 .print-image-item:not(.is-cropped) {
                   display: block !important;
                   width: 100% !important;
                   margin-bottom: 24px !important;
                   page-break-inside: avoid !important;
                   break-inside: avoid !important;
                 }
                 .print-image-item.is-cropped {
                   display: block !important;
                   margin-bottom: 24px !important;
                   page-break-inside: avoid !important;
                   break-inside: avoid !important;
                 }
                 .print-image-item:not(.is-cropped) img {
                   width: auto !important;
                   height: auto !important;
                   max-width: 100% !important;
                   max-height: 820px !important;
                   display: block !important;
                   margin: 0 auto !important;
                   object-fit: contain !important;
                 }
                 html body #printable-area {
                   height: auto !important;
                   position: absolute !important;
                   left: 0 !important;
                   top: 0 !important;
                   width: 100% !important;
                   background: white !important;
                   overflow: visible !important;
                   display: block !important;
                 }
                 .print-page {
                  height: auto !important;
                  aspect-ratio: auto !important;
                  overflow: visible !important;
                  display: block !important;
                  box-shadow: none !important;
                  border: none !important;
                  margin: 0 !important;
                  padding: 12mm 12mm 2px 12mm !important;
                  box-sizing: border-box !important;
                }
                .print-images-container {
                  overflow: visible !important;
                  height: auto !important;
                  display: block !important;
                  width: 100% !important;
                }
                .print-layout-table {
                  width: 100% !important;
                  border-collapse: collapse !important;
                  border: none !important;
                  margin: 0 !important;
                  padding: 0 !important;
                }
                .print-layout-table > thead > tr > td,
                .print-layout-table > tbody > tr > td,
                .print-layout-table > tfoot > tr > td {
                  padding: 0 !important;
                  border: none !important;
                }
                #printable-area .print-layout-table tbody table tbody tr {
                  page-break-inside: avoid !important;
                  break-inside: avoid !important;
                }
              }
            `}</style>
            <Box sx={{ position: 'relative', width: '100%', '@media print': { position: 'static' } }}>
              <Box
                id="printable-area"
                sx={{
                  width: '100%',
                  bgcolor: 'transparent',
                  transition: 'all 0.3s ease'
                }}
              >
                {printType === 'attachment' ? (
                  <Box
                    className="print-page active"
                    sx={{
                      width: '100%',
                      aspectRatio: orientation === 'portrait' ? '1 / 1.414' : '1.414 / 1',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      bgcolor: '#ffffff',
                      border: '1px solid #cbd5e1',
                      borderRadius: 2.5,
                      boxShadow: '0 4px 10px rgba(0,0,0,0.03)',
                      overflow: 'hidden',
                      '@media print': {
                        border: 'none !important',
                        borderRadius: '0 !important',
                        boxShadow: 'none !important',
                        aspectRatio: 'auto !important',
                        overflow: 'visible !important',
                        height: 'auto !important'
                      }
                    }}
                  >
                    <table className="print-layout-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr>
                          <td>
                            {renderPrintHeader()}
                          </td>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            {/* Images container (CSS controls screen/print display) */}
                            {(() => {
                              const isCurrentAttachmentPdf = currentPhoto && (currentPhoto.startsWith('data:application/pdf') || currentPhoto.toLowerCase().includes('.pdf') || currentPhoto.startsWith('data:octet-stream'));
                              return (
                                <Box
                                  className={`print-images-container ${isCurrentAttachmentPdf ? 'has-pdf' : ''}`}
                                  sx={{
                                    flexGrow: 1,
                                    p: 2,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 3,
                                    bgcolor: '#ffffff',
                                    overflowY: 'auto'
                                  }}
                                >
                                  {printPhotoList.length === 0 ? (
                                    <Box sx={{ p: 2, textAlign: 'center', color: '#94a3b8', width: '100%' }}>
                                      <Typography sx={{ fontSize: '0.75rem', fontWeight: 600 }}>{loadingPdf ? 'Loading PDF pages...' : 'No Attachment'}</Typography>
                                    </Box>
                                  ) : (
                                    (() => {
                                      const isCurrentAttachmentPdf = currentPhoto && (currentPhoto.startsWith('data:application/pdf') || currentPhoto.toLowerCase().includes('.pdf') || currentPhoto.startsWith('data:octet-stream'));
                                      return (
                                        <>
                                          {/* Screen View: Show interactive iframe if PDF is active */}
                                          {isCurrentAttachmentPdf && (
                                            <Box
                                              className="print-screen-only-pdf"
                                              sx={{
                                                width: '100%',
                                                height: '600px',
                                                display: { xs: 'block', print: 'none' }
                                              }}
                                            >
                                              <iframe
                                                src={pdfBlobUrl || currentPhoto}
                                                title="PDF Screen Preview"
                                                style={{
                                                  width: '100%',
                                                  height: '100%',
                                                  border: 'none',
                                                  display: 'block'
                                                }}
                                              />
                                            </Box>
                                          )}

                                          {/* Print View & Screen View (for non-PDFs / print images) */}
                                          {printPhotoList.map((photoUrl, index) => {
                                            const crop = getCropFor(index);
                                            const isCropped = crop.enabled && (crop.top > 0 || crop.bottom > 0 || crop.left > 0 || crop.right > 0);

                                            return (
                                              <Box
                                                key={index}
                                                className={`print-image-item ${index === activePhotoIndex ? 'active' : ''} ${isCropped ? 'is-cropped' : ''}`}
                                                sx={{
                                                  width: '100%',
                                                  overflow: 'hidden',
                                                  position: 'relative',
                                                  display: isCurrentAttachmentPdf
                                                    ? { xs: 'none', print: 'block' }
                                                    : (index === activePhotoIndex ? 'flex' : 'none'),
                                                  justifyContent: 'center',
                                                  alignItems: 'center',
                                                  pageBreakInside: 'avoid',
                                                  breakInside: 'avoid',
                                                  mx: 'auto'
                                                }}
                                              >
                                                <img
                                                  src={photoUrl}
                                                  data-index={index}
                                                  alt={`Prescription Page ${index + 1}`}
                                                  style={{
                                                    width: '100%',
                                                    height: 'auto',
                                                    display: 'block',
                                                    objectFit: 'contain',
                                                    clipPath: isCropped ? `inset(${crop.top}% ${crop.right}% ${crop.bottom}% ${crop.left}%)` : 'none',
                                                    transform: isCropped ? getCropFillTransform(crop.left, crop.top, crop.right, crop.bottom) : 'none',
                                                    transformOrigin: 'top left'
                                                  }}
                                                />
                                              </Box>
                                            );
                                          })}
                                        </>
                                      );
                                    })()
                                  )}
                                </Box>
                              );
                            })()}
                          </td>
                        </tr>
                      </tbody>
                      <tfoot>
                        <tr>
                          <td>
                            {renderPrintFooter()}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </Box>
                ) : (
                  <Box
                    className="print-page active"
                    sx={{
                      width: '100%',
                      aspectRatio: orientation === 'portrait' ? '1 / 1.414' : '1.414 / 1',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      bgcolor: '#ffffff',
                      border: '1px solid #cbd5e1',
                      borderRadius: 2.5,
                      boxShadow: '0 4px 10px rgba(0,0,0,0.03)',
                      overflow: 'hidden',
                      '@media print': {
                        border: 'none !important',
                        borderRadius: '0 !important',
                        boxShadow: 'none !important',
                        aspectRatio: 'auto !important',
                        overflow: 'visible !important',
                        height: 'auto !important'
                      }
                    }}
                  >
                    <table className="print-layout-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr>
                          <td>
                            {renderPrintHeader()}
                          </td>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            {/* Order Items Specification List Area */}
                            <Box sx={{ p: 3, flexGrow: 1, bgcolor: '#ffffff', overflowY: 'auto' }}>
                              <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '0' }}>
                                <thead>
                                  <tr>
                                    <th style={{ border: '1px solid #cbd5e1', padding: '8px 6px', textAlign: 'left', fontSize: '10px', fontWeight: 800, backgroundColor: '#f8fafc', color: '#475569', textTransform: 'uppercase' }}>Sl.</th>
                                    <th style={{ border: '1px solid #cbd5e1', padding: '8px 6px', textAlign: 'left', fontSize: '10px', fontWeight: 800, backgroundColor: '#f8fafc', color: '#475569', textTransform: 'uppercase' }}>Category</th>
                                    <th style={{ border: '1px solid #cbd5e1', padding: '8px 6px', textAlign: 'left', fontSize: '10px', fontWeight: 800, backgroundColor: '#f8fafc', color: '#475569', textTransform: 'uppercase' }}>Item</th>
                                    <th style={{ border: '1px solid #cbd5e1', padding: '8px 6px', textAlign: 'left', fontSize: '10px', fontWeight: 800, backgroundColor: '#f8fafc', color: '#475569', textTransform: 'uppercase' }}>Power</th>
                                    <th style={{ border: '1px solid #cbd5e1', padding: '8px 6px', textAlign: 'left', fontSize: '10px', fontWeight: 800, backgroundColor: '#f8fafc', color: '#475569', textTransform: 'uppercase' }}>Potency</th>
                                    <th style={{ border: '1px solid #cbd5e1', padding: '8px 6px', textAlign: 'left', fontSize: '10px', fontWeight: 800, backgroundColor: '#f8fafc', color: '#475569', textTransform: 'uppercase' }}>MT</th>
                                    <th style={{ border: '1px solid #cbd5e1', padding: '8px 6px', textAlign: 'left', fontSize: '10px', fontWeight: 800, backgroundColor: '#f8fafc', color: '#475569', textTransform: 'uppercase' }}>Pkg. Size</th>
                                    <th style={{ border: '1px solid #cbd5e1', padding: '8px 6px', textAlign: 'right', fontSize: '10px', fontWeight: 800, backgroundColor: '#f8fafc', color: '#475569', textTransform: 'uppercase' }}>Qty.</th>
                                    <th style={{ border: '1px solid #cbd5e1', padding: '8px 6px', textAlign: 'left', fontSize: '10px', fontWeight: 800, backgroundColor: '#f8fafc', color: '#475569', textTransform: 'uppercase' }}>Remarks</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {orderItems.map((item, idx) => (
                                    <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                                      <td style={{ border: '1px solid #e2e8f0', padding: '8px 6px', fontSize: '11px', textAlign: 'left' }}>{idx + 1}</td>
                                      <td style={{ border: '1px solid #e2e8f0', padding: '8px 6px', fontSize: '11px', fontWeight: 700, color: '#1e293b', textAlign: 'left' }}>{item.category}</td>
                                      <td style={{ border: '1px solid #e2e8f0', padding: '8px 6px', fontSize: '11px', fontWeight: 700, textAlign: 'left' }}>{item.item || item.name || item.itemName || ''}</td>
                                      <td style={{ border: '1px solid #e2e8f0', padding: '8px 6px', fontSize: '11px', textAlign: 'left' }}>{item.bio}</td>
                                      <td style={{ border: '1px solid #e2e8f0', padding: '8px 6px', fontSize: '11px', textAlign: 'left' }}>{item.dilution}</td>
                                      <td style={{ border: '1px solid #e2e8f0', padding: '8px 6px', fontSize: '11px', textAlign: 'left' }}>{item.mt}</td>
                                      <td style={{ border: '1px solid #e2e8f0', padding: '8px 6px', fontSize: '11px', fontWeight: 600, textAlign: 'left' }}>{item.packingSize || item.packing || '-'}</td>
                                      <td style={{ border: '1px solid #e2e8f0', padding: '8px 6px', fontSize: '11px', textAlign: 'right', fontWeight: 800, color: '#dc2626' }}>{item.quantity || item.qty || '-'}</td>
                                      <td style={{ border: '1px solid #e2e8f0', padding: '8px 6px', fontSize: '11px', color: '#64748b', textAlign: 'left' }}>{item.remarks}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </Box>
                          </td>
                        </tr>
                      </tbody>
                      <tfoot>
                        <tr>
                          <td>
                            {renderPrintFooter()}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </Box>
                )}
              </Box>

              {/* Floating Overlay Navigation Arrows (Only on screen, when there are multiple photos) */}
              {printType === 'attachment' && photoList.length > 1 && (
                <>
                  {/* Left Arrow */}
                  <IconButton
                    disabled={activePhotoIndex === 0}
                    onClick={() => setActivePhotoIndex(prev => prev - 1)}
                    sx={{
                      position: 'absolute',
                      left: 12,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      bgcolor: 'rgba(255, 255, 255, 0.85)',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                      color: '#1e293b',
                      zIndex: 2,
                      border: '1px solid #e2e8f0',
                      '&:hover': {
                        bgcolor: 'rgba(255, 255, 255, 0.95)',
                        transform: 'translateY(-50%) scale(1.08)',
                      },
                      '&:disabled': {
                        opacity: 0,
                        pointerEvents: 'none'
                      },
                      '@media print': { display: 'none' },
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <NavigateBeforeIcon sx={{ fontSize: 24 }} />
                  </IconButton>

                  {/* Right Arrow */}
                  <IconButton
                    disabled={activePhotoIndex >= photoList.length - 1}
                    onClick={() => setActivePhotoIndex(prev => prev + 1)}
                    sx={{
                      position: 'absolute',
                      right: 12,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      bgcolor: 'rgba(255, 255, 255, 0.85)',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                      color: '#1e293b',
                      zIndex: 2,
                      border: '1px solid #e2e8f0',
                      '&:hover': {
                        bgcolor: 'rgba(255, 255, 255, 0.95)',
                        transform: 'translateY(-50%) scale(1.08)',
                      },
                      '&:disabled': {
                        opacity: 0,
                        pointerEvents: 'none'
                      },
                      '@media print': { display: 'none' },
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <NavigateNextIcon sx={{ fontSize: 24 }} />
                  </IconButton>

                  {/* Page indicator overlay at bottom center */}
                  <Box sx={{
                    position: 'absolute',
                    bottom: 12,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    bgcolor: 'rgba(30, 41, 59, 0.85)',
                    color: 'white',
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 1.5,
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    zIndex: 2,
                    '@media print': { display: 'none' }
                  }}>
                    Page {activePhotoIndex + 1} of {photoList.length}
                  </Box>
                </>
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

              {/* Crop Controls — moved to the fullscreen view; crop set there applies here in print */}
              {/* {printType === 'attachment' && (
                <Box sx={{ textAlign: 'left', borderTop: '1px solid #e2e8f0', pt: 2 }}>
                  <FormControlLabel
                    control={<Checkbox size="small" checked={cropEnabled} onChange={(e) => setCropEnabled(e.target.checked)} />}
                    label={<Typography sx={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b' }}>Crop Image</Typography>}
                  />
                  {cropEnabled && (
                    <Box sx={{ mt: 1.5, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                      {[
                        { label: 'Top', val: cropTop, set: setCropTop },
                        { label: 'Right', val: cropRight, set: setCropRight },
                        { label: 'Bottom', val: cropBottom, set: setCropBottom },
                        { label: 'Left', val: cropLeft, set: setCropLeft }
                      ].map(({ label, val, set }) => (
                        <Box key={label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#475569', minWidth: 50 }}>{label}</Typography>
                          <input
                            type="range"
                            min={0}
                            max={50}
                            step={1}
                            value={val}
                            onChange={(e) => set(Number(e.target.value))}
                            style={{ flexGrow: 1, accentColor: '#0d47a1' }}
                          />
                          <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', minWidth: 30, textAlign: 'right' }}>{val}%</Typography>
                        </Box>
                      ))}
                      <Button
                        size="small"
                        variant="text"
                        onClick={() => { setCropTop(0); setCropRight(0); setCropBottom(0); setCropLeft(0); }}
                        sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#d32f2f', textTransform: 'none', alignSelf: 'flex-start', p: 0, minHeight: 0, '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' } }}
                      >
                        Reset Crop
                      </Button>
                    </Box>
                  )}
                </Box>
              )} */}
              {/* Mini Preview Thumbnail */}
              <Box sx={{ textAlign: 'left' }}>
                <Typography sx={{ fontSize: '0.78rem', fontWeight: 800, color: '#1e293b', mb: 1 }}>
                  Preview
                </Typography>
                <Box sx={{ border: '1px solid #cbd5e1', borderRadius: 2, p: 1, bgcolor: '#f8fafc', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <Box sx={{ width: 90, height: 110, border: '1px solid #94a3b8', bgcolor: 'white', p: 0.5, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}>
                    {incHeader && <Box sx={{ height: 4, bgcolor: '#cbd5e1', mb: 0.5 }} />}
                    <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
                      {printType === 'attachment' ? (
                        !currentPhoto ? (
                          <Typography sx={{ fontSize: '0.5rem', color: '#94a3b8', fontWeight: 600 }}>No Photo</Typography>
                        ) : (
                          (() => {
                            const isPdf = currentPhoto.startsWith('data:application/pdf') || currentPhoto.toLowerCase().includes('.pdf') || currentPhoto.startsWith('data:octet-stream');
                            return isPdf ? (
                              <Typography sx={{ fontSize: '0.65rem', color: '#b71c1c', fontWeight: 800 }}>PDF</Typography>
                            ) : (
                              <img src={currentPhoto} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', clipPath: activeCrop.enabled ? `inset(${activeCrop.top}% ${activeCrop.right}% ${activeCrop.bottom}% ${activeCrop.left}%)` : 'none', transform: activeCrop.enabled ? getCropFillTransform(activeCrop.left, activeCrop.top, activeCrop.right, activeCrop.bottom) : 'none', transformOrigin: 'top left' }} />
                            );
                          })()
                        )
                      ) : (
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.4, width: '100%', px: 0.5 }}>
                          <Box sx={{ height: 2, bgcolor: '#94a3b8', width: '100%' }} />
                          <Box sx={{ height: 2, bgcolor: '#cbd5e1', width: '90%' }} />
                          <Box sx={{ height: 2, bgcolor: '#cbd5e1', width: '80%' }} />
                          <Box sx={{ height: 2, bgcolor: '#cbd5e1', width: '95%' }} />
                          <Box sx={{ height: 2, bgcolor: '#cbd5e1', width: '85%' }} />
                        </Box>
                      )}
                    </Box>
                    {incFooter && <Box sx={{ height: 4, bgcolor: '#fca5a5', border: '0.5px solid #ef4444', mt: 0.5 }} />}
                  </Box>
                </Box>
              </Box>

              {/* Action Buttons */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mt: 1 }}>
                <Button
                  variant="contained"
                  onClick={handleMainPrint}
                  startIcon={<PrintIcon />}
                  sx={{ bgcolor: '#0d47a1', color: 'white', textTransform: 'none', fontWeight: 800, fontSize: '0.85rem', height: 40, borderRadius: 2.5, boxShadow: 'none', '&:hover': { bgcolor: '#002171', boxShadow: 'none' } }}
                >
                  Print
                </Button>
                <Button
                  variant="outlined"
                  onClick={handleDownloadPrintPDF}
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
                { id: 1, name: 'M', size: '30 ml', count: 1, remarks: '' },
                { id: 2, name: 'D', size: '100 ml', count: 1, remarks: '' },
                { id: 3, name: 'B', size: '25 GM', count: 1, remarks: '' }
              ]);
              setProcCatM(true);
              setProcCatD(true);
              setProcCatB(false);
              setProcCatDD(false);
              setIdGenerated(false);
            }}
            startIcon={<RefreshIcon />}
            sx={{ borderColor: '#cbd5e1', color: '#475569', fontSize: '0.8rem', fontWeight: 700, borderRadius: 2.5, textTransform: 'none', px: 2, height: 38, '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' } }}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            disabled={procOrderStatus !== 'approve' || idGenerated}
            onClick={async () => {
              let targetPart1 = '';
              if (activeOrder.orderNo) {
                targetPart1 = activeOrder.orderNo.split('/')[0];
              } else {
                try {
                  const res = await fetch(`${API_BASE_URL}/api/orders/next-seq-no`);
                  if (res.ok) {
                    const data = await res.json();
                    targetPart1 = data.nextNo || 'SCDORD001';
                  } else {
                    targetPart1 = 'SCDORD001';
                  }
                } catch (err) {
                  targetPart1 = 'SCDORD001';
                }
              }

              const dateParts = activeOrder.date ? activeOrder.date.split(' ') : ['19', 'Jul', '2026'];
              const monthMap = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' };
              const d = dateParts[0] || '19';
              const m = monthMap[dateParts[1]] || '07';
              const y = dateParts[2] || '2026';
              const targetPart2 = `${d}-${m}-${y}`;

              setProcOrderIdPart1(targetPart1);
              setProcOrderIdPart2(targetPart2);
              setIdGenerated(true);
              const generatedId = `${targetPart1}/${targetPart2}/${procOrderIdPart3}`;
              const processedAt = new Date();
              setProcProcessedAt(processedAt);

              try {
                const response = await fetch(`${API_BASE_URL}/api/orders/${activeOrder.dbId || activeOrder.id}/status`, {
                  method: 'PUT',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    orderNo: generatedId,
                    status: 'approved',
                    processedAt,
                    processedBy: userName || userId
                  })
                });
                if (response.ok) {
                  const pBy = userName || userId;
                  if (orders && setOrders) {
                    setOrders(orders.map(o => (o.dbId || o.id) === (activeOrder.dbId || activeOrder.id) ? { ...o, orderNo: generatedId, status: 'Approved', processedBy: pBy } : o));
                  }
                  if (setSelectedOrder) {
                    setSelectedOrder(prev => prev ? { ...prev, orderNo: generatedId, status: 'Approved', processedBy: pBy } : prev);
                  }
                } else {
                  const err = await response.json();
                  alert(err.message || 'Failed to save generated Order ID.');
                }
              } catch (error) {
                alert('Error saving generated Order ID to database.');
              }
            }}
            startIcon={<TaskAltIcon />}
            sx={{
              bgcolor: '#d32f2f',
              color: 'white',
              fontSize: '0.8rem',
              fontWeight: 800,
              borderRadius: 2.5,
              textTransform: 'none',
              px: 2.5,
              height: 38,
              boxShadow: 'none',
              '&:hover': { bgcolor: '#b71c1c', boxShadow: 'none' },
              '&.Mui-disabled': { bgcolor: '#f1f5f9', color: '#94a3b8' }
            }}
          >
            Generate Order ID
          </Button>
          <Button
            variant="outlined"
            disabled={!activeOrder || activeOrder.status?.toLowerCase() === 'pending'}
            onClick={(e) => setPrintAnchorEl(e.currentTarget)}
            startIcon={<PrintIcon />}
            endIcon={<KeyboardArrowDownIcon />}
            sx={{
              borderColor: '#cbd5e1',
              color: '#475569',
              fontSize: '0.8rem',
              fontWeight: 700,
              borderRadius: 2.5,
              textTransform: 'none',
              px: 2,
              height: 38,
              '&:hover': { borderColor: '#94a3b8', bgcolor: '#f8fafc' },
              '&.Mui-disabled': { borderColor: '#e2e8f0', color: '#cbd5e1' }
            }}
          >
            Print Order
          </Button>
          <Menu
            anchorEl={printAnchorEl}
            open={Boolean(printAnchorEl)}
            onClose={() => setPrintAnchorEl(null)}
            PaperProps={{
              sx: {
                borderRadius: 2,
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                border: '1px solid #e2e8f0',
                '& .MuiMenuItem-root': {
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  py: 1,
                  px: 2,
                  color: '#475569',
                  '&:hover': { bgcolor: '#f8fafc', color: '#d32f2f' }
                }
              }
            }}
          >
            <MenuItem onClick={() => { setPrintAnchorEl(null); setPrintType('attachment'); setIsPrinting(true); }}>
              Print Attachment / Prescription
            </MenuItem>
            <MenuItem onClick={() => { setPrintAnchorEl(null); setPrintType('items'); setIsPrinting(true); }}>
              Print Items List
            </MenuItem>
          </Menu>
        </Box>
      </Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '24px', width: '100%', mt: 1 }}>
        {/* Left side: View Order Card & MR Entered Items */}
        <Box sx={{ width: { xs: '100%', md: '38%' }, minWidth: '320px', display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 4, boxShadow: 'none', display: 'flex', flexDirection: 'column' }}>
            {/* Section Header */}
            <Box sx={{ p: 2.5, borderBottom: '1px solid #f1f5f9' }}>
              <Typography sx={{ fontWeight: 800, fontSize: '0.85rem', color: '#475569', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                View Order
              </Typography>
            </Box>
            {/* Image Viewer Toolbar */}
            <Box sx={{ px: 2.5, py: 1.2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #f1f5f9', bgcolor: '#f8fafc' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton size="small" onClick={() => setProcZoom(prev => Math.min(prev + 20, 200))} sx={{ bgcolor: 'white', border: '1px solid #e2e8f0' }}>
                  <ZoomInIcon sx={{ fontSize: 16 }} />
                </IconButton>
                <IconButton
                  size="small"
                  disabled={activePhotoIndex === 0}
                  onClick={() => setActivePhotoIndex(prev => prev - 1)}
                  sx={{ bgcolor: 'white', border: '1px solid #e2e8f0', '&:disabled': { opacity: 0.4 } }}
                >
                  <NavigateBeforeIcon sx={{ fontSize: 16 }} />
                </IconButton>
                <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569', minWidth: '40px', textAlign: 'center' }}>
                  {photoList.length > 0 ? `${activePhotoIndex + 1} / ${photoList.length}` : '0 / 0'}
                </Typography>
                <IconButton
                  size="small"
                  disabled={activePhotoIndex >= photoList.length - 1}
                  onClick={() => setActivePhotoIndex(prev => prev + 1)}
                  sx={{ bgcolor: 'white', border: '1px solid #e2e8f0', '&:disabled': { opacity: 0.4 } }}
                >
                  <NavigateNextIcon sx={{ fontSize: 16 }} />
                </IconButton>
                <IconButton size="small" onClick={() => setProcZoom(prev => Math.max(prev - 20, 60))} sx={{ bgcolor: 'white', border: '1px solid #e2e8f0' }}>
                  <ZoomOutIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton size="small" onClick={() => currentPhoto && setIsFullscreenOpen(true)} sx={{ bgcolor: 'white', border: '1px solid #e2e8f0', title: 'View Fullscreen' }}>
                  <FullscreenIcon sx={{ fontSize: 16 }} />
                </IconButton>
                {/* <IconButton
                  size="small"
                  disabled={!currentPhoto}
                  onClick={handleDownloadAttachment}
                  sx={{ bgcolor: 'white', border: '1px solid #e2e8f0', '&:disabled': { opacity: 0.5 } }}
                >
                  <GetAppIcon sx={{ fontSize: 16 }} />
                </IconButton>
                <IconButton
                  size="small"
                  disabled={!currentPhoto}
                  onClick={handlePrintAttachment}
                  sx={{ bgcolor: 'white', border: '1px solid #e2e8f0', '&:disabled': { opacity: 0.5 } }}
                >
                  <PrintIcon sx={{ fontSize: 16 }} />
                </IconButton> */}
              </Box>
            </Box>
            {/* Image Viewport */}
            <Box sx={{ p: 2, flexGrow: 1, bgcolor: '#ffffff', position: 'relative' }}>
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
                {!currentPhoto ? (
                  <Box sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                    minHeight: '300px',
                    width: '100%',
                    bgcolor: '#f1f5f9',
                    color: '#94a3b8',
                    p: 3,
                    textAlign: 'center'
                  }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '8px' }}>
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                    <Typography sx={{ fontWeight: 700, fontSize: '0.8rem', color: '#64748b' }}>
                      No Prescription / Attachment Uploaded
                    </Typography>
                    <Typography sx={{ fontSize: '0.68rem', color: '#94a3b8', mt: 0.5 }}>
                      This order was placed manually with text specifications only.
                    </Typography>
                  </Box>
                ) : (
                  (() => {
                    const isPdf = currentPhoto.startsWith('data:application/pdf') || currentPhoto.toLowerCase().includes('.pdf') || currentPhoto.startsWith('data:octet-stream');
                    return isPdf ? (
                      <iframe
                        src={pdfBlobUrl || currentPhoto}
                        title="Doctor Prescription PDF"
                        style={{
                          width: '100%',
                          height: '100%',
                          border: 'none',
                          display: 'block'
                        }}
                      />
                    ) : (
                      <img
                        src={currentPhoto}
                        alt="Doctor Prescription Order"
                        style={{
                          width: '100%',
                          height: 'auto',
                          transform: activeCrop.enabled
                            ? `scale(${procZoom / 100}) ${getCropFillTransform(activeCrop.left, activeCrop.top, activeCrop.right, activeCrop.bottom)}`
                            : `scale(${procZoom / 100})`,
                          transformOrigin: 'top left',
                          transition: 'transform 0.2s ease-in-out',
                          objectFit: 'contain',
                          clipPath: activeCrop.enabled ? `inset(${activeCrop.top}% ${activeCrop.right}% ${activeCrop.bottom}% ${activeCrop.left}%)` : 'none'
                        }}
                      />
                    );
                  })()
                )}
              </Box>
              {/* Floating Overlay Navigation Arrows */}
              {photoList.length > 1 && (
                <>
                  {/* Left Arrow */}
                  <IconButton
                    disabled={activePhotoIndex === 0}
                    onClick={() => setActivePhotoIndex(prev => prev - 1)}
                    sx={{
                      position: 'absolute',
                      left: 24,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      bgcolor: 'rgba(255, 255, 255, 0.85)',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                      color: '#1e293b',
                      zIndex: 2,
                      border: '1px solid #e2e8f0',
                      '&:hover': {
                        bgcolor: 'rgba(255, 255, 255, 0.95)',
                        transform: 'translateY(-50%) scale(1.08)',
                      },
                      '&:disabled': {
                        opacity: 0,
                        pointerEvents: 'none'
                      },
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <NavigateBeforeIcon sx={{ fontSize: 24 }} />
                  </IconButton>
                  {/* Right Arrow */}
                  <IconButton
                    disabled={activePhotoIndex >= photoList.length - 1}
                    onClick={() => setActivePhotoIndex(prev => prev + 1)}
                    sx={{
                      position: 'absolute',
                      right: 24,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      bgcolor: 'rgba(255, 255, 255, 0.85)',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                      color: '#1e293b',
                      zIndex: 2,
                      border: '1px solid #e2e8f0',
                      '&:hover': {
                        bgcolor: 'rgba(255, 255, 255, 0.95)',
                        transform: 'translateY(-50%) scale(1.08)',
                      },
                      '&:disabled': {
                        opacity: 0,
                        pointerEvents: 'none'
                      },
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <NavigateNextIcon sx={{ fontSize: 24 }} />
                  </IconButton>
                </>
              )}
            </Box>

            {/* Footer metadata info */}
            <Box sx={{ p: 2, borderTop: '1px solid #e2e8f0', bgcolor: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography sx={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>
                  File Info: <strong>{currentPhoto ? `Attached Order Photo (${activePhotoIndex + 1}/${photoList.length})` : 'No Attachment'}</strong>
                </Typography>
                <Typography sx={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>
                  Uploaded: <strong>{activeOrder.date} {activeOrder.time}</strong>
                </Typography>
              </Box>
              <IconButton size="small">
                <InfoIcon sx={{ fontSize: 16, color: '#94a3b8' }} />
              </IconButton>
            </Box>
          </Card>
          {/* MR Entered Items Table Card */}
          <Card sx={{ border: '1px solid #e2e8f0', borderRadius: 4, boxShadow: 'none', p: 2.5 }}>
            <Typography sx={{ fontWeight: 800, fontSize: '0.85rem', color: '#475569', mb: 2, textTransform: 'uppercase', letterSpacing: 0.5 }}>
              Items
            </Typography>
            <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 2, overflowX: 'auto' }}>
              <Table size="small" sx={{ minWidth: 600 }}>
                <TableHead sx={{ bgcolor: '#f8fafc' }}>
                  <TableRow>
                    {['Sl.', 'Category', 'Item', 'Remarks', 'Power', 'Potency', 'MT', 'Pkg.', 'Qty.'].map(h => (
                      <TableCell key={h} sx={{ color: '#475569', fontWeight: 800, fontSize: '0.7rem', py: 1, px: 0.8 }}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {orderItems.map((item, idx) => (
                    <TableRow key={idx}>
                      <TableCell sx={{ fontSize: '0.74rem', py: 0.8, px: 0.8 }}>{idx + 1}</TableCell>
                      <TableCell sx={{ fontSize: '0.74rem', py: 0.8, px: 0.8, fontWeight: 700, color: '#1e293b' }}>{item.category}</TableCell>
                      <TableCell sx={{ fontSize: '0.74rem', py: 0.8, px: 0.8, fontWeight: 700 }}>{item.item || item.name || item.itemName || ''}</TableCell>
                      <TableCell sx={{ fontSize: '0.74rem', py: 0.8, px: 0.8, color: '#64748b' }}>{item.remarks}</TableCell>
                      <TableCell sx={{ fontSize: '0.74rem', py: 0.8, px: 0.8 }}>{item.bio}</TableCell>
                      <TableCell sx={{ fontSize: '0.74rem', py: 0.8, px: 0.8 }}>{item.dilution}</TableCell>
                      <TableCell sx={{ fontSize: '0.74rem', py: 0.8, px: 0.8 }}>{item.mt}</TableCell>
                      <TableCell sx={{ fontSize: '0.74rem', py: 0.8, px: 0.8, fontWeight: 600 }}>{item.packingSize || item.packing || '-'}</TableCell>
                      <TableCell sx={{ fontSize: '0.74rem', py: 0.8, px: 0.8, fontWeight: 800, color: '#d32f2f' }}>{item.quantity || item.qty || '-'}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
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
                  {activeOrder.partyAddress && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2 }}>
                      <Typography sx={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 600, flexShrink: 0 }}>Party Address</Typography>
                      <Typography sx={{ fontSize: '0.76rem', color: '#1e293b', fontWeight: 800, textAlign: 'right', wordBreak: 'break-word', maxWidth: '70%' }}>
                        {activeOrder.partyAddress}
                      </Typography>
                    </Box>
                  )}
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
                    <Typography sx={{ fontSize: '0.76rem', color: activeOrder.remarks ? '#1e293b' : '#94a3b8', fontWeight: 800, textAlign: 'right' }}>
                      {activeOrder.remarks || '-'}
                    </Typography>
                  </Box>
                  {userRole === 'master_admin' && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
                      <Typography sx={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 600, flexShrink: 0 }}>Processed By</Typography>
                      <Typography sx={{ fontSize: '0.76rem', color: activeOrder.processedBy ? '#0d47a1' : '#94a3b8', fontWeight: 800, textAlign: 'right' }}>
                        {activeOrder.processedBy || '-'}
                      </Typography>
                    </Box>
                  )}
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
                      const targetPart1 = activeOrder.orderNo
                        ? activeOrder.orderNo.split('/')[0]
                        : getNextSequentialOrderNo();
                      setProcOrderIdPart1(targetPart1);
                      setProcOrderIdPart2(getTodayPart2());
                    }}
                    sx={{ bgcolor: '#f1f5f9', color: '#64748b' }}
                  >
                    <RefreshIcon sx={{ fontSize: 14 }} />
                  </IconButton>
                </Box>
                <Typography sx={{ fontSize: '0.74rem', color: activeOrder.status === 'Approved' ? '#16a34a' : (idGenerated ? '#16a34a' : '#b71c1c'), fontWeight: 800 }}>
                  Preview: {procOrderIdPart1 || '-'}/{procOrderIdPart2 || '-'}/{procOrderIdPart3 || '-'}
                  {activeOrder.status === 'Approved' ? ' (Approved)' : (idGenerated ? ' (Ready to Save)' : ' (Not Generated)')}
                </Typography>
              </Grid>
            </Grid>
            <Divider />
            {/* Row 2: Select Categories & Order Status */}
            <Grid container spacing={3}>
              {/* Left: Department checkboxes */}
              <Grid item xs={12} sm={7}>
                <Typography sx={{ fontWeight: 800, fontSize: '0.78rem', color: '#1e293b', mb: 1.5 }}>
                  Department Wise Category (Select Applicable) <span style={{ color: '#d32f2f' }}>*</span>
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
                Group Name (Packing Size-wise Item Entry) <span style={{ color: '#d32f2f' }}>*</span>
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2.5 }}>
                <Autocomplete
                  size="small"
                  options={groupItems}
                  getOptionLabel={(option) => option ? `${option.name} - ${option.packSize}` : ''}
                  value={groupItems.find(g => g.id.toString() === procGroupSize) || null}
                  onChange={(event, newValue) => {
                    setProcGroupSize(newValue ? newValue.id.toString() : '');
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder="Select Group / Packing Size"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2.5,
                          fontSize: '0.82rem'
                        }
                      }}
                    />
                  )}
                  sx={{ width: 280 }}
                />

                <Button
                  variant="outlined"
                  onClick={() => {
                    if (!procGroupSize) return;
                    const selectedItem = groupItems.find(g => g.id.toString() === procGroupSize);
                    if (!selectedItem) return;
                    let code = 'M';
                    const nameLower = selectedItem.name.toLowerCase();
                    if (nameLower.includes('tincture') || nameLower.includes('mother')) code = 'M';
                    else if (nameLower.includes('dilution')) {
                      if (nameLower.includes('3') || selectedItem.packSize === '10 ml') code = 'DD';
                      else code = 'D';
                    }
                    else if (nameLower.includes('bio')) code = 'B';
                    else {
                      code = selectedItem.name.slice(0, 2).toUpperCase();
                    }
                    const newGroup = {
                      id: Date.now(),
                      name: code,
                      size: selectedItem.packSize,
                      count: 1,
                      remarks: ''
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
                      {['Group Name', 'Packing Size', 'Items Count', 'Remarks', 'Action'].map(h => (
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
                        <TableCell sx={{ py: 1 }}>
                          <TextField
                            size="small"
                            placeholder="Enter remarks..."
                            value={g.remarks || ''}
                            onChange={(e) => {
                              const updatedVal = e.target.value;
                              setProcGroups(procGroups.map(item => item.id === g.id ? { ...item, remarks: updatedVal } : item));
                            }}
                            sx={{ width: '180px', '& .MuiOutlinedInput-root': { borderRadius: 1.5, fontSize: '0.78rem', height: '28px' } }}
                          />
                        </TableCell>
                        <TableCell align="center" sx={{ py: 1 }}>
                          <IconButton
                            size="small"
                            onClick={() => handleDeleteGroup(g)}
                            sx={{ color: '#dc2626', '&:hover': { bgcolor: 'rgba(220,38,38,0.06)' } }}
                          >
                            <DeleteIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                    {procGroups.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={5} align="center" sx={{ py: 2, color: '#94a3b8', fontSize: '0.74rem' }}>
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
                disabled={activeOrder.status === 'Approved' || activeOrder.status === 'Cancelled'}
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
                onClick={async () => {
                  if (!(procCatM || procCatD || procCatB || procCatDD)) {
                    alert('Please select at least one Department Wise Category before approving the order.');
                    return;
                  }
                  if (procGroups.length === 0) {
                    alert('Please add at least one Group (Packing Size-wise Item Entry) before approving the order.');
                    return;
                  }
                  const finalId = idGenerated
                    ? `${procOrderIdPart1}/${procOrderIdPart2}/${procOrderIdPart3}`
                    : (activeOrder.orderNo || '');
                  try {
                    const response = await fetch(`${API_BASE_URL}/api/orders/${activeOrder.dbId || activeOrder.id}/status`, {
                      method: 'PUT',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        status: 'approved',
                        additionalRemarks: procRemarks,
                        orderNo: finalId,
                        deptCategory: procOrderIdPart3,
                        groups: procGroups,
                        processedBy: userName || userId
                      })
                    });
                    if (response.ok) {
                      onBack();
                    } else {
                      const err = await response.json();
                      alert(err.message || 'Failed to approve order');
                    }
                  } catch (error) {
                    alert('Error connecting to backend server');
                  }
                }}
                startIcon={<CheckCircleIcon />}
                sx={{ bgcolor: '#16a34a', color: 'white', textTransform: 'none', fontWeight: 800, fontSize: '0.85rem', height: 42, borderRadius: 2.5, boxShadow: 'none', '&:hover': { bgcolor: '#117b37', boxShadow: 'none' } }}
              >
                Approve Order
              </Button>
              <Button
                variant="outlined"
                fullWidth
                onClick={async () => {
                  if (!procRejectionCause.trim()) {
                    alert('Please enter rejection cause to reject the order.');
                    return;
                  }
                  try {
                    const response = await fetch(`${API_BASE_URL}/api/orders/${activeOrder.dbId || activeOrder.id}/status`, {
                      method: 'PUT',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        status: 'cancelled',
                        rejectionCause: procRejectionCause,
                        additionalRemarks: procRemarks,
                        processedBy: userName || userId
                      })
                    });
                    if (response.ok) {
                      onBack();
                    } else {
                      const err = await response.json();
                      alert(err.message || 'Failed to reject order');
                    }
                  } catch (error) {
                    alert('Error connecting to backend server');
                  }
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
      {/* Delete Group Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => !deletingGroup && setDeleteDialogOpen(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4 } }}
      >
        <DialogTitle sx={{ fontWeight: 900, fontSize: '1rem', color: '#1e293b', pb: 1, pt: 2.5 }}>
          🗑️ Delete Group
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ fontSize: '0.88rem', color: '#64748b', fontWeight: 500 }}>
            Are you sure you want to delete group <strong>{groupToDelete?.name} ({groupToDelete?.size})</strong>? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
          <Button
            onClick={() => setDeleteDialogOpen(false)}
            disabled={deletingGroup}
            variant="outlined"
            sx={{ borderRadius: 2.5, textTransform: 'none', fontWeight: 700, fontSize: '0.85rem', borderColor: '#e2e8f0', color: '#64748b' }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleDeleteGroupConfirm}
            disabled={deletingGroup}
            variant="contained"
            sx={{
              borderRadius: 2.5,
              textTransform: 'none',
              fontWeight: 700,
              fontSize: '0.85rem',
              boxShadow: 'none',
              bgcolor: '#dc2626',
              '&:hover': { bgcolor: '#b91c1c', boxShadow: 'none' }
            }}
          >
            Yes, Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Fullscreen Image/PDF Viewer Modal */}
      <Dialog
        open={isFullscreenOpen}
        onClose={() => setIsFullscreenOpen(false)}
        maxWidth="lg"
        fullWidth
        fullScreen
        PaperProps={{
          sx: {
            bgcolor: '#1a1a1a',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            flexDirection: 'column'
          }
        }}
      >
        <Box sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          p: 2,
          bgcolor: '#0a0a0a',
          borderBottom: '1px solid #e2e8f0',
          gap: 2
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography sx={{ fontWeight: 800, color: '#ffffff', fontSize: '1rem' }}>
              Preview: {currentPhoto?.startsWith('data:application/pdf') || currentPhoto?.toLowerCase().includes('.pdf') || currentPhoto?.startsWith('data:octet-stream') ? 'PDF' : 'Image'}
            </Typography>
            {photoList.length > 1 && (
              <Typography sx={{ color: '#94a3b8', fontSize: '0.85rem' }}>
                ({activePhotoIndex + 1} of {photoList.length})
              </Typography>
            )}
          </Box>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            {photoList.length > 1 && (
              <>
                <IconButton
                  disabled={activePhotoIndex === 0}
                  onClick={() => setActivePhotoIndex(prev => prev - 1)}
                  sx={{ color: '#ffffff', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' }, '&:disabled': { color: '#64748b' } }}
                >
                  <NavigateBeforeIcon />
                </IconButton>
                <IconButton
                  disabled={activePhotoIndex === photoList.length - 1}
                  onClick={() => setActivePhotoIndex(prev => prev + 1)}
                  sx={{ color: '#ffffff', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' }, '&:disabled': { color: '#64748b' } }}
                >
                  <NavigateNextIcon />
                </IconButton>
              </>
            )}
            <IconButton
              onClick={() => setIsFullscreenOpen(false)}
              sx={{ color: '#ffffff', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
            >
              <CancelIcon />
            </IconButton>
          </Box>
        </Box>

        {/* Crop Controls Top Bar */}
        <Box sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          px: 2,
          py: 1,
          bgcolor: '#161616',
          borderBottom: '1px solid #2a2a2a'
        }}>
          <FormControlLabel
            control={
              <Checkbox
                size="small"
                checked={activeCrop.enabled}
                onChange={(e) => updateActiveCrop({ enabled: e.target.checked })}
                sx={{ color: '#ffffff', '&.Mui-checked': { color: '#ffffff' } }}
              />
            }
            label={<Typography sx={{ fontSize: '0.78rem', fontWeight: 800, color: '#ffffff' }}>Crop Image</Typography>}
          />
          {activeCrop.enabled && (
            <>
              <Button
                size="small"
                variant="outlined"
                onClick={autoCropImage}
                sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#fca5a5', borderColor: '#7f1d1d', textTransform: 'none' }}
              >
                Auto Crop Document
              </Button>
              <Button
                size="small"
                variant="text"
                onClick={() => updateActiveCrop({ top: 0, right: 0, bottom: 0, left: 0 })}
                sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#fca5a5', textTransform: 'none', p: 0, minHeight: 0, '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' } }}
              >
                Reset Crop
              </Button>
            </>
          )}
        </Box>

        <Box sx={{
          flex: 1,
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          bgcolor: '#000000',
          overflow: 'hidden',
          p: 2
        }}>
          {activeCrop.enabled && (
            <Paper
              elevation={8}
              sx={{
                position: 'absolute',
                top: 16,
                left: 16,
                zIndex: 20,
                width: 260,
                bgcolor: 'rgba(15, 23, 42, 0.88)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: 2,
                p: 2,
                color: '#ffffff',
                boxShadow: '0 8px 32px rgba(0,0,0,0.5)'
              }}
            >
              <Typography variant="caption" sx={{ fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 0.5, display: 'block', mb: 1 }}>
                Crop Controls
              </Typography>
              {(() => {
                const area = getCropArea();
                return (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, width: '100%' }}>
                    {[
                      ['Left', 'left', 0, Math.max(area.right - 1, 1)],
                      ['Top', 'top', 0, Math.max(area.bottom - 1, 1)],
                      ['Right', 'right', Math.min(area.left + 1, 99), 100],
                      ['Bottom', 'bottom', Math.min(area.top + 1, 99), 100]
                    ].map(([label, field, min, max]) => (
                      <Box key={field} sx={{ width: '100%' }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.1 }}>
                          <Typography variant="caption" sx={{ fontWeight: 700, color: '#e2e8f0', fontSize: '0.78rem' }}>{label}</Typography>
                          <Typography variant="caption" sx={{ fontWeight: 700, color: '#fca5a5', fontSize: '0.78rem' }}>{Math.min(Math.max(area[field], min), max)}%</Typography>
                        </Box>
                        <Slider
                          size="small"
                          value={Math.min(Math.max(area[field], min), max)}
                          min={min}
                          max={max}
                          onChange={(_, value) => {
                            const next = { ...area, [field]: value };
                            setCropArea(next);
                          }}
                          sx={{ color: '#fca5a5', width: '100%', py: 0.4 }}
                        />
                      </Box>
                    ))}
                  </Box>
                );
              })()}
            </Paper>
          )}
          {(() => {
            const isPdf = currentPhoto?.startsWith('data:application/pdf') || currentPhoto?.toLowerCase().includes('.pdf') || currentPhoto?.startsWith('data:octet-stream');
            if (isPdf) {
              return (
                <iframe
                  src={pdfBlobUrl || currentPhoto}
                  title="Doctor Prescription PDF Fullscreen"
                  style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    display: 'block'
                  }}
                />
              );
            }
            if (!activeCrop.enabled) {
              return (
                <img
                  src={currentPhoto}
                  alt="Doctor Prescription Order Fullscreen"
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                    borderRadius: '4px'
                  }}
                />
              );
            }
            const area = getCropArea();
            return (
              <Box
                onPointerMove={moveCropArea}
                onPointerUp={stopCropDrag}
                onPointerCancel={stopCropDrag}
                sx={{ position: 'relative', bgcolor: '#0f172a', borderRadius: 2, overflow: 'hidden', lineHeight: 0, touchAction: 'none', maxWidth: '100%' }}
              >
                <img
                  src={currentPhoto}
                  alt="Doctor Prescription Order Fullscreen"
                  style={{ width: '100%', maxHeight: '60vh', objectFit: 'contain', opacity: 0.52, display: 'block' }}
                />
                <Box
                  onPointerDown={startCropDrag}
                  sx={{
                    position: 'absolute',
                    left: `${area.left}%`,
                    top: `${area.top}%`,
                    width: `${area.right - area.left}%`,
                    height: `${area.bottom - area.top}%`,
                    border: '2px solid #ffffff',
                    boxShadow: '0 0 0 2000px rgba(0,0,0,0.25)',
                    cursor: 'grab',
                    touchAction: 'none',
                    '&:active': { cursor: 'grabbing' }
                  }}
                />
              </Box>
            );
          })()}
        </Box>
      </Dialog>
    </Box>
  );
};
export default OrderProcessing;
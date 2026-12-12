/**
 * QR Arabia - Advanced QR Code Rendering & Payload Generation Engine
 * Supports 35+ QR types, custom dot patterns, corner frames, gradients, logos, and vector/raster export.
 */
import QRCode from 'qrcode';
import { QRType, QRFormPayload, QRDesignConfig } from '../types/qr';
import { jsPDF } from 'jspdf';

// 1. Payload Generator for 35+ QR Types
function sanitizeUrl(url?: string, fallback = 'https://qrarabia.app'): string {
  if (!url) return fallback;
  const trimmed = url.trim();
  if (!trimmed) return fallback;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//i.test(trimmed) || trimmed.startsWith('mailto:') || trimmed.startsWith('tel:') || trimmed.startsWith('sms:')) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function generateQRPayload(type: QRType, payload: QRFormPayload, isDynamic: boolean = false, shortCode?: string): string {
  // If dynamic, route via the shortcode redirect
  if (isDynamic && shortCode) {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://qrarabia.app';
    return `${origin}/#qr/${shortCode}`;
  }

  switch (type) {
    case 'website':
    case 'dynamic_url':
      return sanitizeUrl(payload.websiteUrl || payload.dynamicUrl);

    case 'pdf':
    case 'word':
    case 'excel':
    case 'powerpoint':
    case 'image':
    case 'audio':
    case 'video':
    case 'zip':
      return payload.file?.downloadUrl || payload.file?.fileDataUrl || 'https://qrarabia.app/file-viewer';

    case 'vcard': {
      const v = payload.vcard;
      if (!v) return 'BEGIN:VCARD\nVERSION:3.0\nFN:QR Arabia User\nEND:VCARD';
      return [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${v.lastName || ''};${v.firstName || ''};;;`,
        `FN:${(v.firstName + ' ' + v.lastName).trim() || 'Contact'}`,
        v.organization ? `ORG:${v.organization}` : '',
        v.jobTitle ? `TITLE:${v.jobTitle}` : '',
        v.mobilePhone ? `TEL;TYPE=CELL:${v.mobilePhone}` : '',
        v.workPhone ? `TEL;TYPE=WORK:${v.workPhone}` : '',
        v.email ? `EMAIL;TYPE=INTERNET:${v.email}` : '',
        v.website ? `URL:${v.website}` : '',
        (v.street || v.city || v.country) ? `ADR;TYPE=WORK:;;${v.street || ''};${v.city || ''};${v.state || ''};${v.zipCode || ''};${v.country || ''}` : '',
        v.note ? `NOTE:${v.note}` : '',
        'END:VCARD'
      ].filter(Boolean).join('\n');
    }

    case 'wifi': {
      const w = payload.wifi;
      if (!w) return 'WIFI:T:WPA;S:MyWiFi;P:12345678;;';
      const enc = w.encryption === 'nopass' ? 'nopass' : w.encryption;
      return `WIFI:T:${enc};S:${w.ssid};P:${w.password};H:${w.hidden ? 'true' : 'false'};;`;
    }

    case 'whatsapp': {
      const wa = payload.whatsapp;
      if (!wa) return 'https://wa.me/';
      const cleanedPhone = (wa.countryCode + wa.phone).replace(/[^0-9]/g, '');
      const encodedMsg = wa.message ? `?text=${encodeURIComponent(wa.message)}` : '';
      return `https://wa.me/${cleanedPhone}${encodedMsg}`;
    }

    case 'telegram': {
      const tg = payload.telegram?.usernameOrLink || '';
      if (tg.startsWith('http')) return tg;
      const cleanUser = tg.replace(/^@/, '');
      return `https://t.me/${cleanUser}`;
    }

    case 'email': {
      const em = payload.email;
      if (!em) return 'mailto:info@qrarabia.app';
      const params = new URLSearchParams();
      if (em.subject) params.append('subject', em.subject);
      if (em.body) params.append('body', em.body);
      const query = params.toString();
      return `mailto:${em.email}${query ? `?${query}` : ''}`;
    }

    case 'phone':
      return `tel:${payload.phone?.phone || ''}`;

    case 'sms': {
      const s = payload.sms;
      return `sms:${s?.phone || ''}${s?.message ? `?body=${encodeURIComponent(s.message)}` : ''}`;
    }

    case 'location': {
      const loc = payload.location;
      if (!loc) return 'https://maps.google.com/?q=24.7136,46.6753';
      if (loc.latitude && loc.longitude) {
        return `https://maps.google.com/?q=${loc.latitude},${loc.longitude}`;
      }
      return `https://maps.google.com/?q=${encodeURIComponent(loc.query || loc.placeName || 'Riyadh')}`;
    }

    case 'youtube':
      return payload.youtubeUrl || 'https://youtube.com';

    case 'instagram': {
      const ig = payload.instagramUsername || '';
      if (ig.startsWith('http')) return ig;
      return `https://instagram.com/${ig.replace(/^@/, '')}`;
    }

    case 'tiktok': {
      const tt = payload.tiktokUsername || '';
      if (tt.startsWith('http')) return tt;
      return `https://tiktok.com/@${tt.replace(/^@/, '')}`;
    }

    case 'facebook':
      return payload.facebookUrl || 'https://facebook.com';

    case 'linkedin':
      return payload.linkedinUrl || 'https://linkedin.com';

    case 'discord':
      return payload.discordInvite || 'https://discord.gg';

    case 'crypto': {
      const c = payload.crypto;
      if (!c) return 'bitcoin:1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa';
      const currencyMap: Record<string, string> = {
        BTC: 'bitcoin',
        ETH: 'ethereum',
        SOL: 'solana',
        BNB: 'binance',
        USDT_TRC20: 'tron',
        USDT_ERC20: 'ethereum'
      };
      const prefix = currencyMap[c.currency] || 'crypto';
      const amountQuery = c.amount ? `?amount=${c.amount}` : '';
      return `${prefix}:${c.address}${amountQuery}`;
    }

    case 'paypal': {
      const pp = payload.paypal;
      if (!pp) return 'https://paypal.me/qrarabia';
      const cleanUser = pp.usernameOrEmail.replace(/^@/, '');
      if (pp.amount) {
        return `https://paypal.me/${cleanUser}/${pp.amount}${pp.currency || 'USD'}`;
      }
      return `https://paypal.me/${cleanUser}`;
    }

    case 'event': {
      const ev = payload.event;
      if (!ev) return 'BEGIN:VEVENT\nSUMMARY:Special Event\nEND:VEVENT';
      const formatDT = (d: string, t: string) => {
        if (!d) return '20260901T120000Z';
        const cleanDate = d.replace(/-/g, '');
        const cleanTime = (t || '10:00').replace(/:/g, '') + '00';
        return `${cleanDate}T${cleanTime}`;
      };
      return [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'BEGIN:VEVENT',
        `SUMMARY:${ev.title || 'Event'}`,
        ev.location ? `LOCATION:${ev.location}` : '',
        `DTSTART:${formatDT(ev.startDate, ev.startTime)}`,
        `DTEND:${formatDT(ev.endDate, ev.endTime)}`,
        ev.description ? `DESCRIPTION:${ev.description}` : '',
        ev.url ? `URL:${ev.url}` : '',
        'END:VEVENT',
        'END:VCALENDAR'
      ].filter(Boolean).join('\n');
    }

    case 'app_store':
      return payload.appStore?.fallbackUrl || payload.appStore?.iosUrl || 'https://qrarabia.app';

    case 'text':
      return payload.plainText || 'QR Arabia - Premium QR Code';

    case 'menu':
      return `https://qrarabia.app/menu/${encodeURIComponent(payload.menu?.restaurantName || 'restaurant')}`;

    case 'bio_link':
      return `https://qrarabia.app/bio/${encodeURIComponent(payload.bioLink?.name || 'profile')}`;

    case 'feedback':
      return `https://qrarabia.app/feedback?org=${encodeURIComponent(payload.feedback?.organization || 'survey')}`;

    default:
      return payload.websiteUrl || 'https://qrarabia.app';
  }
}

// 2. High-Precision QR Canvas Renderer with Custom Eyes, Dots, Gradients, and Logo
export async function renderQRCodeToCanvas(
  canvas: HTMLCanvasElement,
  text: string,
  design: QRDesignConfig
): Promise<void> {
  const qrData = QRCode.create(text, {
    errorCorrectionLevel: design.errorCorrection || 'M',
  });

  const modules = qrData.modules;
  const moduleCount = modules.size;
  const size = design.size || 512;
  const margin = design.margin !== undefined ? design.margin : 2;
  
  // Calculate total grid size including margins
  const totalGridSize = moduleCount + margin * 2;
  const cellSize = size / totalGridSize;
  const offset = margin * cellSize;

  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, size, size);

  // 2.1 Render Background
  if (!design.bgTransparent) {
    if (design.bgGradient) {
      const bgGrad = ctx.createLinearGradient(0, 0, size, size);
      bgGrad.addColorStop(0, design.bgColor || '#ffffff');
      bgGrad.addColorStop(1, design.bgGradientColor2 || '#f1f5f9');
      ctx.fillStyle = bgGrad;
    } else {
      ctx.fillStyle = design.bgColor || '#ffffff';
    }

    if (design.roundedRadius > 0) {
      drawRoundedRect(ctx, 0, 0, size, size, design.roundedRadius);
      ctx.fill();
    } else {
      ctx.fillRect(0, 0, size, size);
    }
  }

  // Helper to check if a cell belongs to the 3 finder patterns (corner squares)
  const isFinderPattern = (r: number, c: number): boolean => {
    // Top-left
    if (r < 7 && c < 7) return true;
    // Top-right
    if (r < 7 && c >= moduleCount - 7) return true;
    // Bottom-left
    if (r >= moduleCount - 7 && c < 7) return true;
    return false;
  };

  // 2.2 Create Foreground Fill (Solid, Linear, or Radial Gradient)
  let fgFill: string | CanvasGradient = design.fgColor || '#000000';
  if (design.gradientType === 'linear') {
    let x1 = 0, y1 = 0, x2 = size, y2 = size;
    const angle = design.gradientAngle || 45;
    if (angle === 0) { x1 = 0; y1 = 0; x2 = size; y2 = 0; }
    else if (angle === 90) { x1 = 0; y1 = 0; x2 = 0; y2 = size; }
    else if (angle === 135) { x1 = size; y1 = 0; x2 = 0; y2 = size; }
    else if (angle === 180) { x1 = size; y1 = 0; x2 = 0; y2 = 0; }
    
    const grad = ctx.createLinearGradient(x1, y1, x2, y2);
    grad.addColorStop(0, design.fgColor || '#000000');
    grad.addColorStop(1, design.gradientColor2 || '#3b82f6');
    fgFill = grad;
  } else if (design.gradientType === 'radial') {
    const radGrad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 1.4);
    radGrad.addColorStop(0, design.fgColor || '#000000');
    radGrad.addColorStop(1, design.gradientColor2 || '#3b82f6');
    fgFill = radGrad;
  }

  // 2.3 Render Body Dots / Patterns (excluding finder eyes)
  ctx.fillStyle = fgFill;
  for (let r = 0; r < moduleCount; r++) {
    for (let c = 0; c < moduleCount; c++) {
      if (isFinderPattern(r, c)) continue;
      const isDark = modules.get(r, c);
      if (!isDark) continue;

      const x = offset + c * cellSize;
      const y = offset + r * cellSize;

      drawDot(ctx, x, y, cellSize, design.dotPattern || 'square');
    }
  }

  // 2.4 Render Custom Finder Patterns (Corner Eyes)
  const eyeCoords = [
    { r: 0, c: 0 }, // Top-Left
    { r: 0, c: moduleCount - 7 }, // Top-Right
    { r: moduleCount - 7, c: 0 }, // Bottom-Left
  ];

  for (const eye of eyeCoords) {
    const eyeX = offset + eye.c * cellSize;
    const eyeY = offset + eye.r * cellSize;
    const eyeSize = 7 * cellSize;

    const squareColor = design.useCustomCornerSquareColor ? design.cornerSquareColor : fgFill;
    const dotColor = design.useCustomCornerDotColor ? design.cornerDotColor : fgFill;

    drawCornerEye(
      ctx,
      eyeX,
      eyeY,
      eyeSize,
      cellSize,
      design.cornerSquareType || 'square',
      design.cornerDotType || 'square',
      squareColor,
      dotColor,
      design.bgColor || '#ffffff'
    );
  }

  // 2.5 Render Center Logo (if present)
  if (design.logoDataUrl || design.logoKey) {
    await drawLogo(ctx, size, design);
  }
}

// 3. Dot Drawing Sub-Engine
function drawDot(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, pattern: string) {
  const pad = size * 0.04;
  const w = size - pad * 2;
  const cx = x + size / 2;
  const cy = y + size / 2;
  const r = (size - pad * 2) / 2;

  ctx.beginPath();
  switch (pattern) {
    case 'dots':
    case 'fluid':
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 'rounded':
      drawRoundedRect(ctx, x + pad, y + pad, w, w, w * 0.35);
      ctx.fill();
      break;

    case 'classy':
      // Top-left and bottom-right rounded
      ctx.moveTo(x + pad + w * 0.45, y + pad);
      ctx.lineTo(x + pad + w, y + pad);
      ctx.lineTo(x + pad + w, y + pad + w - w * 0.45);
      ctx.arcTo(x + pad + w, y + pad + w, x + pad + w - w * 0.45, y + pad + w, w * 0.45);
      ctx.lineTo(x + pad, y + pad + w);
      ctx.lineTo(x + pad, y + pad + w * 0.45);
      ctx.arcTo(x + pad, y + pad, x + pad + w * 0.45, y + pad, w * 0.45);
      ctx.fill();
      break;

    case 'classy-rounded':
      drawRoundedRect(ctx, x + pad, y + pad, w, w, w * 0.48);
      ctx.fill();
      break;

    case 'diamond':
      ctx.moveTo(cx, y + pad);
      ctx.lineTo(x + pad + w, cy);
      ctx.lineTo(cx, y + pad + w);
      ctx.lineTo(x + pad, cy);
      ctx.closePath();
      ctx.fill();
      break;

    case 'star':
      drawStar(ctx, cx, cy, 4, r, r * 0.45);
      ctx.fill();
      break;

    case 'vertical-lines':
      drawRoundedRect(ctx, x + size * 0.2, y, size * 0.6, size, size * 0.25);
      ctx.fill();
      break;

    case 'horizontal-lines':
      drawRoundedRect(ctx, x, y + size * 0.2, size, size * 0.6, size * 0.25);
      ctx.fill();
      break;

    case 'square':
    default:
      ctx.fillRect(x, y, size, size);
      break;
  }
}

// 4. Corner Eye Drawing Sub-Engine
function drawCornerEye(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  cellSize: number,
  squareType: string,
  dotType: string,
  squareColor: string | CanvasGradient,
  dotColor: string | CanvasGradient,
  bgColor: string
) {
  // Clear the 7x7 area to background
  ctx.fillStyle = bgColor;
  ctx.fillRect(x - 0.5, y - 0.5, size + 1, size + 1);

  // Draw Outer Frame (7x7 with inner 5x5 cutout)
  ctx.fillStyle = squareColor;
  switch (squareType) {
    case 'extra-rounded':
      drawRoundedRect(ctx, x, y, size, size, size * 0.4);
      ctx.fill();
      ctx.fillStyle = bgColor;
      drawRoundedRect(ctx, x + cellSize, y + cellSize, size - cellSize * 2, size - cellSize * 2, size * 0.28);
      ctx.fill();
      break;

    case 'dot':
      ctx.beginPath();
      ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.arc(x + size / 2, y + size / 2, size / 2 - cellSize, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 'leaf':
      // Top-left and bottom-right rounded
      ctx.beginPath();
      ctx.moveTo(x + size * 0.5, y);
      ctx.lineTo(x + size, y);
      ctx.lineTo(x + size, y + size * 0.5);
      ctx.arcTo(x + size, y + size, x + size * 0.5, y + size, size * 0.5);
      ctx.lineTo(x, y + size);
      ctx.lineTo(x, y + size * 0.5);
      ctx.arcTo(x, y, x + size * 0.5, y, size * 0.5);
      ctx.fill();

      ctx.fillStyle = bgColor;
      drawRoundedRect(ctx, x + cellSize, y + cellSize, size - cellSize * 2, size - cellSize * 2, size * 0.2);
      ctx.fill();
      break;

    case 'diamond':
      ctx.beginPath();
      ctx.moveTo(x + size / 2, y);
      ctx.lineTo(x + size, y + size / 2);
      ctx.lineTo(x + size / 2, y + size);
      ctx.lineTo(x, y + size / 2);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = bgColor;
      const inD = size - cellSize * 2;
      const inX = x + cellSize;
      const inY = y + cellSize;
      ctx.beginPath();
      ctx.moveTo(inX + inD / 2, inY);
      ctx.lineTo(inX + inD, inY + inD / 2);
      ctx.lineTo(inX + inD / 2, inY + inD);
      ctx.lineTo(inX, inY + inD / 2);
      ctx.closePath();
      ctx.fill();
      break;

    case 'double-box':
      ctx.fillRect(x, y, size, size);
      ctx.fillStyle = bgColor;
      ctx.fillRect(x + cellSize * 0.8, y + cellSize * 0.8, size - cellSize * 1.6, size - cellSize * 1.6);
      ctx.fillStyle = squareColor;
      ctx.fillRect(x + cellSize * 1.4, y + cellSize * 1.4, size - cellSize * 2.8, size - cellSize * 2.8);
      ctx.fillStyle = bgColor;
      ctx.fillRect(x + cellSize * 1.8, y + cellSize * 1.8, size - cellSize * 3.6, size - cellSize * 3.6);
      break;

    case 'square':
    default:
      ctx.fillRect(x, y, size, size);
      ctx.fillStyle = bgColor;
      ctx.fillRect(x + cellSize, y + cellSize, size - cellSize * 2, size - cellSize * 2);
      break;
  }

  // Draw Inner Center Dot (3x3 modules inside)
  ctx.fillStyle = dotColor;
  const dotX = x + 2 * cellSize;
  const dotY = y + 2 * cellSize;
  const dotSize = 3 * cellSize;
  const dotCx = dotX + dotSize / 2;
  const dotCy = dotY + dotSize / 2;

  switch (dotType) {
    case 'dot':
      ctx.beginPath();
      ctx.arc(dotCx, dotCy, dotSize / 2, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 'leaf':
      ctx.beginPath();
      ctx.moveTo(dotX + dotSize * 0.5, dotY);
      ctx.lineTo(dotX + dotSize, dotY);
      ctx.lineTo(dotX + dotSize, dotY + dotSize * 0.5);
      ctx.arcTo(dotX + dotSize, dotY + dotSize, dotX + dotSize * 0.5, dotY + dotSize, dotSize * 0.5);
      ctx.lineTo(dotX, dotY + dotSize);
      ctx.lineTo(dotX, dotY + dotSize * 0.5);
      ctx.arcTo(dotX, dotY, dotX + dotSize * 0.5, dotY, dotSize * 0.5);
      ctx.fill();
      break;

    case 'diamond':
      ctx.beginPath();
      ctx.moveTo(dotCx, dotY);
      ctx.lineTo(dotX + dotSize, dotCy);
      ctx.lineTo(dotCx, dotY + dotSize);
      ctx.lineTo(dotX, dotCy);
      ctx.closePath();
      ctx.fill();
      break;

    case 'star':
      drawStar(ctx, dotCx, dotCy, 4, dotSize / 2, dotSize * 0.25);
      ctx.fill();
      break;

    case 'square':
    default:
      drawRoundedRect(ctx, dotX, dotY, dotSize, dotSize, dotSize * 0.15);
      ctx.fill();
      break;
  }
}

// 5. Draw Center Logo Function
async function drawLogo(ctx: CanvasRenderingContext2D, canvasSize: number, design: QRDesignConfig): Promise<void> {
  const logoRatio = design.logoSize || 0.22;
  const logoBoxSize = canvasSize * logoRatio;
  const logoMargin = design.logoMargin !== undefined ? design.logoMargin : 6;
  const cx = canvasSize / 2;
  const cy = canvasSize / 2;
  const boxX = cx - (logoBoxSize + logoMargin * 2) / 2;
  const boxY = cy - (logoBoxSize + logoMargin * 2) / 2;
  const boxTotalSize = logoBoxSize + logoMargin * 2;

  // Background Box for Logo
  if (design.logoBgShape !== 'none') {
    ctx.fillStyle = design.logoBgColor || '#ffffff';
    if (design.logoBgShape === 'circle') {
      ctx.beginPath();
      ctx.arc(cx, cy, boxTotalSize / 2, 0, Math.PI * 2);
      ctx.fill();
      if (design.logoBorderColor) {
        ctx.strokeStyle = design.logoBorderColor;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    } else if (design.logoBgShape === 'rounded') {
      drawRoundedRect(ctx, boxX, boxY, boxTotalSize, boxTotalSize, boxTotalSize * 0.28);
      ctx.fill();
      if (design.logoBorderColor) {
        ctx.strokeStyle = design.logoBorderColor;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    } else if (design.logoBgShape === 'square') {
      ctx.fillRect(boxX, boxY, boxTotalSize, boxTotalSize);
      if (design.logoBorderColor) {
        ctx.strokeStyle = design.logoBorderColor;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }
  }

  // Draw Logo Image
  const logoSrc = design.logoDataUrl || getPresetLogoDataUrl(design.logoKey || '');
  if (!logoSrc) return;

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      ctx.drawImage(img, cx - logoBoxSize / 2, cy - logoBoxSize / 2, logoBoxSize, logoBoxSize);
      resolve();
    };
    img.onerror = () => {
      resolve();
    };
    img.src = logoSrc;
  });
}

// 6. Draw Full Frame (CTA Banner / Mockup) around QR Code
export async function renderQRWithFrame(
  qrCanvas: HTMLCanvasElement,
  design: QRDesignConfig
): Promise<HTMLCanvasElement> {
  if (design.frameType === 'none') {
    return qrCanvas;
  }

  const qrSize = qrCanvas.width;
  const outCanvas = document.createElement('canvas');
  const ctx = outCanvas.getContext('2d');
  if (!ctx) return qrCanvas;

  const frameColor = design.frameColor || '#059669'; // Emerald / Brand
  const textColor = design.frameTextColor || '#ffffff';
  const text = design.frameText || 'SCAN ME';

  if (design.frameType === 'bottom-banner') {
    const bannerHeight = qrSize * 0.22;
    const padding = qrSize * 0.08;
    const totalWidth = qrSize + padding * 2;
    const totalHeight = qrSize + padding * 2 + bannerHeight;

    outCanvas.width = totalWidth;
    outCanvas.height = totalHeight;

    // Fill Outer Frame Container
    drawRoundedRect(ctx, 0, 0, totalWidth, totalHeight, totalWidth * 0.08);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = frameColor;
    ctx.lineWidth = 4;
    ctx.stroke();

    // Draw QR in Center
    ctx.drawImage(qrCanvas, padding, padding, qrSize, qrSize);

    // Draw Bottom Banner Pill
    const bannerY = totalHeight - bannerHeight - padding * 0.6;
    const bannerWidth = totalWidth - padding * 1.5;
    const bannerX = (totalWidth - bannerWidth) / 2;

    drawRoundedRect(ctx, bannerX, bannerY, bannerWidth, bannerHeight * 0.85, (bannerHeight * 0.85) / 2);
    ctx.fillStyle = frameColor;
    ctx.fill();

    // Draw Banner Text
    ctx.fillStyle = textColor;
    ctx.font = `bold ${Math.round(bannerHeight * 0.42)}px 'Cairo', 'Tajawal', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, totalWidth / 2, bannerY + (bannerHeight * 0.85) / 2);

    return outCanvas;
  }

  if (design.frameType === 'top-banner') {
    const bannerHeight = qrSize * 0.22;
    const padding = qrSize * 0.08;
    const totalWidth = qrSize + padding * 2;
    const totalHeight = qrSize + padding * 2 + bannerHeight;

    outCanvas.width = totalWidth;
    outCanvas.height = totalHeight;

    // Outer Card
    drawRoundedRect(ctx, 0, 0, totalWidth, totalHeight, totalWidth * 0.08);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = frameColor;
    ctx.lineWidth = 4;
    ctx.stroke();

    // Draw Top Banner
    const bannerY = padding * 0.6;
    const bannerWidth = totalWidth - padding * 1.5;
    const bannerX = (totalWidth - bannerWidth) / 2;

    drawRoundedRect(ctx, bannerX, bannerY, bannerWidth, bannerHeight * 0.85, (bannerHeight * 0.85) / 2);
    ctx.fillStyle = frameColor;
    ctx.fill();

    // Top Banner Text
    ctx.fillStyle = textColor;
    ctx.font = `bold ${Math.round(bannerHeight * 0.42)}px 'Cairo', 'Tajawal', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, totalWidth / 2, bannerY + (bannerHeight * 0.85) / 2);

    // Draw QR
    ctx.drawImage(qrCanvas, padding, padding + bannerHeight, qrSize, qrSize);

    return outCanvas;
  }

  if (design.frameType === 'badge') {
    const padding = qrSize * 0.1;
    const totalWidth = qrSize + padding * 2;
    const totalHeight = qrSize + padding * 2 + qrSize * 0.15;

    outCanvas.width = totalWidth;
    outCanvas.height = totalHeight;

    ctx.fillStyle = frameColor;
    drawRoundedRect(ctx, 0, 0, totalWidth, totalHeight, 24);
    ctx.fill();

    // QR Inner Container
    drawRoundedRect(ctx, padding * 0.8, padding * 0.8, totalWidth - padding * 1.6, qrSize + padding * 0.4, 16);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    ctx.drawImage(qrCanvas, padding, padding, qrSize, qrSize);

    // Text at Bottom
    ctx.fillStyle = textColor;
    ctx.font = `bold ${Math.round(qrSize * 0.065)}px 'Cairo', 'Tajawal', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, totalWidth / 2, totalHeight - (totalHeight - qrSize - padding * 1.5) / 2);

    return outCanvas;
  }

  return qrCanvas;
}

// 7. Multi-Format Exporters: PNG, SVG, PDF, EPS, WebP, JPG
export async function exportQRCode(
  canvas: HTMLCanvasElement,
  format: 'png' | 'svg' | 'pdf' | 'eps' | 'webp' | 'jpg',
  title: string,
  targetResolution: number = 1024,
  text: string,
  design: QRDesignConfig
): Promise<void> {
  const safeTitle = (title || 'qr-arabia').toLowerCase().replace(/[^a-z0-9\u0600-\u06FF_-]/g, '_');

  if (format === 'png' || format === 'webp' || format === 'jpg') {
    // Render at target high resolution
    const highResCanvas = document.createElement('canvas');
    highResCanvas.width = targetResolution;
    highResCanvas.height = targetResolution;
    const highResConfig = { ...design, size: targetResolution };
    
    await renderQRCodeToCanvas(highResCanvas, text, highResConfig);
    const framedCanvas = await renderQRWithFrame(highResCanvas, highResConfig);

    const mimeType = format === 'png' ? 'image/png' : format === 'webp' ? 'image/webp' : 'image/jpeg';
    const dataUrl = framedCanvas.toDataURL(mimeType, 0.95);
    
    downloadDataUrl(dataUrl, `${safeTitle}.${format}`);
    return;
  }

  if (format === 'svg') {
    // Generate clean vector SVG
    const svgString = await QRCode.toString(text, {
      type: 'svg',
      errorCorrectionLevel: design.errorCorrection || 'M',
      margin: design.margin !== undefined ? design.margin : 2,
      color: {
        dark: design.fgColor || '#000000',
        light: design.bgTransparent ? '#00000000' : (design.bgColor || '#ffffff')
      }
    });

    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    downloadDataUrl(url, `${safeTitle}.svg`);
    URL.revokeObjectURL(url);
    return;
  }

  if (format === 'pdf') {
    // Generate high-resolution luxury print PDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    // Render 2048px canvas for crisp vector print
    const printCanvas = document.createElement('canvas');
    printCanvas.width = 2048;
    printCanvas.height = 2048;
    const printConfig = { ...design, size: 2048 };
    await renderQRCodeToCanvas(printCanvas, text, printConfig);
    const framedCanvas = await renderQRWithFrame(printCanvas, printConfig);
    const imgData = framedCanvas.toDataURL('image/png');

    // PDF Layout (A4: 210mm x 297mm)
    pdf.setFillColor(248, 250, 252);
    pdf.rect(0, 0, 210, 297, 'F');

    // Decorative Header Bar
    pdf.setFillColor(16, 185, 129); // Emerald
    pdf.rect(0, 0, 210, 14, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(22);
    pdf.setTextColor(15, 23, 42);
    pdf.text(title || 'QR Arabia Code', 105, 38, { align: 'center' });

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(12);
    pdf.setTextColor(100, 116, 139);
    pdf.text('Scan with any smartphone camera or QR reader', 105, 46, { align: 'center' });

    // QR Image in Center
    pdf.addImage(imgData, 'PNG', 45, 58, 120, 120);

    // Frame instructions box
    pdf.setDrawColor(226, 232, 240);
    pdf.setFillColor(255, 255, 255);
    pdf.roundedRect(35, 190, 140, 48, 4, 4, 'FD');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(13);
    pdf.setTextColor(15, 23, 42);
    pdf.text('How to scan this code:', 105, 202, { align: 'center' });

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(10);
    pdf.setTextColor(71, 85, 105);
    pdf.text('1. Open your phone camera or QR scanner app', 105, 212, { align: 'center' });
    pdf.text('2. Point the camera at the code until the link appears', 105, 220, { align: 'center' });
    pdf.text('3. Tap the link to open the destination instantly', 105, 228, { align: 'center' });

    // Footer
    pdf.setFontSize(9);
    pdf.setTextColor(148, 163, 184);
    pdf.text('Generated via QR Arabia • Enterprise High-Resolution QR Platform', 105, 280, { align: 'center' });

    pdf.save(`${safeTitle}.pdf`);
    return;
  }

  if (format === 'eps') {
    // Generate Adobe PostScript EPS vector format
    const epsContent = generateEPSVector(text, design, title);
    const blob = new Blob([epsContent], { type: 'application/postscript' });
    const url = URL.createObjectURL(blob);
    downloadDataUrl(url, `${safeTitle}.eps`);
    URL.revokeObjectURL(url);
    return;
  }
}

// 8. EPS PostScript Vector Generator
function generateEPSVector(text: string, design: QRDesignConfig, title: string): string {
  const qr = QRCode.create(text, { errorCorrectionLevel: design.errorCorrection || 'M' });
  const size = qr.modules.size;
  const margin = design.margin || 2;
  const total = size + margin * 2;
  const scale = 10;
  const epsSize = total * scale;

  let eps = `%!PS-Adobe-3.0 EPSF-3.0\n`;
  eps += `%%BoundingBox: 0 0 ${epsSize} ${epsSize}\n`;
  eps += `%%Title: ${title || 'QR Arabia EPS'}\n`;
  eps += `%%Creator: QR Arabia (https://qrarabia.app)\n`;
  eps += `%%Pages: 1\n`;
  eps += `%%EndComments\n\n`;

  // Draw Background
  if (!design.bgTransparent) {
    eps += `1 1 1 setrgbcolor\n`;
    eps += `0 0 ${epsSize} ${epsSize} rectfill\n\n`;
  }

  // Color hex to RGB
  const hex = (design.fgColor || '#000000').replace('#', '');
  const r = parseInt(hex.substring(0, 2) || '00', 16) / 255;
  const g = parseInt(hex.substring(2, 4) || '00', 16) / 255;
  const b = parseInt(hex.substring(4, 6) || '00', 16) / 255;

  eps += `${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} setrgbcolor\n`;

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (qr.modules.get(row, col)) {
        const x = (col + margin) * scale;
        const y = (total - 1 - (row + margin)) * scale;
        eps += `${x} ${y} ${scale} ${scale} rectfill\n`;
      }
    }
  }

  eps += `\nshowpage\n%%EOF\n`;
  return eps;
}

// Helpers
function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.arcTo(x + width, y, x + width, y + r, r);
  ctx.lineTo(x + width, y + height - r);
  ctx.arcTo(x + width, y + height, x + width - r, y + height, r);
  ctx.lineTo(x + r, y + height);
  ctx.arcTo(x, y + height, x, y + height - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  spikes: number,
  outerRadius: number,
  innerRadius: number
) {
  let rot = (Math.PI / 2) * 3;
  let x = cx;
  let y = cy;
  const step = Math.PI / spikes;

  ctx.beginPath();
  ctx.moveTo(cx, cy - outerRadius);
  for (let i = 0; i < spikes; i++) {
    x = cx + Math.cos(rot) * outerRadius;
    y = cy + Math.sin(rot) * outerRadius;
    ctx.lineTo(x, y);
    rot += step;

    x = cx + Math.cos(rot) * innerRadius;
    y = cy + Math.sin(rot) * innerRadius;
    ctx.lineTo(x, y);
    rot += step;
  }
  ctx.lineTo(cx, cy - outerRadius);
  ctx.closePath();
}

function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// 9. Built-in Preset SVG Logos (WhatsApp, Wi-Fi, PDF, Telegram, YouTube, Instagram, Location, Bitcoin, etc.)
export const PRESET_LOGOS = [
  { id: 'whatsapp', name: 'WhatsApp', icon: 'MessageCircle', color: '#25D366' },
  { id: 'wifi', name: 'Wi-Fi', icon: 'Wifi', color: '#3B82F6' },
  { id: 'pdf', name: 'PDF Document', icon: 'FileText', color: '#EF4444' },
  { id: 'youtube', name: 'YouTube', icon: 'Play', color: '#FF0000' },
  { id: 'instagram', name: 'Instagram', icon: 'Instagram', color: '#E1306C' },
  { id: 'tiktok', name: 'TikTok', icon: 'Video', color: '#000000' },
  { id: 'telegram', name: 'Telegram', icon: 'Send', color: '#229ED9' },
  { id: 'linkedin', name: 'LinkedIn', icon: 'Linkedin', color: '#0A66C2' },
  { id: 'location', name: 'Google Maps', icon: 'MapPin', color: '#EA4335' },
  { id: 'bitcoin', name: 'Bitcoin', icon: 'Coins', color: '#F7931A' },
  { id: 'apple', name: 'App Store', icon: 'Apple', color: '#000000' },
  { id: 'android', name: 'Google Play', icon: 'Smartphone', color: '#34A853' },
  { id: 'email', name: 'Email', icon: 'Mail', color: '#6366F1' },
  { id: 'phone', name: 'Phone', icon: 'Phone', color: '#10B981' },
  { id: 'menu', name: 'Restaurant', icon: 'Utensils', color: '#F59E0B' },
  { id: 'star', name: 'Star Rating', icon: 'Star', color: '#EAB308' },
];

export function getPresetLogoDataUrl(id: string): string | undefined {
  const logos: Record<string, string> = {
    whatsapp: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%2325D366"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.03-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.45 1.03 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.12-.23-.19-.48-.31z"/></svg>`,
    wifi: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%233B82F6"><path d="M12 4C7.31 4 3.07 5.9 0 8.98L12 21 24 8.98A17.93 17.93 0 0 0 12 4m0 3.5c3.55 0 6.78 1.42 9.17 3.73L12 18.5 2.83 11.23A14.43 14.43 0 0 1 12 7.5z"/></svg>`,
    pdf: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23EF4444"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m-9.5 8.5c0 .83-.67 1.5-1.5 1.5H7v2H5.5V9H8c.83 0 1.5.67 1.5 1.5v1m5 2c0 .83-.67 1.5-1.5 1.5h-2.5V9H13c.83 0 1.5.67 1.5 1.5v3m4-3.5H17v1.5h1.5v1.5H17V15h-1.5V9h3v1.5z"/></svg>`,
    youtube: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23FF0000"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    instagram: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23E1306C"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
    telegram: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23229ED9"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>`,
    location: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23EA4335"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`,
    bitcoin: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23F7931A"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.33 9.4c.55-.42.87-1.04.87-1.78 0-1.56-1.17-2.42-3.15-2.42H10.5V6h-1.2v1.2H8V8.4h1.3v7.2H8v1.2h1.3V18h1.2v-1.2h2.8c2.2 0 3.5-1.05 3.5-2.75 0-1.12-.53-1.99-1.47-2.65zm-3.53-2.8h1.8c1.1 0 1.75.45 1.75 1.3 0 .85-.65 1.3-1.75 1.3h-1.8V8.6zm2.1 6.8h-2.1v-2.8h2.1c1.25 0 1.95.5 1.95 1.4 0 .9-.7 1.4-1.95 1.4z"/></svg>`,
    apple: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23000000"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.88c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.67-1.09 1.77-.95 2.83 1.04.08 2.07-.51 2.71-1.29z"/></svg>`,
    android: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%2334A853"><path d="M6 18c0 .55.45 1 1 1h1v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h2v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h1c.55 0 1-.45 1-1V8H6v10zM3.5 8C2.67 8 2 8.67 2 9.5v7c0 .83.67 1.5 1.5 1.5S5 17.33 5 16.5v-7C5 8.67 4.33 8 3.5 8zm17 0c-.83 0-1.5.67-1.5 1.5v7c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-7c0-.83-.67-1.5-1.5-1.5zm-4.97-4.84l1.3-1.3c.2-.2.2-.51 0-.71a.495.495 0 0 0-.7 0l-1.48 1.48C13.85 2.23 12.95 2 12 2c-.96 0-1.86.23-2.66.63L7.85 1.15a.495.495 0 0 0-.7 0c-.2.2-.2.51 0 .71l1.31 1.31C6.97 4.26 6 5.96 6 7.87h12c0-1.91-.97-3.61-2.47-4.71zM9 6c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm6 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/></svg>`,
    email: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%236366F1"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>`,
    phone: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%2310B981"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>`,
    menu: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23F59E0B"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/></svg>`,
    star: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23EAB308"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`
  };

  return logos[id];
}

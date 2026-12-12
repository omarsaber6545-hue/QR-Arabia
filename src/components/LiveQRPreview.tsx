import React, { useEffect, useRef, useState } from 'react';
import { 
  Download, 
  Share2, 
  Copy, 
  Check, 
  Printer, 
  Sparkles, 
  Save, 
  Zap, 
  Scan, 
  FileCode, 
  FileCheck,
  ChevronDown,
  Layers,
  ExternalLink,
  Globe
} from 'lucide-react';
import { QRDesignConfig, Language, QRType } from '../types/qr';
import { translations } from '../services/translations';
import { renderQRCodeToCanvas, renderQRWithFrame, exportQRCode } from '../services/qrRenderer';

interface LiveQRPreviewProps {
  textPayload: string;
  design: QRDesignConfig;
  title: string;
  qrType: QRType;
  isDynamic: boolean;
  shortCode?: string;
  lang: Language;
  onSaveToDashboard: () => void;
  onTestScanSimulation: () => void;
  onTriggerGenerate?: () => void;
  isGenerating?: boolean;
}

export const LiveQRPreview: React.FC<LiveQRPreviewProps> = ({
  textPayload,
  design,
  title,
  qrType,
  isDynamic,
  shortCode,
  lang,
  onSaveToDashboard,
  onTestScanSimulation,
  onTriggerGenerate,
  isGenerating = false
}) => {
  const t = translations[lang];
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framedCanvasRef = useRef<HTMLCanvasElement>(null);

  const [selectedFormat, setSelectedFormat] = useState<'png' | 'svg' | 'pdf' | 'eps' | 'webp' | 'jpg'>('png');
  const [selectedResolution, setSelectedResolution] = useState<number>(1024);
  const [isExporting, setIsExporting] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Live Canvas Rendering Effect
  useEffect(() => {
    const draw = async () => {
      if (!canvasRef.current || !framedCanvasRef.current) return;
      
      // Step 1: Render raw QR Code to hidden canvas
      await renderQRCodeToCanvas(canvasRef.current, textPayload || 'https://qrarabia.app', design);
      
      // Step 2: Render with Outer Frame / CTA banner to visible framed canvas
      const framed = await renderQRWithFrame(canvasRef.current, design);
      
      const visibleCtx = framedCanvasRef.current.getContext('2d');
      if (visibleCtx) {
        framedCanvasRef.current.width = framed.width;
        framedCanvasRef.current.height = framed.height;
        visibleCtx.clearRect(0, 0, framed.width, framed.height);
        visibleCtx.drawImage(framed, 0, 0);
      }
    };

    draw();
  }, [textPayload, design]);

  // Handle Export Download
  const handleDownload = async () => {
    if (!canvasRef.current) return;
    setIsExporting(true);
    try {
      await exportQRCode(
        canvasRef.current,
        selectedFormat,
        title || 'qr-arabia-code',
        selectedResolution,
        textPayload || 'https://qrarabia.app',
        design
      );
    } catch (e) {
      console.error('Export error', e);
    } finally {
      setIsExporting(false);
    }
  };

  // Copy Shortlink or Target Payload
  const handleCopy = () => {
    navigator.clipboard.writeText(textPayload);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Browser Print Preview
  const handlePrint = () => {
    if (!framedCanvasRef.current) return;
    const dataUrl = framedCanvasRef.current.toDataURL('image/png');
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>${title || 'QR Arabia Print'}</title>
            <style>
              body { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; font-family: sans-serif; }
              img { max-width: 80%; max-height: 80vh; object-fit: contain; }
              h2 { margin-bottom: 20px; color: #0f172a; }
            </style>
          </head>
          <body>
            <h2>${title || 'QR Arabia'}</h2>
            <img src="${dataUrl}" onload="window.print();window.close();" />
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl backdrop-blur-xl sticky top-24">
      
      {/* Header with Live Status Indicator */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <h3 className="text-sm font-bold text-white tracking-wide">
            {t.livePreview}
          </h3>
        </div>

        {isDynamic ? (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[11px] font-bold">
            <Zap className="w-3 h-3 fill-emerald-400" />
            <span>Dynamic</span>
          </span>
        ) : (
          <span className="text-[11px] text-slate-400 font-medium px-2 py-0.5 rounded bg-slate-800">
            Static
          </span>
        )}
      </div>

      {/* Hidden Working Canvas */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Canvas Display Stage with Luxury Glass Effect */}
      <div className="relative flex items-center justify-center p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-slate-950 to-slate-900/90 border border-slate-800/80 shadow-inner mb-4 min-h-[300px] group">
        <canvas
          ref={framedCanvasRef}
          className="max-w-full max-h-[280px] object-contain rounded-xl shadow-2xl transition-transform duration-300 group-hover:scale-105"
        />
        {isGenerating && (
          <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center gap-3">
            <div className="w-10 h-10 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-bold text-emerald-400 animate-pulse">
              {lang === 'ar' ? 'جاري إنشاء وتحديث الكود...' : 'Generating QR Code...'}
            </span>
          </div>
        )}
      </div>

      {/* Target Destination & Live Test Link Box */}
      <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 mb-4 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Globe className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-semibold text-slate-300">
              {lang === 'ar' ? 'وجهة ومحتوى الرمز الحالي:' : 'Current Encoded Content:'}
            </span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-emerald-400 border border-emerald-500/20">
            {qrType.toUpperCase()}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span 
            className="text-xs font-mono text-white truncate max-w-[200px] sm:max-w-[260px] select-all" 
            title={textPayload}
          >
            {textPayload || 'https://google.com'}
          </span>

          {textPayload && (textPayload.startsWith('http://') || textPayload.startsWith('https://')) && (
            <button
              type="button"
              onClick={() => window.open(textPayload, '_blank', 'noopener,noreferrer')}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 text-[11px] font-bold transition-colors shrink-0"
              title="Open link in new tab"
            >
              <span>{lang === 'ar' ? 'فتح الرابط ↗' : 'Test Link ↗'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Generate / Save Trigger Button */}
      {onTriggerGenerate && (
        <button
          type="button"
          onClick={onTriggerGenerate}
          disabled={isGenerating}
          className="w-full mb-4 flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:via-teal-400 hover:to-cyan-400 text-slate-950 font-black text-sm shadow-xl shadow-emerald-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
        >
          <Sparkles className="w-4 h-4 fill-slate-950 stroke-none" />
          <span>{lang === 'ar' ? 'توليد وتطبيق الرمز (Generate QR)' : 'Generate & Render QR Code'}</span>
        </button>
      )}

      {/* Action Buttons: Save to Dashboard & Test Scan */}
      <div className="grid grid-cols-2 gap-2.5 mb-6">
        <button
          onClick={onSaveToDashboard}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700/90 text-white font-bold text-xs border border-slate-700 transition-colors"
        >
          <Save className="w-4 h-4 text-emerald-400" />
          <span>{t.saveToDashboard}</span>
        </button>

        <button
          onClick={onTestScanSimulation}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700/90 text-slate-200 font-bold text-xs border border-slate-700 transition-colors"
          title="Simulate smartphone scan"
        >
          <Scan className="w-4 h-4 text-cyan-400" />
          <span>{t.testScan}</span>
        </button>
      </div>

      {/* Export Controls */}
      <div className="space-y-4 pt-4 border-t border-slate-800">
        
        {/* Format Selector Pills (PNG, SVG, PDF, EPS, WebP, JPG) */}
        <div>
          <div className="flex items-center justify-between text-xs text-slate-300 font-semibold mb-2">
            <span>{t.exportFormats}</span>
            <span className="text-[11px] text-emerald-400 uppercase font-mono">{selectedFormat}</span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
            {(['png', 'svg', 'pdf', 'eps', 'webp', 'jpg'] as const).map((fmt) => (
              <button
                key={fmt}
                onClick={() => setSelectedFormat(fmt)}
                className={`py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all ${
                  selectedFormat === fmt
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/25'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>

        {/* Resolution Dropdown (for Raster exports) */}
        {['png', 'webp', 'jpg'].includes(selectedFormat) && (
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">{t.resolution}</label>
            <select
              value={selectedResolution}
              onChange={(e) => setSelectedResolution(parseInt(e.target.value))}
              className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-medium text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            >
              <option value={512}>{t.standard}</option>
              <option value={1024}>{t.highRes}</option>
              <option value={2048}>{t.printRes}</option>
              <option value={4096}>{t.ultraRes}</option>
            </select>
          </div>
        )}

        {/* Primary Download Trigger */}
        <button
          onClick={handleDownload}
          disabled={isExporting}
          className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-sm shadow-xl shadow-emerald-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
        >
          <Download className="w-4 h-4 stroke-[2.5]" />
          <span>{isExporting ? 'جاري المعالجة والتصدير...' : `${t.download} (${selectedFormat.toUpperCase()})`}</span>
        </button>

        {/* Secondary Quick Utilities (Copy Payload, Print) */}
        <div className="flex items-center justify-between gap-2 pt-2">
          <button
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white text-xs transition-colors"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedLink ? t.copied : (lang === 'ar' ? 'نسخ الرابط' : 'Copy Payload')}</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white text-xs transition-colors"
            title="Direct Browser Print"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'طباعة فورية' : 'Print'}</span>
          </button>
        </div>

      </div>

    </div>
  );
};

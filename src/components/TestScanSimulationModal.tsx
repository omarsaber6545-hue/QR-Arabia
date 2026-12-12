import React, { useState } from 'react';
import { 
  X, 
  Smartphone, 
  ExternalLink, 
  Copy, 
  Check, 
  Wifi, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Utensils, 
  Share2, 
  ShieldCheck, 
  Download,
  MessageCircle,
  Coins
} from 'lucide-react';
import { QRType, QRFormPayload, Language } from '../types/qr';
import { translations } from '../services/translations';

interface TestScanSimulationModalProps {
  type: QRType;
  payload: QRFormPayload;
  rawPayload: string;
  onClose: () => void;
  lang: Language;
}

export const TestScanSimulationModal: React.FC<TestScanSimulationModalProps> = ({
  type,
  payload,
  rawPayload,
  onClose,
  lang
}) => {
  const t = translations[lang];
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-sm bg-slate-950 border border-slate-800 rounded-[40px] p-6 shadow-2xl my-6 flex flex-col items-center ring-8 ring-slate-900">
        
        {/* Smartphone Speaker & Dynamic Island Notch */}
        <div className="w-24 h-4 bg-slate-900 rounded-full mb-6 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-slate-950 border border-slate-800" />
        </div>

        {/* Close Modal Button */}
        <button
          onClick={onClose}
          className="absolute top-5 end-5 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Phone Content Header */}
        <div className="w-full text-center pb-4 border-b border-slate-800/80 mb-5">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2">
            <ShieldCheck className="w-3 h-3" />
            <span>QR Scanner Recognized</span>
          </span>
          <h3 className="text-base font-extrabold text-white">
            {t.types[type] || type.toUpperCase()}
          </h3>
        </div>

        {/* Dynamic Mock Mobile View based on QR Type */}
        <div className="w-full bg-slate-900/90 rounded-2xl p-4 border border-slate-800 space-y-4 max-h-[420px] overflow-y-auto">
          
          {/* 1. vCard Contact Preview */}
          {type === 'vcard' && (
            <div className="space-y-3 text-center">
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 font-extrabold text-lg flex items-center justify-center mx-auto shadow-lg">
                {(payload.vcard?.firstName || 'M').charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">{payload.vcard?.firstName} {payload.vcard?.lastName}</h4>
                <p className="text-xs text-slate-400">{payload.vcard?.jobTitle} • {payload.vcard?.organization}</p>
              </div>

              <div className="space-y-2 text-start pt-2 border-t border-slate-800 text-xs">
                {payload.vcard?.mobilePhone && (
                  <a href={`tel:${payload.vcard.mobilePhone}`} className="flex items-center gap-2 p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-emerald-400 font-bold">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{payload.vcard.mobilePhone}</span>
                  </a>
                )}
                {payload.vcard?.email && (
                  <a href={`mailto:${payload.vcard.email}`} className="flex items-center gap-2 p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-cyan-400">
                    <Mail className="w-3.5 h-3.5" />
                    <span className="truncate">{payload.vcard.email}</span>
                  </a>
                )}
              </div>
            </div>
          )}

          {/* 2. Wi-Fi Connect */}
          {type === 'wifi' && (
            <div className="space-y-3 text-center">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/20 text-teal-400 flex items-center justify-center mx-auto">
                <Wifi className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">{payload.wifi?.ssid || 'Home_WiFi'}</h4>
                <p className="text-xs text-slate-400">{payload.wifi?.encryption} Network</p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs flex items-center justify-between">
                <span className="font-mono text-slate-300">••••••••</span>
                <button
                  onClick={() => handleCopy(payload.wifi?.password || '')}
                  className="text-emerald-400 font-bold flex items-center gap-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Key'}</span>
                </button>
              </div>
            </div>
          )}

          {/* 3. Restaurant Menu Mobile Card */}
          {type === 'menu' && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
                <Utensils className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-white">{payload.menu?.restaurantName || 'مطعم النخيل'}</span>
              </div>
              <div className="space-y-2">
                {(payload.menu?.items || []).map((item, idx) => (
                  <div key={idx} className="p-2 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center text-xs">
                    <div>
                      <p className="font-bold text-slate-100">{item.name}</p>
                      <p className="text-[10px] text-slate-400">{item.description}</p>
                    </div>
                    <span className="font-extrabold text-amber-400 shrink-0">{item.price} SAR</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. Default / URL / Raw Text */}
          {!['vcard', 'wifi', 'menu'].includes(type) && (
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 break-all max-h-36 overflow-y-auto">
                {rawPayload}
              </div>

              {rawPayload.startsWith('http') && (
                <a
                  href={rawPayload}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md"
                >
                  <span>{lang === 'ar' ? 'فتح الرابط في المتصفح' : 'Open Link in Browser'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}

        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full mt-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors"
        >
          {lang === 'ar' ? 'إغلاق المحاكاة' : 'Close Simulator'}
        </button>

      </div>
    </div>
  );
};

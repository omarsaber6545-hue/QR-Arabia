import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Filter, 
  Grid as GridIcon, 
  List, 
  BarChart3, 
  Download, 
  Trash2, 
  Copy, 
  Check, 
  Edit3, 
  ExternalLink, 
  Eye, 
  EyeOff, 
  Lock, 
  Calendar, 
  Star, 
  Zap, 
  Plus, 
  Layers, 
  MoreVertical,
  QrCode,
  ArrowUpDown,
  AlertCircle
} from 'lucide-react';
import { QRCodeRecord, Language, QRType } from '../types/qr';
import { translations } from '../services/translations';
import { renderQRCodeToCanvas, exportQRCode } from '../services/qrRenderer';

interface DashboardProps {
  codes: QRCodeRecord[];
  onSelectCodeForEdit: (code: QRCodeRecord) => void;
  onOpenAnalytics: (code: QRCodeRecord) => void;
  onOpenDynamicRedirect: (code: QRCodeRecord) => void;
  onDeleteCode: (id: string) => void;
  onToggleStatus: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onDuplicateCode: (code: QRCodeRecord) => void;
  onOpenCreateNew: () => void;
  lang: Language;
}

export const Dashboard: React.FC<DashboardProps> = ({
  codes,
  onSelectCodeForEdit,
  onOpenAnalytics,
  onOpenDynamicRedirect,
  onDeleteCode,
  onToggleStatus,
  onToggleFavorite,
  onDuplicateCode,
  onOpenCreateNew,
  lang
}) => {
  const t = translations[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'scans' | 'name'>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filter & Search Logic
  const filteredCodes = codes.filter((code) => {
    const matchesSearch = 
      code.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (code.shortCode && code.shortCode.toLowerCase().includes(searchQuery.toLowerCase())) ||
      code.type.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = 
      filterType === 'all' ||
      (filterType === 'dynamic' && code.isDynamic) ||
      (filterType === 'static' && !code.isDynamic) ||
      code.type === filterType;

    const matchesStatus = 
      filterStatus === 'all' ||
      (filterStatus === 'active' && code.isActive) ||
      (filterStatus === 'paused' && !code.isActive) ||
      (filterStatus === 'password' && code.isPasswordProtected) ||
      (filterStatus === 'favorite' && code.isFavorite);

    return matchesSearch && matchesType && matchesStatus;
  });

  // Sorting
  const sortedCodes = [...filteredCodes].sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    if (sortBy === 'oldest') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    if (sortBy === 'scans') return (b.scanCount || 0) - (a.scanCount || 0);
    if (sortBy === 'name') return a.title.localeCompare(b.title);
    return 0;
  });

  // Total Metrics
  const totalScans = codes.reduce((acc, curr) => acc + (curr.scanCount || 0), 0);
  const activeDynamicCount = codes.filter(c => c.isDynamic && c.isActive).length;

  const handleCopyShortlink = (code: QRCodeRecord) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://qrarabia.app';
    const link = code.isDynamic && code.shortCode ? `${origin}/#qr/${code.shortCode}` : (code.destinationUrl || origin);
    navigator.clipboard.writeText(link);
    setCopiedId(code.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Top Metrics Cards Banner */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">{lang === 'ar' ? 'إجمالي الأكواد' : 'Total QR Codes'}</span>
            <QrCode className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-white">{codes.length}</p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">{lang === 'ar' ? 'أكواد ديناميكية نشطة' : 'Active Dynamic QRs'}</span>
            <Zap className="w-4 h-4 text-teal-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-white">{activeDynamicCount}</p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">{lang === 'ar' ? 'إجمالي المسحات' : 'Total Scans'}</span>
            <BarChart3 className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-white">{totalScans.toLocaleString()}</p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">{lang === 'ar' ? 'معدل التفاعل' : 'Engagement Rate'}</span>
            <Star className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-white">
            {codes.length > 0 ? `${Math.round(totalScans / codes.length)} / كود` : '0'}
          </p>
        </div>

      </div>

      {/* Filter, Search & View Controls */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3.5 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
        
        {/* Search Field */}
        <div className="relative flex-1 min-w-[240px]">
          <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder={t.searchCodes}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full ps-10 pe-4 py-2 rounded-xl bg-slate-800/90 border border-slate-700 text-white placeholder-slate-400 text-xs focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>

        {/* Filters Group */}
        <div className="flex flex-wrap items-center gap-2">
          
          {/* Type Filter */}
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200"
          >
            <option value="all">{t.allTypes}</option>
            <option value="dynamic">{t.dynamicOnly}</option>
            <option value="static">{t.staticOnly}</option>
            <option value="website">Website</option>
            <option value="menu">Menu</option>
            <option value="vcard">vCard</option>
            <option value="wifi">Wi-Fi</option>
            <option value="pdf">PDF</option>
            <option value="whatsapp">WhatsApp</option>
          </select>

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200"
          >
            <option value="all">{lang === 'ar' ? 'جميع الحالات' : 'All Status'}</option>
            <option value="active">{t.active}</option>
            <option value="paused">{t.paused}</option>
            <option value="password">{t.passwordProtected}</option>
            <option value="favorite">{lang === 'ar' ? 'المفضلة ★' : 'Favorites ★'}</option>
          </select>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200"
          >
            <option value="newest">{t.newest}</option>
            <option value="scans">{t.mostScanned}</option>
            <option value="oldest">{t.oldest}</option>
            <option value="name">{t.nameAsc}</option>
          </select>

          {/* Grid / Table Toggle */}
          <div className="flex items-center bg-slate-800 rounded-xl p-0.5 border border-slate-700">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg text-slate-300 transition-colors ${
                viewMode === 'grid' ? 'bg-slate-700 text-white' : 'hover:text-white'
              }`}
              title="Grid View"
            >
              <GridIcon className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg text-slate-300 transition-colors ${
                viewMode === 'table' ? 'bg-slate-700 text-white' : 'hover:text-white'
              }`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* Codes Container */}
      {sortedCodes.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/40 rounded-3xl border border-slate-800/80 p-8">
          <QrCode className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-white mb-1">{t.noCodesYet}</h3>
          <p className="text-xs text-slate-400 mb-6 max-w-md mx-auto">
            {lang === 'ar' ? 'أنشئ أول رمز QR مخصص ومتحكم به لحظياً مع إحصائيات متقدمة وتعديل فوري للوجهة.' : 'Create your first branded QR code with live trackable analytics and instant destination edits.'}
          </p>
          <button
            onClick={onOpenCreateNew}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20"
          >
            <Plus className="w-4 h-4" />
            <span>{t.createNewQR}</span>
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sortedCodes.map((code) => (
            <DashboardCard
              key={code.id}
              code={code}
              lang={lang}
              copiedId={copiedId}
              onCopyLink={() => handleCopyShortlink(code)}
              onSelectForEdit={() => onSelectCodeForEdit(code)}
              onOpenAnalytics={() => onOpenAnalytics(code)}
              onOpenDynamicRedirect={() => onOpenDynamicRedirect(code)}
              onToggleStatus={() => onToggleStatus(code.id)}
              onToggleFavorite={() => onToggleFavorite(code.id)}
              onDuplicate={() => onDuplicateCode(code)}
              onDelete={() => onDeleteCode(code.id)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="bg-slate-800/80 text-slate-400 font-semibold border-b border-slate-700/80 uppercase">
                <tr>
                  <th className="px-4 py-3 text-start">{lang === 'ar' ? 'الرمز والعنوان' : 'QR & Title'}</th>
                  <th className="px-4 py-3 text-start">{lang === 'ar' ? 'النوع' : 'Type'}</th>
                  <th className="px-4 py-3 text-start">{lang === 'ar' ? 'المسحات' : 'Scans'}</th>
                  <th className="px-4 py-3 text-start">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
                  <th className="px-4 py-3 text-start">{lang === 'ar' ? 'التاريخ' : 'Date'}</th>
                  <th className="px-4 py-3 text-end">{lang === 'ar' ? 'الإجراءات' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {sortedCodes.map((code) => (
                  <tr key={code.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <ThumbnailCanvas code={code} size={40} />
                        <div>
                          <p className="font-bold text-slate-100 line-clamp-1">{code.title}</p>
                          {code.shortCode && (
                            <span className="text-[10px] text-emerald-400 font-mono">
                              qrarabia.app/#qr/{code.shortCode}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-[11px] font-medium text-slate-300 capitalize">
                        {t.types[code.type] || code.type}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => onOpenAnalytics(code)}
                        className="inline-flex items-center gap-1 text-emerald-400 font-bold hover:underline"
                      >
                        <BarChart3 className="w-3.5 h-3.5" />
                        <span>{(code.scanCount || 0).toLocaleString()}</span>
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        code.isActive
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}>
                        {code.isActive ? t.active : t.paused}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-400 text-[11px]">
                      {new Date(code.createdAt).toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US')}
                    </td>
                    <td className="px-4 py-3 text-end">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleCopyShortlink(code)}
                          className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                          title="Copy Link"
                        >
                          {copiedId === code.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={() => onOpenDynamicRedirect(code)}
                          className="p-1.5 text-slate-400 hover:text-teal-300 rounded-lg hover:bg-slate-800"
                          title="Edit Dynamic URL"
                        >
                          <Zap className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onSelectCodeForEdit(code)}
                          className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                          title="Edit Design & Content"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDeleteCode(code.id)}
                          className="p-1.5 text-rose-400 hover:text-rose-300 rounded-lg hover:bg-slate-800"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};

// Sub-Component: Dashboard Card
interface DashboardCardProps {
  code: QRCodeRecord;
  lang: Language;
  copiedId: string | null;
  onCopyLink: () => void;
  onSelectForEdit: () => void;
  onOpenAnalytics: () => void;
  onOpenDynamicRedirect: () => void;
  onToggleStatus: () => void;
  onToggleFavorite: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}

const DashboardCard: React.FC<DashboardCardProps> = ({
  code,
  lang,
  copiedId,
  onCopyLink,
  onSelectForEdit,
  onOpenAnalytics,
  onOpenDynamicRedirect,
  onToggleStatus,
  onToggleFavorite,
  onDuplicate,
  onDelete
}) => {
  const t = translations[lang];

  return (
    <div className="bg-slate-900/80 border border-slate-800 hover:border-slate-700/90 rounded-3xl p-5 shadow-xl flex flex-col justify-between transition-all group">
      
      {/* Top Card Row */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
              code.isDynamic
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                : 'bg-slate-800 text-slate-400'
            }`}>
              {code.isDynamic ? <Zap className="w-3 h-3 fill-emerald-400" /> : null}
              <span>{code.isDynamic ? 'Dynamic' : 'Static'}</span>
            </span>

            <span className="text-[10px] text-slate-400 font-medium">
              {t.types[code.type] || code.type}
            </span>
          </div>

          <button
            onClick={onToggleFavorite}
            className={`p-1 rounded-lg transition-colors ${
              code.isFavorite ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Star className="w-4 h-4 fill-current" />
          </button>
        </div>

        {/* Thumbnail & Title */}
        <div className="flex items-center gap-4 mb-4">
          <div 
            onClick={onSelectForEdit}
            className="w-20 h-20 rounded-2xl bg-slate-950 p-2 flex items-center justify-center border border-slate-800 shrink-0 cursor-pointer group-hover:scale-105 transition-transform"
          >
            <ThumbnailCanvas code={code} size={70} />
          </div>

          <div className="min-w-0 flex-1">
            <h4 
              onClick={onSelectForEdit}
              className="text-sm font-bold text-white hover:text-emerald-400 transition-colors line-clamp-2 cursor-pointer leading-snug"
            >
              {code.title}
            </h4>

            {code.shortCode && (
              <p className="text-[11px] font-mono text-emerald-400/90 truncate mt-1">
                qrarabia.app/#qr/{code.shortCode}
              </p>
            )}

            <p className="text-[10px] text-slate-400 mt-1">
              {new Date(code.createdAt).toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US')}
            </p>
          </div>
        </div>

        {/* Dynamic & Password Indicators */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {code.isPasswordProtected && (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/20">
              <Lock className="w-3 h-3" />
              <span>{t.passwordProtected}</span>
            </span>
          )}

          {code.expiryDate && (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20">
              <Calendar className="w-3 h-3" />
              <span>{new Date(code.expiryDate).toLocaleDateString()}</span>
            </span>
          )}
        </div>
      </div>

      {/* Bottom Card Actions & Stats */}
      <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
        
        {/* Scans Clickable Count */}
        <button
          onClick={onOpenAnalytics}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-emerald-400 font-bold text-xs border border-slate-700 transition-colors"
          title="View Scans & Geo Breakdown"
        >
          <BarChart3 className="w-3.5 h-3.5" />
          <span>{(code.scanCount || 0).toLocaleString()} {lang === 'ar' ? 'مسحة' : 'scans'}</span>
        </button>

        {/* Action Icon Buttons */}
        <div className="flex items-center gap-1">
          <button
            onClick={onCopyLink}
            className="p-2 rounded-xl bg-slate-800/70 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            title="Copy Link"
          >
            {copiedId === code.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          {code.isDynamic && (
            <button
              onClick={onOpenDynamicRedirect}
              className="p-2 rounded-xl bg-slate-800/70 hover:bg-slate-800 text-teal-400 hover:text-teal-300 transition-colors"
              title="Edit Target URL & Protection"
            >
              <Zap className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            onClick={onSelectForEdit}
            className="p-2 rounded-xl bg-slate-800/70 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            title="Edit QR"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={onDelete}
            className="p-2 rounded-xl bg-slate-800/70 hover:bg-rose-950/60 text-slate-400 hover:text-rose-300 transition-colors"
            title="Delete QR"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

    </div>
  );
};

// Thumbnail Canvas Component
const ThumbnailCanvas: React.FC<{ code: QRCodeRecord; size: number }> = ({ code, size }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const draw = async () => {
      const origin = typeof window !== 'undefined' ? window.location.origin : 'https://qrarabia.app';
      const text = code.isDynamic && code.shortCode ? `${origin}/#qr/${code.shortCode}` : (code.destinationUrl || 'https://qrarabia.app');
      
      const thumbConfig = { ...code.design, size: 256 };
      await renderQRCodeToCanvas(canvasRef.current!, text, thumbConfig);
    };
    draw();
  }, [code]);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className="rounded-lg object-contain"
    />
  );
};

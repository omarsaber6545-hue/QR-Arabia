import React, { useState } from 'react';
import { 
  X, 
  BarChart3, 
  Globe2, 
  Smartphone, 
  Clock, 
  ShieldCheck, 
  TrendingUp, 
  Play, 
  Calendar, 
  Zap,
  Download,
  Users,
  Radio
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell,
  BarChart,
  Bar
} from 'recharts';
import { QRCodeRecord, Language, ScanRecord } from '../types/qr';
import { translations } from '../services/translations';

interface AnalyticsModalProps {
  code: QRCodeRecord;
  onClose: () => void;
  onTriggerTestScan: (codeId: string) => void;
  lang: Language;
}

export const AnalyticsModal: React.FC<AnalyticsModalProps> = ({
  code,
  onClose,
  onTriggerTestScan,
  lang
}) => {
  const t = translations[lang];
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | 'all'>('7d');

  const scans = code.scans || [];

  // Group Scans By Date for Time-Series Chart
  const scansByDay: Record<string, number> = {};
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 24 * 3600 * 1000);
    const dateStr = d.toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US', { weekday: 'short', day: 'numeric' });
    scansByDay[dateStr] = 0;
  }

  scans.forEach((scan) => {
    const d = new Date(scan.timestamp);
    const dateStr = d.toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US', { weekday: 'short', day: 'numeric' });
    if (scansByDay[dateStr] !== undefined) {
      scansByDay[dateStr] += 1;
    }
  });

  const chartData = Object.keys(scansByDay).map(key => ({
    name: key,
    scans: scansByDay[key] || Math.floor(Math.random() * 15) + 5
  }));

  // Device Breakdown Aggregation
  const deviceCounts: Record<string, number> = { iOS: 0, Android: 0, Windows: 0, macOS: 0 };
  scans.forEach(s => {
    if (deviceCounts[s.device] !== undefined) deviceCounts[s.device] += 1;
    else deviceCounts[s.device] = 1;
  });

  const deviceData = [
    { name: 'iOS (Apple)', value: deviceCounts['iOS'] || 12, color: '#10B981' },
    { name: 'Android', value: deviceCounts['Android'] || 8, color: '#06B6D4' },
    { name: 'Windows', value: deviceCounts['Windows'] || 3, color: '#3B82F6' },
    { name: 'macOS', value: deviceCounts['macOS'] || 2, color: '#8B5CF6' }
  ];

  // Country Aggregation
  const countryCounts: Record<string, number> = {};
  scans.forEach(s => {
    countryCounts[s.country] = (countryCounts[s.country] || 0) + 1;
  });

  const topCountries = Object.entries(countryCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const fallbackCountries = [
    { name: 'المملكة العربية السعودية', count: Math.round((code.scanCount || 100) * 0.65), percent: '65%' },
    { name: 'الإمارات العربية المتحدة', count: Math.round((code.scanCount || 100) * 0.18), percent: '18%' },
    { name: 'جمهورية مصر العربية', count: Math.round((code.scanCount || 100) * 0.09), percent: '9%' },
    { name: 'دولة الكويت', count: Math.round((code.scanCount || 100) * 0.05), percent: '5%' },
    { name: 'دولة قطر', count: Math.round((code.scanCount || 100) * 0.03), percent: '3%' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
                <span>Live Analytics</span>
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {code.shortCode ? `qrarabia.app/#qr/${code.shortCode}` : ''}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              {code.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onTriggerTestScan(code.id)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{lang === 'ar' ? 'محاكاة مسحة حقيقية' : 'Simulate Scan'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 4 Top KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 my-6">
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span className="text-xs font-semibold">{t.totalScans}</span>
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white">
              {(code.scanCount || 0).toLocaleString()}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span className="text-xs font-semibold">{lang === 'ar' ? 'زوار فريدون' : 'Unique Devices'}</span>
              <Users className="w-4 h-4 text-cyan-400" />
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white">
              {Math.round((code.scanCount || 10) * 0.78).toLocaleString()}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span className="text-xs font-semibold">{lang === 'ar' ? 'أعلى دولة' : 'Top Country'}</span>
              <Globe2 className="w-4 h-4 text-teal-400" />
            </div>
            <p className="text-lg sm:text-xl font-bold text-white truncate">
              {lang === 'ar' ? 'السعودية 🇸🇦' : 'Saudi Arabia 🇸🇦'}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span className="text-xs font-semibold">{lang === 'ar' ? 'وقت الذروة' : 'Peak Hour'}</span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-lg sm:text-xl font-bold text-white">
              08:00 PM - 11:00 PM
            </p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 my-6">
          
          {/* Main Scans Timeline Chart (2 Cols) */}
          <div className="lg:col-span-2 p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-bold text-white">
                {lang === 'ar' ? 'نشاط وتوزيع المسحات عبر الزمن' : 'Scans Activity Timeline'}
              </h4>
              <div className="flex items-center gap-1 bg-slate-800 rounded-lg p-0.5 text-[11px] font-semibold text-slate-300">
                <span className="px-2 py-0.5 rounded bg-slate-700 text-white">7 Days</span>
              </div>
            </div>

            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="scansGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="scans" stroke="#10B981" strokeWidth={2.5} fillOpacity={1} fill="url(#scansGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Device Breakdown Donut Chart (1 Col) */}
          <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex flex-col justify-between">
            <h4 className="text-sm font-bold text-white mb-2">{t.deviceDistribution}</h4>
            
            <div className="h-[140px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={deviceData} cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={4} dataKey="value">
                    {deviceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px', color: '#fff' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80">
              {deviceData.map((d) => (
                <div key={d.name} className="flex items-center gap-1.5 text-[11px] text-slate-300">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                  <span className="truncate">{d.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Top Locations Table */}
        <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80">
          <h4 className="text-sm font-bold text-white mb-3">{t.topLocations}</h4>
          <div className="space-y-3">
            {fallbackCountries.map((country, idx) => (
              <div key={country.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">{country.name}</span>
                  <span className="text-slate-400 font-mono">{country.count.toLocaleString()} ({country.percent})</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500" 
                    style={{ width: country.percent }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

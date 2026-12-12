import React, { useState, useRef } from 'react';
import { 
  Palette, 
  Grid, 
  Image as ImageIcon, 
  Tag, 
  Sliders, 
  Sparkles, 
  Upload, 
  Check,
  ChevronDown,
  Layers,
  Circle,
  Square,
  ShieldAlert,
  QrCode
} from 'lucide-react';
import { 
  QRDesignConfig, 
  Language, 
  DotPattern, 
  CornerSquareType, 
  CornerDotType, 
  FrameType,
  ErrorCorrectionLevel,
  GradientType
} from '../types/qr';
import { translations } from '../services/translations';
import { PRESET_LOGOS } from '../services/qrRenderer';

interface CustomizerProps {
  design: QRDesignConfig;
  onChangeDesign: (updater: (prev: QRDesignConfig) => QRDesignConfig) => void;
  lang: Language;
  onApplyDesign?: () => void;
  isGenerating?: boolean;
}

export const Customizer: React.FC<CustomizerProps> = ({
  design,
  onChangeDesign,
  lang,
  onApplyDesign,
  isGenerating = false
}) => {
  const t = translations[lang];
  const [activeTab, setActiveTab] = useState<'colors' | 'patterns' | 'logo' | 'frame' | 'advanced'>('colors');
  const logoInputRef = useRef<HTMLInputElement>(null);

  const tabs = [
    { id: 'colors', label: t.customizeDesign, icon: Palette },
    { id: 'patterns', label: t.dotsPattern, icon: Grid },
    { id: 'logo', label: t.logoBranding, icon: ImageIcon },
    { id: 'frame', label: t.frameBanner, icon: Tag },
    { id: 'advanced', label: t.advancedSettings, icon: Sliders },
  ] as const;

  // Dot Pattern Options
  const dotPatterns: Array<{ id: DotPattern; labelAr: string; labelEn: string; icon: string }> = [
    { id: 'square', labelAr: 'مربعات كلاسيكية', labelEn: 'Classic Squares', icon: '■' },
    { id: 'rounded', labelAr: 'حواف ناعمة', labelEn: 'Rounded', icon: '▢' },
    { id: 'dots', labelAr: 'نقاط دائرية', labelEn: 'Smooth Dots', icon: '●' },
    { id: 'classy', labelAr: 'كلاسي منحني', labelEn: 'Classy Leaf', icon: '🍃' },
    { id: 'classy-rounded', labelAr: 'كلاسي دائري', labelEn: 'Classy Smooth', icon: '❖' },
    { id: 'diamond', labelAr: 'ماسي هندسي', labelEn: 'Diamond', icon: '◆' },
    { id: 'star', labelAr: 'نجوم مضيئة', labelEn: 'Stars', icon: '★' },
    { id: 'vertical-lines', labelAr: 'خطوط طولية', labelEn: 'Vertical', icon: '▮' },
    { id: 'horizontal-lines', labelAr: 'خطوط عرضية', labelEn: 'Horizontal', icon: '▬' },
  ];

  // Corner Square Options
  const cornerSquares: Array<{ id: CornerSquareType; labelAr: string; labelEn: string }> = [
    { id: 'square', labelAr: 'مربع قياسي', labelEn: 'Square' },
    { id: 'extra-rounded', labelAr: 'دائري ناعم', labelEn: 'Smooth Round' },
    { id: 'dot', labelAr: 'دائري كامل', labelEn: 'Full Circle' },
    { id: 'leaf', labelAr: 'ورقة شجر', labelEn: 'Leaf Accent' },
    { id: 'diamond', labelAr: 'ماسي', labelEn: 'Diamond Box' },
    { id: 'double-box', labelAr: 'مربع مزدوج', labelEn: 'Double Box' },
  ];

  // Corner Dot Options
  const cornerDots: Array<{ id: CornerDotType; labelAr: string; labelEn: string }> = [
    { id: 'square', labelAr: 'مربع', labelEn: 'Square Dot' },
    { id: 'dot', labelAr: 'دائرة', labelEn: 'Circle Dot' },
    { id: 'leaf', labelAr: 'ورقة', labelEn: 'Leaf Dot' },
    { id: 'diamond', labelAr: 'ماسي', labelEn: 'Diamond Dot' },
    { id: 'star', labelAr: 'نجمة', labelEn: 'Star Dot' },
  ];

  // Color Palette Presets
  const colorPresets = [
    { name: 'Obsidian', fg: '#0f172a', grad: '#1e293b' },
    { name: 'Emerald', fg: '#047857', grad: '#10b981' },
    { name: 'Royal Blue', fg: '#1d4ed8', grad: '#38bdf8' },
    { name: 'Purple Neon', fg: '#6d28d9', grad: '#c084fc' },
    { name: 'Dubai Gold', fg: '#b45309', grad: '#fbbf24' },
    { name: 'Rose Sunset', fg: '#be123c', grad: '#fb7185' },
    { name: 'Cyber Teal', fg: '#0f766e', grad: '#2dd4bf' },
  ];

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      onChangeDesign(prev => ({
        ...prev,
        logoKey: undefined,
        logoDataUrl: dataUrl
      }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-xl">
      
      {/* Sub Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto pb-3 mb-6 border-b border-slate-800 scrollbar-none">
        {tabs.map((tItem) => {
          const Icon = tItem.icon;
          const isActive = activeTab === tItem.id;
          return (
            <button
              key={tItem.id}
              onClick={() => setActiveTab(tItem.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tItem.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. Colors & Gradients Tab */}
      {activeTab === 'colors' && (
        <div className="space-y-6">
          
          {/* Quick Color Presets */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2.5">
              {lang === 'ar' ? 'تدرجات وألوان فاخرة سريعة' : 'Luxury Palette Presets'}
            </label>
            <div className="flex flex-wrap gap-2">
              {colorPresets.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => {
                    onChangeDesign(prev => ({
                      ...prev,
                      fgColor: preset.fg,
                      gradientType: 'linear',
                      gradientColor2: preset.grad,
                      gradientAngle: 45
                    }));
                  }}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-xs text-white"
                >
                  <div 
                    className="w-4 h-4 rounded-full shadow-inner"
                    style={{ background: `linear-gradient(135deg, ${preset.fg}, ${preset.grad})` }}
                  />
                  <span>{preset.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Fill Type: Solid, Linear Gradient, Radial Gradient */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">{lang === 'ar' ? 'نوع التلوين' : 'Color Fill Type'}</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => onChangeDesign(prev => ({ ...prev, gradientType: 'none' }))}
                className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                  design.gradientType === 'none'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                    : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                {t.singleColor}
              </button>
              <button
                onClick={() => onChangeDesign(prev => ({ ...prev, gradientType: 'linear' }))}
                className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                  design.gradientType === 'linear'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                    : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                {t.linearGradient}
              </button>
              <button
                onClick={() => onChangeDesign(prev => ({ ...prev, gradientType: 'radial' }))}
                className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                  design.gradientType === 'radial'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                    : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                {t.radialGradient}
              </button>
            </div>
          </div>

          {/* Color Pickers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{t.fgColor}</label>
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-800 border border-slate-700">
                <input
                  type="color"
                  value={design.fgColor}
                  onChange={(e) => onChangeDesign(prev => ({ ...prev, fgColor: e.target.value }))}
                  className="w-9 h-9 rounded-lg border-0 cursor-pointer bg-transparent"
                />
                <input
                  type="text"
                  value={design.fgColor}
                  onChange={(e) => onChangeDesign(prev => ({ ...prev, fgColor: e.target.value }))}
                  className="w-full bg-transparent text-sm font-mono text-white focus:outline-none uppercase"
                />
              </div>
            </div>

            {design.gradientType !== 'none' && (
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">{lang === 'ar' ? 'اللون الثاني للتدرج' : 'Gradient Secondary Color'}</label>
                <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-800 border border-slate-700">
                  <input
                    type="color"
                    value={design.gradientColor2}
                    onChange={(e) => onChangeDesign(prev => ({ ...prev, gradientColor2: e.target.value }))}
                    className="w-9 h-9 rounded-lg border-0 cursor-pointer bg-transparent"
                  />
                  <input
                    type="text"
                    value={design.gradientColor2}
                    onChange={(e) => onChangeDesign(prev => ({ ...prev, gradientColor2: e.target.value }))}
                    className="w-full bg-transparent text-sm font-mono text-white focus:outline-none uppercase"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Background Color & Transparency */}
          <div className="space-y-3 pt-2 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300">{t.bgColor}</label>
              <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={design.bgTransparent}
                  onChange={(e) => onChangeDesign(prev => ({ ...prev, bgTransparent: e.target.checked }))}
                  className="rounded text-emerald-500 bg-slate-800 border-slate-700"
                />
                <span>{t.transparentBg}</span>
              </label>
            </div>

            {!design.bgTransparent && (
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-800 border border-slate-700">
                <input
                  type="color"
                  value={design.bgColor}
                  onChange={(e) => onChangeDesign(prev => ({ ...prev, bgColor: e.target.value }))}
                  className="w-9 h-9 rounded-lg border-0 cursor-pointer bg-transparent"
                />
                <input
                  type="text"
                  value={design.bgColor}
                  onChange={(e) => onChangeDesign(prev => ({ ...prev, bgColor: e.target.value }))}
                  className="w-full bg-transparent text-sm font-mono text-white focus:outline-none uppercase"
                />
              </div>
            )}
          </div>

        </div>
      )}

      {/* 2. Dots & Corner Eyes Tab */}
      {activeTab === 'patterns' && (
        <div className="space-y-6">
          
          {/* Dot Patterns */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2.5">{t.dotsPattern}</label>
            <div className="grid grid-cols-3 sm:grid-cols-3 gap-2">
              {dotPatterns.map((pat) => (
                <button
                  key={pat.id}
                  onClick={() => onChangeDesign(prev => ({ ...prev, dotPattern: pat.id }))}
                  className={`p-3 rounded-xl border text-start transition-all flex flex-col items-center justify-center gap-1.5 ${
                    design.dotPattern === pat.id
                      ? 'bg-emerald-500/20 border-emerald-500/60 text-white'
                      : 'bg-slate-800/70 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span className="text-xl leading-none">{pat.icon}</span>
                  <span className="text-[11px] font-bold text-center">
                    {lang === 'ar' ? pat.labelAr : pat.labelEn}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Corner Square Shapes */}
          <div className="pt-2 border-t border-slate-800">
            <label className="block text-xs font-semibold text-slate-300 mb-2.5">{lang === 'ar' ? 'شكل إطار العين الخارجي' : 'Corner Eye Outer Frame'}</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {cornerSquares.map((sq) => (
                <button
                  key={sq.id}
                  onClick={() => onChangeDesign(prev => ({ ...prev, cornerSquareType: sq.id }))}
                  className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all ${
                    design.cornerSquareType === sq.id
                      ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-300'
                      : 'bg-slate-800/70 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {lang === 'ar' ? sq.labelAr : sq.labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Corner Dot Shapes */}
          <div className="pt-2 border-t border-slate-800">
            <label className="block text-xs font-semibold text-slate-300 mb-2.5">{lang === 'ar' ? 'شكل بؤبؤ العين الداخلي' : 'Corner Eye Inner Dot'}</label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {cornerDots.map((cd) => (
                <button
                  key={cd.id}
                  onClick={() => onChangeDesign(prev => ({ ...prev, cornerDotType: cd.id }))}
                  className={`p-2 rounded-xl border text-center text-xs font-bold transition-all ${
                    design.cornerDotType === cd.id
                      ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-300'
                      : 'bg-slate-800/70 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {lang === 'ar' ? cd.labelAr : cd.labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Independent Eye Colors */}
          <div className="pt-2 border-t border-slate-800 space-y-3">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={design.useCustomCornerSquareColor}
                onChange={(e) => onChangeDesign(prev => ({ 
                  ...prev, 
                  useCustomCornerSquareColor: e.target.checked,
                  useCustomCornerDotColor: e.target.checked
                }))}
                className="rounded text-emerald-500 bg-slate-800 border-slate-700"
              />
              <span>{t.customEyesColor}</span>
            </label>

            {design.useCustomCornerSquareColor && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">{t.cornerSquareColor}</label>
                  <div className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-800 border border-slate-700">
                    <input
                      type="color"
                      value={design.cornerSquareColor}
                      onChange={(e) => onChangeDesign(prev => ({ ...prev, cornerSquareColor: e.target.value }))}
                      className="w-8 h-8 rounded-lg border-0 cursor-pointer bg-transparent"
                    />
                    <span className="text-xs font-mono text-white uppercase">{design.cornerSquareColor}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">{t.cornerDotColor}</label>
                  <div className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-800 border border-slate-700">
                    <input
                      type="color"
                      value={design.cornerDotColor}
                      onChange={(e) => onChangeDesign(prev => ({ ...prev, cornerDotColor: e.target.value }))}
                      className="w-8 h-8 rounded-lg border-0 cursor-pointer bg-transparent"
                    />
                    <span className="text-xs font-mono text-white uppercase">{design.cornerDotColor}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      )}

      {/* 3. Logo & Brand Identity Tab */}
      {activeTab === 'logo' && (
        <div className="space-y-6">
          
          {/* Preset Logos Grid */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-xs font-semibold text-slate-300">{t.selectLogo}</label>
              {(design.logoKey || design.logoDataUrl) && (
                <button
                  onClick={() => onChangeDesign(prev => ({ ...prev, logoKey: undefined, logoDataUrl: undefined }))}
                  className="text-xs text-rose-400 hover:text-rose-300 font-semibold"
                >
                  {lang === 'ar' ? 'إزالة الشعار' : 'Remove Logo'}
                </button>
              )}
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {PRESET_LOGOS.map((logo) => {
                const isSelected = design.logoKey === logo.id && !design.logoDataUrl;
                return (
                  <button
                    key={logo.id}
                    onClick={() => onChangeDesign(prev => ({
                      ...prev,
                      logoKey: logo.id,
                      logoDataUrl: undefined
                    }))}
                    className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${
                      isSelected
                        ? 'bg-emerald-500/20 border-emerald-500/60 ring-2 ring-emerald-500/40'
                        : 'bg-slate-800/70 border-slate-700 hover:bg-slate-800'
                    }`}
                  >
                    <div 
                      className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                      style={{ backgroundColor: logo.color }}
                    >
                      {logo.name.charAt(0)}
                    </div>
                    <span className="text-[10px] text-slate-300 truncate w-full text-center">{logo.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Logo Upload */}
          <div className="pt-2 border-t border-slate-800">
            <label className="block text-xs font-semibold text-slate-300 mb-2">{t.uploadCustomLogo}</label>
            <input
              type="file"
              ref={logoInputRef}
              onChange={handleLogoUpload}
              accept="image/*"
              className="hidden"
            />
            <button
              onClick={() => logoInputRef.current?.click()}
              className="w-full flex items-center justify-center gap-2 p-3.5 rounded-xl border-2 border-dashed border-slate-700 hover:border-emerald-500/60 bg-slate-800/40 hover:bg-slate-800/80 text-xs font-bold text-slate-200 transition-colors"
            >
              <Upload className="w-4 h-4 text-emerald-400" />
              <span>{lang === 'ar' ? 'اختر صورة من جهازك (PNG, JPG, SVG)' : 'Browse Image from Device (PNG, SVG)'}</span>
            </button>
          </div>

          {/* Logo Adjustments */}
          {(design.logoKey || design.logoDataUrl) && (
            <div className="space-y-4 pt-2 border-t border-slate-800">
              <div>
                <div className="flex justify-between text-xs text-slate-300 mb-1">
                  <span>{t.logoSize}</span>
                  <span>{Math.round((design.logoSize || 0.22) * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.15"
                  max="0.32"
                  step="0.01"
                  value={design.logoSize || 0.22}
                  onChange={(e) => onChangeDesign(prev => ({ ...prev, logoSize: parseFloat(e.target.value) }))}
                  className="w-full accent-emerald-500 bg-slate-800 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">{t.logoShape}</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['none', 'circle', 'rounded', 'square'] as const).map((shape) => (
                    <button
                      key={shape}
                      onClick={() => onChangeDesign(prev => ({ ...prev, logoBgShape: shape }))}
                      className={`py-1.5 rounded-xl text-xs font-bold border capitalize ${
                        design.logoBgShape === shape
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}
                    >
                      {t[shape]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* 4. Frames & Banners Tab */}
      {activeTab === 'frame' && (
        <div className="space-y-6">
          
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2.5">{lang === 'ar' ? 'شكل الإطار والبانر' : 'Frame & Banner Style'}</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'none', labelAr: 'بدون إطار', labelEn: 'No Frame' },
                { id: 'bottom-banner', labelAr: 'بانر سفلي', labelEn: 'Bottom Banner' },
                { id: 'top-banner', labelAr: 'بانر علوي', labelEn: 'Top Banner' },
                { id: 'badge', labelAr: 'بطاقة فاخرة', labelEn: 'Badge Frame' },
              ].map((fr) => (
                <button
                  key={fr.id}
                  onClick={() => onChangeDesign(prev => ({ ...prev, frameType: fr.id as FrameType }))}
                  className={`p-3 rounded-xl border text-center text-xs font-bold transition-all ${
                    design.frameType === fr.id
                      ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-300'
                      : 'bg-slate-800/70 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {lang === 'ar' ? fr.labelAr : fr.labelEn}
                </button>
              ))}
            </div>
          </div>

          {design.frameType !== 'none' && (
            <div className="space-y-4 pt-2 border-t border-slate-800">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">{t.frameText}</label>
                <input
                  type="text"
                  placeholder="SCAN ME • امسح الكود"
                  value={design.frameText}
                  onChange={(e) => onChangeDesign(prev => ({ ...prev, frameText: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">{t.frameColor}</label>
                  <div className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-800 border border-slate-700">
                    <input
                      type="color"
                      value={design.frameColor}
                      onChange={(e) => onChangeDesign(prev => ({ ...prev, frameColor: e.target.value }))}
                      className="w-8 h-8 rounded-lg border-0 cursor-pointer bg-transparent"
                    />
                    <span className="text-xs font-mono text-white uppercase">{design.frameColor}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">{t.frameTextColor}</label>
                  <div className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-800 border border-slate-700">
                    <input
                      type="color"
                      value={design.frameTextColor}
                      onChange={(e) => onChangeDesign(prev => ({ ...prev, frameTextColor: e.target.value }))}
                      className="w-8 h-8 rounded-lg border-0 cursor-pointer bg-transparent"
                    />
                    <span className="text-xs font-mono text-white uppercase">{design.frameTextColor}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* 5. Advanced Precision Tab */}
      {activeTab === 'advanced' && (
        <div className="space-y-6">
          
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">{t.errorCorrectionLevel}</label>
            <p className="text-[11px] text-slate-400 mb-3">{t.errorCorrectionDesc}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'L', label: t.low },
                { id: 'M', label: t.medium },
                { id: 'Q', label: t.quartile },
                { id: 'H', label: t.high },
              ].map((ec) => (
                <button
                  key={ec.id}
                  onClick={() => onChangeDesign(prev => ({ ...prev, errorCorrection: ec.id as ErrorCorrectionLevel }))}
                  className={`p-2.5 rounded-xl border text-center text-xs font-bold ${
                    design.errorCorrection === ec.id
                      ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-300'
                      : 'bg-slate-800/70 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {ec.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>{t.margin}</span>
              <span>{design.margin} modules</span>
            </div>
            <input
              type="range"
              min="0"
              max="5"
              step="1"
              value={design.margin}
              onChange={(e) => onChangeDesign(prev => ({ ...prev, margin: parseInt(e.target.value) }))}
              className="w-full accent-emerald-500 bg-slate-800 rounded-lg"
            />
          </div>

        </div>
      )}

      {/* Quick Apply Design / Generate Action Button */}
      {onApplyDesign && (
        <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-end">
          <button
            type="button"
            onClick={onApplyDesign}
            disabled={isGenerating}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 hover:text-emerald-300 font-bold text-xs sm:text-sm border border-emerald-500/30 shadow-lg transition-all active:scale-95"
          >
            <QrCode className="w-4 h-4" />
            <span>{lang === 'ar' ? 'تطبيق التصميم وتوليد الرمز ⚡' : 'Apply Design & Generate ⚡'}</span>
          </button>
        </div>
      )}

    </div>
  );
};

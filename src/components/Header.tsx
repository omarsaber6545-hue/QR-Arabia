import React from 'react';
import { 
  QrCode, 
  LayoutDashboard, 
  Sparkles, 
  Layers, 
  Scan, 
  CreditCard, 
  Languages, 
  Moon, 
  Sun, 
  BarChart3, 
  ShieldCheck,
  User,
  Plus
} from 'lucide-react';
import { Language, ThemeMode, UserProfile } from '../types/qr';
import { translations } from '../services/translations';

interface HeaderProps {
  currentTab?: string;
  activeTab?: string;
  onSelectTab?: (tab: any) => void;
  onChangeTab?: (tab: any) => void;
  lang: Language;
  onToggleLang: () => void;
  theme?: ThemeMode;
  onToggleTheme?: () => void;
  user?: Partial<UserProfile>;
  totalSavedCodes?: number;
  onOpenNewQR?: () => void;
  onOpenPricing?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  activeTab,
  onSelectTab,
  onChangeTab,
  lang,
  onToggleLang,
  theme = 'dark',
  onToggleTheme,
  user = { name: 'عمر صابر', email: 'omarsaber@example.com', plan: 'PRO' },
  totalSavedCodes = 0,
  onOpenNewQR,
  onOpenPricing
}) => {
  const t = translations[lang];

  // Resolve active tab from either prop
  const effectiveTab = activeTab || currentTab || 'generator';
  const handleTabSelect = (tabId: string) => {
    if (tabId === 'pricing' && onOpenPricing) {
      onOpenPricing();
      return;
    }
    if (onSelectTab) onSelectTab(tabId);
    if (onChangeTab) {
      if (tabId === 'generator') onChangeTab('create');
      else onChangeTab(tabId);
    }
  };

  const navItems = [
    { id: 'generator', label: t.generator, icon: QrCode },
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard, badge: totalSavedCodes },
    { id: 'pricing', label: t.pricing, icon: CreditCard },
  ] as const;

  const userName = user?.name || (lang === 'ar' ? 'مستخدم كيو آر' : 'QR User');
  const userPlan = user?.plan || 'PRO';

  return (
    <header className="sticky top-0 z-40 w-full border-b backdrop-blur-xl bg-slate-950/85 dark:bg-slate-950/90 border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Brand Logo & Tag */}
          <div 
            onClick={() => handleTabSelect('generator')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-cyan-400 p-0.5 shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <QrCode className="w-6 h-6 text-emerald-400 group-hover:text-emerald-300 transition-colors" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl sm:text-2xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                  QR Arabia
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 tracking-wider">
                  PRO
                </span>
              </div>
              <span className="text-[11px] text-slate-400 font-medium hidden sm:inline-block truncate max-w-[200px]">
                {lang === 'ar' ? 'كيو آر أرابيا • المنصة الاحترافية' : 'Next-Gen Enterprise QR'}
              </span>
            </div>
          </div>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden sm:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800/80">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = effectiveTab === item.id || (item.id === 'generator' && effectiveTab === 'create');
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabSelect(item.id)}
                  className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-900/40'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      isActive ? 'bg-white/25 text-white' : 'bg-slate-800 text-slate-300'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Quick Create Button */}
            <button
              onClick={() => {
                if (onOpenNewQR) onOpenNewQR();
                else handleTabSelect('generator');
              }}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>{lang === 'ar' ? 'إنشاء كود جديد' : 'New QR Code'}</span>
            </button>

            {/* Language Switcher Button */}
            <button
              onClick={onToggleLang}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-800 transition-colors"
              title={lang === 'ar' ? 'Switch to English' : 'التحويل للغة العربية'}
            >
              <Languages className="w-4 h-4 text-emerald-400" />
              <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            {/* User Profile Pill */}
            <div 
              onClick={() => handleTabSelect('dashboard')}
              className="flex items-center gap-2.5 ps-2 pe-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 cursor-pointer hover:border-slate-700 transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-bold text-xs">
                {userName.charAt(0)}
              </div>
              <div className="hidden md:flex flex-col text-start">
                <span className="text-xs font-semibold text-slate-100 max-w-[110px] truncate leading-tight">
                  {userName}
                </span>
                <span className="text-[10px] text-emerald-400 font-medium">
                  {userPlan} Plan
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* Mobile Horizontal Sub-Navigation */}
        <div className="flex sm:hidden overflow-x-auto py-2 gap-1.5 scrollbar-none border-t border-slate-800/60 -mx-4 px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = effectiveTab === item.id || (item.id === 'generator' && effectiveTab === 'create');
            return (
              <button
                key={item.id}
                onClick={() => handleTabSelect(item.id)}
                className={`whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 transition-colors ${
                  isActive
                    ? 'bg-emerald-600 text-white font-semibold'
                    : 'bg-slate-900/70 text-slate-300 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? 'bg-white/20' : 'bg-slate-800'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
};

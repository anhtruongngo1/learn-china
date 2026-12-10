import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Cloud,
  CloudOff,
  Download,
  Gauge,
  LayoutDashboard,
  Languages,
  Loader2,
  LogIn,
  Moon,
  Settings,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AuthModal } from './AuthModal';

const NAV_ITEMS = [
  { to: '/', label: 'Tổng quan', shortLabel: 'Tổng quan', icon: LayoutDashboard, end: true },
  { to: '/knowledge', label: 'Giáo trình 3.0', shortLabel: 'Giáo trình', icon: BookOpen },
  { to: '/vocabulary', label: 'Kho từ vựng', shortLabel: 'Từ vựng', icon: Languages },
  { to: '/exercises', label: 'Kho bài tập', shortLabel: 'Bài tập', icon: ClipboardList },
  { to: '/generate', label: 'AI & Import', shortLabel: 'Tạo AI', icon: Sparkles },
  { to: '/settings', label: 'Cài đặt', shortLabel: 'Cài đặt', icon: Settings },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    settings,
    toggleTheme,
    setTtsRate,
    user,
    syncStatus,
    setAuthModalOpen,
    canInstallPwa,
    isPwaInstalled,
    triggerInstallPwa,
  } = useApp();
  const [pwaTip, setPwaTip] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleInstallClick = async () => {
    const res = await triggerInstallPwa();
    if (res === 'unavailable') {
      setPwaTip(true);
      setTimeout(() => setPwaTip(false), 5000);
    }
  };

  const renderSyncAndPwaButtons = (compact = false) => (
    <div className="flex items-center gap-1.5 flex-wrap">
      {/* Nút Đăng nhập lưu dữ liệu (hoặc Huy hiệu xanh đã đồng bộ) ngay bên cạnh nút Cài PWA */}
      {user ? (
        <button
          type="button"
          onClick={() => navigate('/settings')}
          title={`Đã đăng nhập: ${user.email || user.displayName || 'Tài khoản'} — Trạng thái đồng bộ Cloud`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800 text-xs font-semibold hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition"
        >
          {syncStatus === 'syncing' ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
          ) : syncStatus === 'offline' ? (
            <CloudOff className="w-3.5 h-3.5 shrink-0" />
          ) : (
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          )}
          <span className={compact ? 'max-w-[92px] truncate' : ''}>
            {syncStatus === 'syncing' ? 'Đang đồng bộ' : 'Đã đồng bộ'}
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setAuthModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-sm transition active:scale-95"
        >
          <LogIn className="w-3.5 h-3.5 shrink-0" />
          <span>{compact ? 'Đăng nhập' : 'Đăng nhập lưu dữ liệu'}</span>
        </button>
      )}

      {/* Nút Cài ứng dụng PWA */}
      {isPwaInstalled ? (
        <span
          title="Ứng dụng đã được cài đặt PWA offline"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-medium"
        >
          <Cloud className="w-3.5 h-3.5 text-emerald-500" />
          <span>{compact ? 'App' : 'Đã cài PWA'}</span>
        </span>
      ) : (
        <button
          type="button"
          onClick={handleInstallClick}
          title={canInstallPwa ? 'Cài ứng dụng về máy để học offline 100%' : 'Hướng dẫn cài ứng dụng PWA'}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition active:scale-95"
        >
          <Download className="w-3.5 h-3.5 shrink-0 text-brand-600 dark:text-brand-400" />
          <span>{compact ? 'Cài App' : 'Cài ứng dụng PWA'}</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 z-30">
        {/* Brand */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-white flex items-center justify-center font-zh text-xl font-bold shadow-md ring-2 ring-gold-400/50">
            汉
          </div>
          <div>
            <h1 className="font-bold text-base leading-tight text-slate-900 dark:text-white">ChinaMaster AL</h1>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              <span className="font-zh font-medium text-brand-600 dark:text-brand-400">中文大师</span> • HSK 3.0 (1–9)
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = item.end
              ? location.pathname === item.to
              : location.pathname.startsWith(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                  active
                    ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 font-semibold shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-brand-600 dark:text-brand-400' : ''}`} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Sidebar Bottom Controls */}
        <div className="p-3.5 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
          {/* Speed & Theme row */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setTtsRate(settings.ttsRate === 1.0 ? 0.75 : 1.0)}
              title="Đổi tốc độ phát âm tiếng Trung (zh-CN)"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium transition"
            >
              <Gauge className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
              <span>Đọc {settings.ttsRate === 0.75 ? 'Chậm 0.75x' : 'Thường 1.0x'}</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              title={settings.theme === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            >
              {settings.theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" />
              )}
            </button>
          </div>

          {/* Auth + PWA Side-by-side */}
          <div className="pt-0.5">{renderSyncAndPwaButtons(false)}</div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col lg:pl-64 min-h-screen">
        {/* Mobile & Tablet Top Header */}
        <header className="lg:hidden sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-3 py-2.5">
          <div className="flex items-center justify-between gap-2">
            <NavLink to="/" className="flex items-center gap-2 shrink-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-600 to-brand-800 text-white flex items-center justify-center font-zh text-base font-bold">
                汉
              </div>
              <span className="font-bold text-sm hidden sm:inline">ChinaMaster AL</span>
            </NavLink>

            <div className="flex items-center gap-1.5">
              {renderSyncAndPwaButtons(true)}
              <button
                type="button"
                onClick={() => setTtsRate(settings.ttsRate === 1.0 ? 0.75 : 1.0)}
                title="Tốc độ đọc tiếng Trung"
                className="px-2 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
              >
                {settings.ttsRate === 0.75 ? '0.75x' : '1.0x'}
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Đổi giao diện Sáng/Tối"
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              >
                {settings.theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </header>

        {/* Desktop Compact Top Utility Bar (optional subtle banner for quick access) */}
        <div className="hidden lg:flex items-center justify-between px-8 py-3 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/80 backdrop-blur sticky top-0 z-20">
          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            <span className="font-bold text-slate-700 dark:text-slate-200">ChinaMaster AL</span>{' '}
            <span className="font-zh text-brand-600 dark:text-brand-400">中文大师</span> • Chuẩn HSK 3.0 (3 Bậc / 9 Cấp: HSK 1 → HSK 9) • Sẵn sàng học offline
          </div>
          <div className="flex items-center gap-2.5">
            {renderSyncAndPwaButtons(false)}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition"
              title="Chuyển chế độ Sáng/Tối"
            >
              {settings.theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>
          </div>
        </div>

        {/* PWA Manual Install Tip Toast */}
        {pwaTip && (
          <div className="mx-4 lg:mx-8 mt-3 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 px-4 py-3 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between gap-3">
            <span>
              Để cài ứng dụng: trên <b>Chrome/Edge</b> bấm biểu tượng cài đặt trên thanh địa chỉ; trên <b>iPhone/Safari</b> bấm <b>Chia sẻ → Thêm vào Màn hình chính</b>.
            </span>
            <button type="button" onClick={() => setPwaTip(false)} className="font-bold shrink-0">
              Đóng
            </button>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 px-3.5 sm:px-6 lg:px-8 py-5 pb-24 lg:pb-10 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-t border-slate-200 dark:border-slate-800 pb-safe">
        <div className="grid grid-cols-6 gap-0.5 px-1 pt-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = item.end
              ? location.pathname === item.to
              : location.pathname.startsWith(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={`flex flex-col items-center justify-center py-1 rounded-lg transition ${
                  active
                    ? 'text-brand-600 dark:text-brand-400 font-semibold'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] mt-0.5 leading-none truncate max-w-full">{item.shortLabel}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      <AuthModal />
    </div>
  );
};

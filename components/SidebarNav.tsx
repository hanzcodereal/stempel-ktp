'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Eye,
  Info,
  LayoutGrid,
  Plus,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
} from 'lucide-react';

export const TELEGRAM_CHANNEL_URL = 'https://t.me/hanzdevoffc';

export type WorkspaceTab = 'studio' | 'settings' | 'preview' | 'privacy';

interface TelegramChannelLinkProps {
  className?: string;
}

export function TelegramChannelLink({ className = '' }: TelegramChannelLinkProps) {
  return (
    <a
      href={TELEGRAM_CHANNEL_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Buka Telegram Hanz Dev Official"
      title="Telegram Hanz Dev Official"
      className={`inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E6D8C6] bg-[#FFFCF7] text-[#A8643A] hover:bg-[#F1E3D3] active:bg-[#EFE3D3] transition-transform duration-150 hover:scale-105 active:scale-95 shrink-0 focus-visible:outline-2 focus-visible:outline-[#A8643A] focus-visible:outline-offset-2 ${className}`}
    >
      <Send className="w-4 h-4" aria-hidden={true} />
    </a>
  );
}

interface NavItem {
  id: WorkspaceTab;
  label: string;
  mobileLabel: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'studio', label: 'Studio', mobileLabel: 'Studio', icon: LayoutGrid },
  {
    id: 'settings',
    label: 'Pengaturan',
    mobileLabel: 'Atur',
    icon: SlidersHorizontal,
  },
  { id: 'preview', label: 'Pratinjau', mobileLabel: 'Pratinjau', icon: Eye },
  { id: 'privacy', label: 'Privasi', mobileLabel: 'Privasi', icon: ShieldCheck },
];

interface SidebarNavProps {
  activeTab: WorkspaceTab;
  hasPhoto: boolean;
  onSelectTab: (tab: WorkspaceTab) => void;
  onQuickUpload: () => void;
  onUseSample: () => void;
}

export function DesktopSidebar({
  activeTab,
  hasPhoto,
  onSelectTab,
  onQuickUpload,
  onUseSample,
}: SidebarNavProps) {
  return (
    <aside
      aria-label="Navigasi utama"
      className="hidden lg:flex lg:flex-col lg:w-[248px] lg:shrink-0 border-r border-[#E6D8C6] bg-[#FBF6EF] px-5 py-7 sticky top-0 h-screen"
    >
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onSelectTab('studio')}
          className="flex items-center gap-2.5 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#A8643A] focus-visible:outline-offset-4 rounded-xl min-w-0"
        >
          <Image
            src="/icon.svg"
            alt=""
            width={36}
            height={36}
            className="w-9 h-9 rounded-xl shrink-0 transition-transform duration-150 group-hover:scale-105"
          />
          <span className="font-display text-[17px] leading-none text-[#2B1D14] whitespace-nowrap">
            Stempel KTP
          </span>
        </button>

        <TelegramChannelLink />
      </div>

      <button
        type="button"
        onClick={onQuickUpload}
        className="mt-8 w-full flex items-center justify-between gap-3 rounded-2xl bg-[#FBF6EF] hover:bg-[#EFE3D3] border border-[#E6D8C6] px-4 py-3.5 text-left transition-colors cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#A8643A]"
      >
        <span className="text-sm font-semibold leading-snug text-[#2B1D14]">
          {hasPhoto ? (
            <>
              Ganti Foto
              <br />
              KTP
            </>
          ) : (
            <>
              Pilih Foto
              <br />
              Baru
            </>
          )}
        </span>
        <span className="w-10 h-10 rounded-full bg-[#A8643A] group-hover:bg-[#A8643A] text-white flex items-center justify-center shrink-0 transition-colors">
          <Plus className="w-5 h-5" aria-hidden={true} />
        </span>
      </button>

      <nav className="mt-7 flex-1 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`w-full min-h-[44px] flex items-center gap-3.5 rounded-xl px-3.5 text-sm transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'text-[#A8643A] font-semibold bg-[#EFE3D3]'
                  : 'text-[#5C4A3D] font-medium hover:text-[#2B1D14] hover:bg-[#F6EFE6]'
              }`}
            >
              <Icon
                className={`w-[18px] h-[18px] shrink-0 ${
                  active ? 'text-[#A8643A]' : 'text-[#8C7B6B]'
                }`}
                aria-hidden={true}
              />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-6 rounded-2xl bg-[#F3EBDF] border border-[#E6D8C6] p-4 space-y-3">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-[#A8643A]/10 text-[#A8643A] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" aria-hidden={true} />
          </span>
          <p className="text-xs font-semibold text-[#2B1D14] leading-tight">
            100% Lokal di Browser
          </p>
        </div>
        <p className="text-[11px] leading-relaxed text-[#5C4A3D]">
          Foto diproses di memori perangkat Anda. Tidak pernah diunggah ke server mana pun.
        </p>
        {!hasPhoto && (
          <button
            type="button"
            onClick={onUseSample}
            className="w-full min-h-[38px] rounded-xl bg-[#A8643A] hover:bg-[#A8643A] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Pakai Contoh Kartu
          </button>
        )}
      </div>

      <div className="mt-auto pt-6 border-t border-[#E6D8C6] flex flex-col gap-1">
        <Link
          href="/tentang"
          className="min-h-[40px] flex items-center gap-3 rounded-xl px-3.5 text-sm font-medium text-[#5C4A3D] hover:text-[#2B1D14] hover:bg-[#F6EFE6] transition-colors"
        >
          <Info className="w-4 h-4 text-[#8C7B6B]" aria-hidden={true} />
          Tentang Aplikasi
        </Link>
        <Link
          href="/developer"
          className="min-h-[40px] flex items-center gap-3 rounded-xl px-3.5 text-sm font-medium text-[#5C4A3D] hover:text-[#2B1D14] hover:bg-[#F6EFE6] transition-colors"
        >
          <UserRound className="w-4 h-4 text-[#8C7B6B]" aria-hidden={true} />
          Developer
        </Link>
      </div>
    </aside>
  );
}

interface MobileBottomNavProps {
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
}

export function MobileBottomNav({ activeTab, onSelectTab }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Navigasi seluler"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[#E6D8C6] bg-white/95 backdrop-blur-md pb-safe"
    >
      <div className="grid grid-cols-4 h-16 max-w-lg mx-auto px-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer ${
                active
                  ? 'text-[#A8643A] font-semibold'
                  : 'text-[#6E5E50] font-medium hover:text-[#2B1D14]'
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden={true} />
              <span className="text-[11px] leading-none whitespace-nowrap">
                {item.mobileLabel}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

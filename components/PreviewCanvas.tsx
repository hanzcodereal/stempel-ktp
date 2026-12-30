'use client';

import React from 'react';
import { Check, CreditCard, Download, Share2 } from 'lucide-react';
import type { ExportFormat } from '@/lib/watermark';
import type { ActivePhotoMeta } from '@/components/UploadZone';

interface PreviewCanvasProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  photoMeta: ActivePhotoMeta | null;
  exportFormat: ExportFormat;
  outputFilename: string;
  canSave: boolean;
  disabledReason: string | null;
  canShare: boolean;
  isExporting: boolean;
  savedNotice: string | null;
  onFormatChange: (format: ExportFormat) => void;
  onSave: () => void;
  onShare: () => void;
  onUseSample: () => void;
}

export function PreviewCanvas({
  canvasRef,
  photoMeta,
  exportFormat,
  outputFilename,
  canSave,
  disabledReason,
  canShare,
  isExporting,
  savedNotice,
  onFormatChange,
  onSave,
  onShare,
  onUseSample,
}: PreviewCanvasProps) {
  return (
    <section
      id="preview-section"
      aria-labelledby="preview-section-title"
      className="rounded-2xl border border-[#E6D8C6] bg-white overflow-hidden scroll-mt-24"
    >
      <div className="px-4 sm:px-5 py-3.5 border-b border-[#E6D8C6] flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h2
            id="preview-section-title"
            className="text-sm font-bold text-[#2B1D14] tracking-tight"
          >
            Pratinjau Langsung
          </h2>
        </div>

        <div
          role="radiogroup"
          aria-label="Format file ekspor"
          className="flex items-center gap-1 p-1 rounded-xl bg-[#EFE3D3] shrink-0"
        >
          <button
            type="button"
            role="radio"
            aria-checked={exportFormat === 'jpeg'}
            onClick={() => onFormatChange('jpeg')}
            className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              exportFormat === 'jpeg'
                ? 'bg-white text-[#A8643A] shadow-xs'
                : 'text-[#5C4A3D] hover:text-[#2B1D14]'
            }`}
          >
            JPG
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={exportFormat === 'png'}
            onClick={() => onFormatChange('png')}
            className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              exportFormat === 'png'
                ? 'bg-white text-[#A8643A] shadow-xs'
                : 'text-[#5C4A3D] hover:text-[#2B1D14]'
            }`}
          >
            PNG
          </button>
        </div>
      </div>

      <div className="preview-checkerboard relative p-4 sm:p-6 min-h-[260px] sm:min-h-[360px] lg:min-h-[420px] flex items-center justify-center">
        <canvas
          ref={canvasRef}
          data-testid="watermark-canvas"
          aria-label={
            photoMeta
              ? `Pratinjau ${photoMeta.isSample ? 'kartu contoh' : photoMeta.name} dengan watermark diagonal`
              : 'Kanvas pratinjau watermark'
          }
          className={
            photoMeta
              ? 'max-w-full w-auto h-auto max-h-[60vh] block rounded-xl shadow-md shadow-[#8A4F2A]/10 ring-1 ring-[#A8643A]/10 bg-white'
              : 'hidden'
          }
        />

        {!photoMeta && (
          <div className="max-w-xs w-full text-center space-y-4">
            <div className="mx-auto w-full max-w-[240px] aspect-[1.586/1] rounded-2xl border border-dashed border-[#C9B398] bg-white/90 flex flex-col items-center justify-center gap-2.5 p-4">
              <span className="w-10 h-10 rounded-xl bg-[#F1E3D3] text-[#A8643A] flex items-center justify-center">
                <CreditCard className="w-5 h-5" aria-hidden="true" />
              </span>
              <p className="text-xs font-semibold text-[#5C4A3D]">
                Belum ada foto dipilih
              </p>
            </div>
            <div className="space-y-2.5">
              <p className="text-xs text-[#5C4A3D] leading-relaxed">
                Pilih foto KTP dari perangkat Anda atau gunakan kartu contoh
                untuk langsung mencoba watermark.
              </p>
              <button
                type="button"
                onClick={onUseSample}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border border-[#D2BCA1] bg-white text-xs font-semibold text-[#A8643A] hover:bg-[#EFE3D3] transition-colors cursor-pointer"
              >
                <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
                Gunakan Contoh Kartu
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="px-4 sm:px-5 py-4 border-t border-[#E6D8C6] space-y-3 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-[#5C4A3D]">
          <span className="font-mono font-medium truncate" data-testid="export-filename">
            {outputFilename}
          </span>
          <span className="whitespace-nowrap">
            {exportFormat === 'jpeg' ? 'Kualitas 92% · ' : ''}EXIF dihapus otomatis
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={onSave}
            disabled={!canSave || isExporting}
            className="flex-1 w-full min-h-[48px] px-5 rounded-xl bg-[#A8643A] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#8A4F2A] active:bg-[#8A4F2A] transition-colors cursor-pointer disabled:bg-[#E9DCCB] disabled:text-[#8C7B6B] disabled:cursor-not-allowed whitespace-nowrap"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            {isExporting ? 'Menyiapkan File...' : 'Simpan Hasil'}
          </button>

          {canShare && (
            <button
              type="button"
              onClick={onShare}
              disabled={!canSave || isExporting}
              className="sm:w-auto w-full min-h-[48px] px-5 rounded-xl border border-[#DCCBB5] bg-white text-[#A8643A] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#F3EBDF] active:bg-[#F1E3D3] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
              Bagikan
            </button>
          )}
        </div>

        {disabledReason && !savedNotice && (
          <p className="text-xs text-[#5C4A3D]" data-testid="save-hint">
            {disabledReason}
          </p>
        )}

        {savedNotice && (
          <p
            role="status"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A8643A]"
          >
            <Check className="w-3.5 h-3.5 text-[#A8643A]" aria-hidden="true" />
            {savedNotice}
          </p>
        )}
      </div>
    </section>
  );
}

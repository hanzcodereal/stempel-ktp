'use client';

import React, { useId, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CreditCard,
  ImagePlus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { ACCEPTED_MIME_TYPES, formatFileSize } from '@/lib/watermark';

export interface ActivePhotoMeta {
  name: string;
  width: number;
  height: number;
  sizeBytes?: number;
  isSample: boolean;
}

interface UploadZoneProps {
  photoMeta: ActivePhotoMeta | null;
  errorMessage: string | null;
  warningMessage: string | null;
  isLoading: boolean;
  fileInputRef?: React.RefObject<HTMLInputElement | null>;
  onFileSelected: (file: File) => void;
  onUseSample: () => void;
  onReset: () => void;
}

export function UploadZone({
  photoMeta,
  errorMessage,
  warningMessage,
  isLoading,
  fileInputRef,
  onFileSelected,
  onUseSample,
  onReset,
}: UploadZoneProps) {
  const inputId = useId();
  const internalRef = useRef<HTMLInputElement>(null);
  const inputRef = fileInputRef ?? internalRef;
  const [isDragging, setIsDragging] = useState(false);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelected(file);
    }
    event.target.value = '';
  };

  const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const related = event.relatedTarget as Node | null;
    if (!related || !event.currentTarget.contains(related)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      onFileSelected(file);
    }
  };

  const triggerFilePicker = () => {
    inputRef.current?.click();
  };

  return (
    <section
      id="upload-section"
      aria-labelledby="upload-section-title"
      className="space-y-3 scroll-mt-24"
    >
      <div className="flex items-center justify-between gap-2">
        <h2
          id="upload-section-title"
          className="text-sm font-bold text-[#2B1D14] tracking-tight"
        >
          Foto KTP
        </h2>
        {!photoMeta && (
          <button
            type="button"
            onClick={onUseSample}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-semibold text-[#A8643A] hover:text-[#8A4F2A] underline underline-offset-4 decoration-[#C9B398] hover:decoration-[#A8643A] transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
          >
            <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
            Gunakan Contoh Kartu
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={ACCEPTED_MIME_TYPES.join(',')}
        onChange={handleInputChange}
        className="sr-only"
        aria-label="Pilih foto KTP (JPG, PNG, atau WebP)"
      />

      {!photoMeta ? (
        <div
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`rounded-2xl border border-dashed transition-colors ${
            isDragging
              ? 'border-[#A8643A] bg-[#F1E3D3]'
              : 'border-[#C9B398] bg-[#FBF6EF] hover:border-[#A8643A]'
          }`}
        >
          <button
            type="button"
            onClick={triggerFilePicker}
            disabled={isLoading}
            className="w-full px-5 py-7 flex flex-col items-center justify-center text-center gap-2.5 min-h-[144px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A8643A] focus-visible:outline-offset-2 rounded-2xl disabled:opacity-60"
          >
            <span className="w-11 h-11 rounded-2xl bg-[#F1E3D3] text-[#A8643A] flex items-center justify-center">
              <ImagePlus className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#2B1D14]">
                {isLoading
                  ? 'Memuat gambar...'
                  : isDragging
                    ? 'Lepaskan foto di sini'
                    : 'Pilih foto atau tarik ke sini'}
              </p>
              <p className="text-xs text-[#5C4A3D]">
                Format JPG, PNG, atau WebP · Kamera atau galeri
              </p>
            </div>
          </button>
        </div>
      ) : (
        <div
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`rounded-2xl p-4 transition-colors ${
            isDragging ? 'bg-[#F1E3D3]' : 'bg-[#F3EBDF]'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-0.5">
              <p className="text-sm font-semibold text-[#2B1D14] truncate">
                {photoMeta.isSample ? 'Kartu contoh (simulasi)' : photoMeta.name}
              </p>
              <p className="font-mono text-xs text-[#5C4A3D] tabular-nums">
                {photoMeta.width} × {photoMeta.height} px
                {typeof photoMeta.sizeBytes === 'number' && !photoMeta.isSample
                  ? ` · ${formatFileSize(photoMeta.sizeBytes)}`
                  : ''}
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={triggerFilePicker}
              disabled={isLoading}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 rounded-xl bg-white border border-[#E0CFB9] text-xs font-semibold text-[#A8643A] hover:bg-[#F1E3D3] active:bg-[#F1E3D3] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Ganti Foto
            </button>
            <button
              type="button"
              onClick={onReset}
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 rounded-xl bg-white border border-[#E0CFB9] text-xs font-semibold text-[#5C4A3D] hover:text-[#8A4F2A] hover:border-[#F1D9C6] hover:bg-[#FBF0E6] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              Hapus
            </button>
          </div>
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-[#F1D9C6] bg-[#FBF0E6] px-3.5 py-2.5 text-xs text-[#7A3E1F]"
        >
          <AlertCircle
            className="w-4 h-4 shrink-0 mt-0.5 text-[#A8643A]"
            aria-hidden="true"
          />
          <p className="leading-relaxed font-medium">{errorMessage}</p>
        </div>
      )}

      {warningMessage && !errorMessage && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-[#D2BCA1] bg-[#F3EBDF] px-3.5 py-2.5 text-xs text-[#5C4A3D]"
        >
          <AlertTriangle
            className="w-4 h-4 shrink-0 mt-0.5 text-[#8A4F2A]"
            aria-hidden="true"
          />
          <p className="leading-relaxed font-medium">{warningMessage}</p>
        </div>
      )}
    </section>
  );
}

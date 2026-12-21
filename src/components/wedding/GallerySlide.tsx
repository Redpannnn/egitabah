"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { ASSET, WEDDING } from "@/lib/config";
import SmartImage from "./SmartImage";

/**
 * Slide 6 — Our Gallery.
 * Latar slide memakai BG.jpg (kertas kraft, dari config.ts → ASSET.galleryBg,
 * fallback raw GitHub → jsDelivr lewat SmartImage, object-cover).
 * Kumpulan foto mempelai dalam grid ala polaroid (4 potret + 1 lebar).
 * Tap foto → lightbox layar penuh (pindah pakai tombol ‹ ›,
 * tutup pakai ✕ / tap area gelap / tombol Esc di keyboard).
 *
 * CATATAN: lightbox sengaja DI LUAR <section @container>, karena
 * CSS containment (container queries) menjadikan section sebagai
 * containing block position:fixed — kalau di dalam, backdrop
 * "fullscreen" cuma selebar kolom undangan, bukan seluruh layar.
 */
export default function GallerySlide() {
  const [active, setActive] = useState<number | null>(null);
  const total = ASSET.gallery.length;

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setActive((cur) => (cur === null ? cur : (cur + dir + total) % total)),
    [total],
  );

  // Navigasi lightbox pakai keyboard: Esc tutup, ← → pindah foto
  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, close, step]);

  // Kunci scroll halaman saat lightbox terbuka
  useEffect(() => {
    if (active === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [active]);

  return (
    <>
      <section
        className="@container relative w-full overflow-hidden bg-[#f4ecdd]"
        aria-label="Our Gallery — Egi & Tabah"
      >
        {/* ── Latar BG.jpg (kertas kraft) — menutupi seluruh slide ── */}
        <SmartImage
          srcs={ASSET.galleryBg}
          alt="Latar kertas kraft — Our Gallery"
          className="absolute inset-0 h-full w-full select-none object-cover"
        />

        {/* ── Konten di atas latar ── */}
        <div className="relative z-10 px-[7cqw] pb-[10cqw] pt-[9cqw]">
          {/* ── Judul slide ── */}
          <div className="mb-[7cqw] text-center">
            <span className="font-elegant block text-[2.4cqw] uppercase tracking-[0.42em] text-[#a98a5b]">
              Momen Bahagia Kami
            </span>
            <h2 className="font-script mt-[1.6cqw] text-[10.5cqw] leading-none text-[#7b2d26]">
              Our Gallery
            </h2>
            <div className="mt-[2.6cqw] flex items-center justify-center gap-[2.2cqw]">
              <span className="h-px w-[13cqw] bg-[#a98a5b]/50" />
              <span className="h-[1.7cqw] w-[1.7cqw] rotate-45 bg-[#a98a5b]/70" />
              <span className="h-px w-[13cqw] bg-[#a98a5b]/50" />
            </div>
          </div>

          {/* ── Grid foto ala polaroid ── */}
          <div className="grid grid-cols-2 gap-[3.4cqw]">
            {ASSET.gallery.map((srcs, i) => {
              const wide = i === 4; // foto terakhir ditampilkan lebar penuh
              return (
                <button
                  key={srcs[0]}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Lihat foto ${i + 1} dari ${total}`}
                  className={`group cursor-pointer overflow-hidden rounded-[1.4cqw] border border-[#a98a5b]/35 bg-white p-[1.7cqw] shadow-[0_5px_16px_rgba(94,44,32,0.20)] transition-transform duration-300 hover:rotate-0 hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7b2d26]/60 ${
                    i % 2 === 0 ? "rotate-[-1.1deg]" : "rotate-[1.1deg]"
                  } ${wide ? "col-span-2" : ""}`}
                >
                  <div
                    className={`w-full overflow-hidden rounded-[0.8cqw] bg-[#e8dcc4] ${
                      wide ? "aspect-[16/9]" : "aspect-[4/5]"
                    }`}
                  >
                    <SmartImage
                      srcs={srcs}
                      alt={`Foto ${i + 1} — ${WEDDING.couple}`}
                      className="h-full w-full select-none object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Lightbox layar penuh (di luar section @container) ── */}
      {active !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#2a150f]/92 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ${active + 1} dari ${total}`}
        >
          <SmartImage
            key={active}
            srcs={ASSET.gallery[active]}
            alt={`Foto ${active + 1} — ${WEDDING.couple}`}
            eager
            className="max-h-[76svh] max-w-[88svw] rounded-md object-contain shadow-2xl"
          />

          {/* Tombol tutup */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              close();
            }}
            aria-label="Tutup galeri"
            className="absolute right-[3.5svw] top-[3svh] flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white/90 backdrop-blur-md transition hover:bg-black/60 active:scale-95"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>

          {/* Tombol sebelumnya / berikutnya */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Foto sebelumnya"
            className="absolute left-[2.5svw] top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white/90 backdrop-blur-md transition hover:bg-black/60 active:scale-95"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Foto berikutnya"
            className="absolute right-[2.5svw] top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white/90 backdrop-blur-md transition hover:bg-black/60 active:scale-95"
          >
            <ChevronRight className="h-6 w-6" aria-hidden />
          </button>

          {/* Penanda urutan foto */}
          <div className="absolute bottom-[4svh] left-1/2 -translate-x-1/2 rounded-full border border-white/25 bg-black/40 px-4 py-1.5 text-xs tracking-[0.3em] text-white/85 backdrop-blur-md">
            {active + 1} / {total}
          </div>
        </div>
      )}
    </>
  );
}

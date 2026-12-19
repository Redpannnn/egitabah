"use client";

import { MapPin } from "lucide-react";
import { ASSET, RESEPSI_MAPS, WEDDING } from "@/lib/config";
import SmartImage from "./SmartImage";

/**
 * Slide 5 — Resepsi Pernikahan.
 * Tombol Maps KECIL di tengah, tepat di bawah alamat
 * "Jambur Tamsaka Jl. Jamin Ginting ..." (posisi di config RESEPSI_MAPS),
 * mengarah ke Google Maps Jambur Tamsaka Medan.
 */
export default function ResepsiSlide() {
  return (
    <section
      className="@container relative w-full overflow-hidden bg-[#f4ecdd]"
      aria-label={`Resepsi — ${WEDDING.resepsi.dateLabel}`}
    >
      <SmartImage
        srcs={ASSET.resepsi}
        alt={`Resepsi Pernikahan — ${WEDDING.resepsi.dateLabel}, ${WEDDING.resepsi.venue}`}
        className="block h-auto w-full select-none"
      />

      {/* Tombol Maps kecil — di bawah alamat */}
      <a
        href={WEDDING.resepsi.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Lokasi Resepsi di Google Maps"
        style={{
          top: `${RESEPSI_MAPS.topPct}%`,
          left: `${RESEPSI_MAPS.leftPct}%`,
          transform: "translate(-50%, 0)",
        }}
        className="absolute z-20 inline-flex items-center gap-[1.2cqw] whitespace-nowrap rounded-full bg-[#7b2d26]/92 px-[3cqw] py-[1.1cqw] text-[2.2cqw] font-semibold tracking-wide text-[#f9f2e3] shadow-[0_4px_14px_rgba(94,44,32,0.45)] backdrop-blur-md transition hover:opacity-95 active:scale-95"
      >
        <MapPin className="h-[2.4cqw] w-[2.4cqw]" aria-hidden />
        {RESEPSI_MAPS.label}
      </a>
    </section>
  );
}

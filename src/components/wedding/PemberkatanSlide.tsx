"use client";

import { MapPin } from "lucide-react";
import { ASSET, COUNTDOWN_BOX, PEMBERKATAN_MAPS, WEDDING } from "@/lib/config";
import { useCountdown } from "./useCountdown";
import SmartImage from "./SmartImage";

/**
 * Slide 4 — Pemberkatan Pernikahan.
 * • Tombol Maps KECIL di sisi KANAN, tepat di bawah teks
 *   "Gereja GBKP Runggun Jadimeriah" (posisi di config PEMBERKATAN_MAPS).
 * • Angka countdown (Hari / Jam / Menit / Detik) dioverlay TEPAT DI
 *   ATAS label "Hari Jam menit Detik" yang sudah ada di gambar —
 *   menghitung mundur ke Selasa, 5 Januari 2027 pukul 07.30 WIB.
 */
export default function PemberkatanSlide() {
  const t = useCountdown(WEDDING.pemberkatan.dateISO);
  const { bottomPct, fontSizeCqw, labelCenters } = COUNTDOWN_BOX;

  const items = [
    { label: "Hari", value: t.d },
    { label: "Jam", value: t.h },
    { label: "Menit", value: t.m },
    { label: "Detik", value: t.s },
  ];

  return (
    <section
      className="@container relative w-full overflow-hidden bg-[#f4ecdd]"
      aria-label={`Pemberkatan — ${WEDDING.pemberkatan.dateLabel}`}
    >
      <SmartImage
        srcs={ASSET.pemberkatan}
        alt={`Pemberkatan Pernikahan — ${WEDDING.pemberkatan.dateLabel}`}
        className="block h-auto w-full select-none"
      />

      {/* Angka countdown — 4 kolom persis di atas label gambar */}
      <div
        style={{ bottom: `${bottomPct}%` }}
        className="absolute inset-x-0 z-10"
      >
        <div className="relative mx-auto h-full w-full">
          {items.map((item, i) => (
            <span
              key={item.label}
              className="absolute bottom-0 -translate-x-1/2 whitespace-nowrap font-elegant font-bold tabular-nums text-[#5e2c20]"
              style={{
                left: `${labelCenters[i]}%`,
                fontSize: `${fontSizeCqw}cqw`,
              }}
            >
              {String(item.value).padStart(2, "0")}
            </span>
          ))}
        </div>
      </div>

      {/* Tombol Maps kecil — kanan, di bawah nama gereja */}
      <a
        href={WEDDING.pemberkatan.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Lokasi Pemberkatan di Google Maps"
        style={{
          top: `${PEMBERKATAN_MAPS.topPct}%`,
          left: `${PEMBERKATAN_MAPS.leftPct}%`,
          transform: "translate(-50%, 0)",
        }}
        className="absolute z-20 inline-flex items-center gap-[1.2cqw] whitespace-nowrap rounded-full bg-[#7b2d26]/92 px-[3cqw] py-[1.1cqw] text-[2.2cqw] font-semibold tracking-wide text-[#f9f2e3] shadow-[0_4px_14px_rgba(94,44,32,0.45)] backdrop-blur-md transition hover:opacity-95 active:scale-95"
      >
        <MapPin className="h-[2.4cqw] w-[2.4cqw]" aria-hidden />
        {PEMBERKATAN_MAPS.label}
      </a>
    </section>
  );
}

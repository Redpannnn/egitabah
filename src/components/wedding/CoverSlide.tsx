"use client";

import { useState, useEffect } from "react";
import { MailOpen } from "lucide-react";
import { ASSET, COVER_LAYOUT } from "@/lib/config";
import { useCoverRect } from "./useCoverRect";
import SmartImage from "./SmartImage";

type CoverSlideProps = {
  guestName: string;
  onOpen: () => void;
};

/**
 * Slide 1 — Opening undangan (OPENING.jpg).
 * • Nama tamu tepat di bawah teks "Kepada Yth. Bapak/Ibu/Saudara/i :"
 * • Tombol BUKA UNDANGAN di area kertas krem di bawah nama.
 * Begitu dibuka, slide ini DIHAPUS dari tampilan (tidak muncul lagi)
 * — langsung masuk ke slide Wishing dan sisanya cukup di-scroll.
 */
export default function CoverSlide({ guestName, onOpen }: CoverSlideProps) {
  const { ref, rect } = useCoverRect(
    COVER_LAYOUT.natW,
    COVER_LAYOUT.natH,
    "auto"
  );

  const [srcIdx, setSrcIdx] = useState(0);
  const currentSrc = ASSET.opening[Math.min(srcIdx, ASSET.opening.length - 1)];

  // Posisi overlay mengikuti koordinat media (persen dari tinggi tampil)
  const nameTop = COVER_LAYOUT.nameTopPct * rect.dispH - rect.offY;
  const buttonTop = COVER_LAYOUT.buttonTopPct * rect.dispH - rect.offY;
  const nameSize = Math.max(22, Math.round(50 * rect.scale));

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[80] overflow-hidden bg-[#f4ecdd]"
      role="dialog"
      aria-label="Cover undangan"
    >
      <SmartImage
        srcs={ASSET.opening}
        alt="The Wedding of Egi & Tabah"
        eager
        className="pointer-events-none absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 select-none"
        style={{ width: rect.dispW, height: rect.dispH }}
      />

      {/* Nama tamu — persis di bawah "Kepada Yth. Bapak/Ibu/Saudara/i:" */}
      <div
        className="absolute inset-x-0 z-10 px-10 text-center"
        style={{ top: nameTop }}
      >
        <span
          className="block break-words font-script leading-snug text-[#5e2c20]"
          style={{ fontSize: nameSize, textShadow: "0 1px 8px rgba(244,236,221,0.9)" }}
        >
          {guestName}
        </span>
      </div>

      {/* Tombol BUKA UNDANGAN — di bawah nama tamu */}
      <div
        className="absolute inset-x-0 z-10 flex justify-center"
        style={{ top: buttonTop }}
      >
        <button
          onClick={onOpen}
          className="animate-soft-pulse flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#7b2d26] px-6 py-2.5 text-[11px] font-medium tracking-[0.22em] text-[#f9f2e3] shadow-[0_8px_24px_rgba(123,45,38,0.45)] transition-transform hover:scale-105 active:scale-95"
        >
          <MailOpen className="h-3.5 w-3.5" aria-hidden />
          BUKA UNDANGAN
        </button>
      </div>
    </div>
  );
}

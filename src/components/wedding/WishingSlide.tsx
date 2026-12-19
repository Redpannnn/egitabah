"use client";

import { useState } from "react";
import { ASSET, WEDDING } from "@/lib/config";
import SmartImage from "./SmartImage";

/**
 * Slide 2 — Wishing ("OUR WISH WEDDING" — WHISING.jpg).
 * Slide paling atas setelah "Buka Undangan" ditekan; dari slide ini
 * sampai slide akhir cukup di-scroll ke bawah.
 * Musik (Shane Filan - Beautiful In White) otomatis play saat tamu
 * masuk ke slide ini — trigger-nya gesture klik tombol Buka Undangan.
 *
 * CATATAN: nama file gambar di repo aset memang "WHISING.jpg"
 * (ejaan repo), sudah di-bundle ke public/images/WHISING.jpg.
 */
export default function WishingSlide() {
  const [failed, setFailed] = useState(false);

  return (
    <section
      className="relative w-full overflow-hidden bg-[#f4ecdd]"
      style={{ aspectRatio: "1080 / 1920" }}
      aria-label="Wishing — The Wedding of Egi & Tabah"
    >
      {!failed && (
        <SmartImage
          srcs={ASSET.wishing}
          alt={`Wishing — ${WEDDING.couple}`}
          eager
          className="block h-auto w-full select-none"
          onAllFailed={() => setFailed(true)}
        />
      )}

      {failed && (
        <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#f4ecdd] px-8 text-center">
          <span className="font-script text-6xl text-[#7b2d26]">
            {WEDDING.couple}
          </span>
          <span className="font-elegant text-sm tracking-[0.3em] text-[#a98a5b]">
            SELASA · 5 JANUARI 2027
          </span>
        </div>
      )}
    </section>
  );
}

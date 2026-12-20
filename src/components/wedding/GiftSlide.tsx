"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import { ASSET, GIFTS, GIFT_COPY_BUTTONS } from "@/lib/config";
import SmartImage from "./SmartImage";

/**
 * Slide 6 — Wedding Gift.
 * Tombol "Salin Nomor Rekening" dioverlay TEPAT DI BAWAH kartu
 * rekening BRI di gambar. Saat diklik, nomor rekening langsung
 * tersalin ke clipboard (dengan notifikasi toast).
 */
export default function GiftSlide() {
  const [copied, setCopied] = useState(false);

  const hasGifts = GIFTS.length > 0;
  const primary = GIFTS[0];

  const copyAccount = async () => {
    const text = GIFTS.map((g) => `${g.account}`).join("\n");
    const payload = GIFTS.length === 1 ? primary.account : text;
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      toast.success("Nomor rekening disalin", {
        description: `${primary.bank} — ${primary.account}`,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback untuk browser lama tanpa clipboard API
      try {
        const el = document.createElement("textarea");
        el.value = payload;
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
        setCopied(true);
        toast.success("Nomor rekening disalin", {
          description: `${primary.bank} — ${primary.account}`,
        });
        setTimeout(() => setCopied(false), 2000);
      } catch {
        toast.error("Gagal menyalin nomor rekening");
      }
    }
  };

  return (
    <section
      className="@container relative w-full overflow-hidden bg-[#f4ecdd]"
      aria-label="Wedding Gift"
    >
      <SmartImage
        srcs={ASSET.gift}
        alt={`Wedding Gift — ${GIFTS[0]?.bank ?? ""} ${GIFTS[0]?.account ?? ""} a.n ${GIFTS[0]?.holder ?? ""}`}
        className="block h-auto w-full select-none"
      />

      {/* Tombol Salin Nomor Rekening — di bawah kartu rekening */}
      {hasGifts && (
        <button
          type="button"
          onClick={copyAccount}
          aria-label="Salin nomor rekening"
          style={{
            top: `${GIFT_COPY_BUTTON.topPct}%`,
            left: `${GIFT_COPY_BUTTON.leftPct}%`,
            transform: "translate(-50%, 0)",
          }}
          className="absolute z-20 inline-flex items-center gap-[1.2cqw] whitespace-nowrap rounded-full bg-[#7b2d26]/92 px-[3.2cqw] py-[1.2cqw] text-[2.2cqw] font-semibold tracking-wide text-[#f9f2e3] shadow-[0_4px_14px_rgba(94,44,32,0.45)] backdrop-blur-md transition hover:opacity-95 active:scale-95"
        >
          <Copy className="h-[2.4cqw] w-[2.4cqw]" aria-hidden />
          {copied ? "Tersalin!" : "Salin Nomor Rekening"}
        </button>
      )}
    </section>
  );
}

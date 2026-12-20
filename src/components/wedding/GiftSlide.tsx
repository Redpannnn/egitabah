"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import { ASSET, GIFTS, GIFT_COPY_BUTTONS } from "@/lib/config";
import SmartImage from "./SmartImage";

/**
 * Slide 6 — Wedding Gift.
 * Tombol "Salin Nomor Rekening" dioverlay di masing-masing kartu rekening
 * sesuai posisi di config GIFT_COPY_BUTTONS.
 */
export default function GiftSlide() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyAccount = async (index: number) => {
    const gift = GIFTS[index] ?? GIFTS[0];
    if (!gift) return;

    const payload = gift.account;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedIndex(index);
      toast.success("Nomor rekening disalin", {
        description: `${gift.bank} — ${gift.account}`,
      });
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch {
      // Fallback untuk browser lama tanpa clipboard API
      try {
        const el = document.createElement("textarea");
        el.value = payload;
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
        setCopiedIndex(index);
        toast.success("Nomor rekening disalin", {
          description: `${gift.bank} — ${gift.account}`,
        });
        setTimeout(() => setCopiedIndex(null), 2000);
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
        alt={`Wedding Gift — ${GIFTS.map((g) => `${g.bank} ${g.account}`).join(", ")}`}
        className="block h-auto w-full select-none"
      />

      {/* Tombol Salin Nomor Rekening — satu per item di GIFT_COPY_BUTTONS */}
      {GIFTS.length > 0 &&
        GIFT_COPY_BUTTONS.map((btn, index) => {
          const gift = GIFTS[index];
          if (!gift) return null;

          return (
            <button
              key={`${gift.bank}-${index}`}
              type="button"
              onClick={() => copyAccount(index)}
              aria-label={`Salin nomor rekening ${gift.bank}`}
              style={{
                top: `${btn.topPct}%`,
                left: `${btn.leftPct}%`,
                transform: "translate(-50%, 0)",
              }}
              className="absolute z-20 inline-flex items-center gap-[1.2cqw] whitespace-nowrap rounded-full bg-[#7b2d26]/92 px-[3.2cqw] py-[1.2cqw] text-[2.2cqw] font-semibold tracking-wide text-[#f9f2e3] shadow-[0_4px_14px_rgba(94,44,32,0.45)] backdrop-blur-md transition hover:opacity-95 active:scale-95"
            >
              <Copy className="h-[2.4cqw] w-[2.4cqw]" aria-hidden />
              {copiedIndex === index ? "Tersalin!" : "Salin Nomor Rekening"}
            </button>
          );
        })}
    </section>
  );
}

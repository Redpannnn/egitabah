"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  Loader2,
  MessageCircleHeart,
  Minus,
  Plus,
  RefreshCw,
  Send,
} from "lucide-react";
import { ASSET, RSVP_SLIDE, WEDDING } from "@/lib/config";
import SmartImage from "./SmartImage";

type Rsvp = {
  id: string;
  name: string;
  attendance: string;
  count: number;
  message: string | null;
  createdAt: string;
};

const ATTENDANCE_OPTIONS: {
  id: string;
  label: string;
  activeCls: string;
}[] = [
  {
    id: "hadir",
    label: "Hadir",
    activeCls: "bg-[#7b2d26] text-[#f9f2e3] border-[#7b2d26]",
  },
  {
    id: "tidak",
    label: "Tidak Hadir",
    activeCls: "bg-[#8b5e52] text-[#f9f2e3] border-[#8b5e52]",
  },
  {
    id: "ragu",
    label: "Masih Ragu",
    activeCls: "bg-[#a9834b] text-[#f9f2e3] border-[#a9834b]",
  },
];

const BADGE_CLS: Record<string, string> = {
  hadir: "bg-[#7b2d26] text-[#f9f2e3]",
  tidak: "bg-[#8b5e52]/15 text-[#8b5e52]",
  ragu: "bg-[#a9834b]/15 text-[#a9834b]",
};
const BADGE_LABEL: Record<string, string> = {
  hadir: "Hadir",
  tidak: "Tidak Hadir",
  ragu: "Masih Ragu",
};

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase() ?? "").join("") || "?";
}

/**
 * Slide 7 — RSVP & Ucapan (bg BG.jpg, kertas kraft bersih).
 * • Form konfirmasi kehadiran: nama, kehadiran, jumlah tamu, ucapan.
 * • Daftar ucapan & doa restu tamu (terbaru dulu) ditampilkan di web.
 * • Data tersimpan di Turso lewat API /api/rsvp.
 */
export default function RsvpSlide({ guestName }: { guestName: string }) {
  const [rsvps, setRsvps] = useState<Rsvp[]>([]);
  const [loadFailed, setLoadFailed] = useState(false);

  // Form state — nama di-prefill dari nama tamu undangan
  const [name, setName] = useState(
    guestName === "Tamu Undangan" ? "" : guestName
  );
  const [nameTouched, setNameTouched] = useState(false);
  const [attendance, setAttendance] = useState("hadir");
  const [count, setCount] = useState(1);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  const fetchRsvps = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/rsvp", { cache: "no-store" });
      const data = await res.json();
      if (res.ok && data?.ok) {
        setRsvps((data.rows as Rsvp[]).slice(0, RSVP_SLIDE.maxShown));
        setLoadFailed(false);
      } else {
        setLoadFailed(true);
      }
    } catch {
      setLoadFailed(true);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchRsvps();
  }, [fetchRsvps]);

  // Kalau nama tamu dari link (?to=) baru ter-resolve, update prefilled nama
  // (kecuali tamu sudah mengedit sendiri isian namanya)
  useEffect(() => {
    if (nameTouched) return;
    setName(guestName === "Tamu Undangan" ? "" : guestName);
  }, [guestName, nameTouched]);

  const submit = async () => {
    const nama = name.trim();
    if (!nama) {
      toast.error("Nama wajib diisi");
      return;
    }
    if (attendance !== "tidak" && count < 1) {
      toast.error("Jumlah tamu minimal 1");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nama,
          attendance,
          count: attendance === "tidak" ? 0 : count,
          message: message.trim() || null,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error ?? "Gagal mengirim ucapan");
      }
      toast.success("Terima kasih!", {
        description: "Ucapan & doa restu Anda sudah terkirim.",
      });
      setMessage("");
      await fetchRsvps();
      listRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      toast.error("Gagal mengirim ucapan", {
        description: err instanceof Error ? err.message : undefined,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const hadirCount = rsvps.filter((r) => r.attendance === "hadir").length;

  return (
    <section
      className="@container relative w-full overflow-hidden bg-[#f4ecdd]"
      aria-label={`RSVP & Ucapan — ${WEDDING.couple}`}
    >
      <SmartImage
        srcs={ASSET.rsvpBg}
        alt={`RSVP & Ucapan — ${WEDDING.couple}`}
        className="block h-auto w-full select-none"
      />

      {/* Overlay konten di atas BG.jpg */}
      <div className="absolute inset-0 z-10 flex flex-col px-[6.5cqw] pt-[7cqw] pb-[5.5cqw]">
        {/* Judul */}
        <div className="text-center">
          <p className="font-script text-[9.5cqw] leading-tight text-[#7b2d26]">
            Ucapan &amp; Doa
          </p>
          <p className="font-elegant text-[2.9cqw] tracking-[0.42em] text-[#a98a5b]">
            RSVP · KONFIRMASI KEHADIRAN
          </p>
          <div className="mx-auto mt-[2.2cqw] h-px w-[26cqw] bg-[#a98a5b]/60" />
        </div>

        {/* Form */}
        <div className="mt-[4cqw] rounded-[3.5cqw] border border-[#5e2c20]/15 bg-white/55 p-[4.2cqw] shadow-[0_3cqw_9cqw_rgba(94,44,32,0.14)] backdrop-blur-[0.6cqw]">
          {/* Nama */}
          <label className="mb-[1cqw] block font-elegant text-[3cqw] font-semibold text-[#5e2c20]">
            Nama
          </label>
          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setNameTouched(true);
            }}
            maxLength={60}
            placeholder="Nama Anda"
            className="w-full rounded-[2cqw] border border-[#5e2c20]/25 bg-white/85 px-[3cqw] py-[2.4cqw] font-elegant text-[3.4cqw] text-[#4a2c1f] outline-none transition placeholder:text-[#b09a86] focus:border-[#7b2d26]/60 focus:ring-2 focus:ring-[#7b2d26]/25"
          />

          {/* Kehadiran */}
          <label className="mb-[1cqw] mt-[3cqw] block font-elegant text-[3cqw] font-semibold text-[#5e2c20]">
            Konfirmasi Kehadiran
          </label>
          <div className="grid grid-cols-3 gap-[1.6cqw]">
            {ATTENDANCE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAttendance(opt.id)}
                className={`whitespace-nowrap rounded-full border px-[1cqw] py-[2.1cqw] text-center font-elegant text-[2.8cqw] font-semibold transition active:scale-95 ${
                  attendance === opt.id
                    ? opt.activeCls
                    : "border-[#5e2c20]/25 bg-white/85 text-[#5e2c20]/85"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Jumlah tamu — sembunyikan kalau tidak hadir */}
          {attendance !== "tidak" && (
            <div className="mt-[3cqw] flex items-center justify-between">
              <span className="font-elegant text-[3cqw] font-semibold text-[#5e2c20]">
                Jumlah Tamu
              </span>
              <div className="flex items-center gap-[2.2cqw] rounded-full border border-[#5e2c20]/25 bg-white/85 px-[2cqw] py-[1.2cqw]">
                <button
                  type="button"
                  aria-label="Kurangi jumlah tamu"
                  onClick={() => setCount((c) => Math.max(1, c - 1))}
                  className="flex h-[4.6cqw] w-[4.6cqw] items-center justify-center rounded-full bg-[#7b2d26]/10 text-[#7b2d26] transition active:scale-90"
                >
                  <Minus className="h-[3cqw] w-[3cqw]" aria-hidden />
                </button>
                <span className="w-[6cqw] text-center font-elegant text-[3.6cqw] font-bold tabular-nums text-[#4a2c1f]">
                  {count}
                </span>
                <button
                  type="button"
                  aria-label="Tambah jumlah tamu"
                  onClick={() => setCount((c) => Math.min(10, c + 1))}
                  className="flex h-[4.6cqw] w-[4.6cqw] items-center justify-center rounded-full bg-[#7b2d26]/10 text-[#7b2d26] transition active:scale-90"
                >
                  <Plus className="h-[3cqw] w-[3cqw]" aria-hidden />
                </button>
              </div>
            </div>
          )}

          {/* Ucapan */}
          <label className="mb-[1cqw] mt-[3cqw] block font-elegant text-[3cqw] font-semibold text-[#5e2c20]">
            Ucapan &amp; Doa Restu
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={500}
            rows={3}
            placeholder="Tulis ucapan & doa restu untuk Egi & Tabah..."
            className="w-full resize-none rounded-[2cqw] border border-[#5e2c20]/25 bg-white/85 px-[3cqw] py-[2.4cqw] font-elegant text-[3.2cqw] leading-relaxed text-[#4a2c1f] outline-none transition placeholder:text-[#b09a86] focus:border-[#7b2d26]/60 focus:ring-2 focus:ring-[#7b2d26]/25"
          />

          {/* Kirim */}
          <button
            type="button"
            onClick={submit}
            disabled={submitting}
            className="mt-[3.2cqw] flex w-full items-center justify-center gap-[1.8cqw] rounded-full bg-[#7b2d26] py-[2.8cqw] font-elegant text-[3.4cqw] font-bold tracking-[0.14em] text-[#f9f2e3] shadow-[0_3cqw_8cqw_rgba(123,45,38,0.4)] transition hover:opacity-95 active:scale-[0.98] disabled:opacity-60"
          >
            {submitting ? (
              <Loader2
                className="h-[3.6cqw] w-[3.6cqw] animate-spin"
                aria-hidden
              />
            ) : (
              <Send className="h-[3.4cqw] w-[3.4cqw]" aria-hidden />
            )}
            {submitting ? "MENGIRIM..." : "KIRIM UCAPAN"}
          </button>
        </div>

        {/* Daftar ucapan */}
        <div className="mt-[4cqw] flex min-h-0 flex-1 flex-col rounded-[3.5cqw] border border-[#5e2c20]/15 bg-white/45 p-[4.2cqw] shadow-[0_3cqw_9cqw_rgba(94,44,32,0.12)] backdrop-blur-[0.6cqw]">
          <div className="flex items-center justify-between pb-[2.6cqw]">
            <p className="flex items-center gap-[1.6cqw] font-elegant text-[3.2cqw] font-bold text-[#5e2c20]">
              <MessageCircleHeart
                className="h-[3.8cqw] w-[3.8cqw] text-[#7b2d26]"
                aria-hidden
              />
              Ucapan &amp; Doa ({rsvps.length})
            </p>
            <button
              type="button"
              onClick={fetchRsvps}
              aria-label="Muat ulang ucapan"
              className="flex items-center gap-[1cqw] rounded-full border border-[#5e2c20]/20 bg-white/70 px-[2.4cqw] py-[1.2cqw] font-elegant text-[2.7cqw] font-semibold text-[#7b2d26] transition active:scale-95"
            >
              <RefreshCw
                className={`h-[2.8cqw] w-[2.8cqw] ${refreshing ? "animate-spin" : ""}`}
                aria-hidden
              />
              {hadirCount > 0 ? `${hadirCount} hadir` : "Refresh"}
            </button>
          </div>

          <div
            ref={listRef}
            className="scrollbar-thin min-h-0 flex-1 space-y-[2.4cqw] overflow-y-auto pr-[1cqw]"
          >
            {loadFailed && (
              <p className="py-[4cqw] text-center font-elegant text-[3cqw] text-[#8b5e52]">
                Ucapan belum bisa dimuat — coba tombol Refresh.
              </p>
            )}
            {!loadFailed && rsvps.length === 0 && (
              <p className="py-[4cqw] text-center font-elegant text-[3cqw] italic text-[#8b5e52]">
                Belum ada ucapan — jadilah yang pertama mengirim doa restu.
              </p>
            )}
            {rsvps.map((r) => (
              <div
                key={r.id}
                className="rounded-[2.4cqw] border border-[#5e2c20]/12 bg-white/75 p-[3cqw] shadow-sm"
              >
                <div className="flex items-center gap-[2.4cqw]">
                  <span className="flex h-[6.4cqw] w-[6.4cqw] shrink-0 items-center justify-center rounded-full bg-[#7b2d26]/12 font-elegant text-[2.9cqw] font-bold text-[#7b2d26]">
                    {initials(r.name)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-elegant text-[3.1cqw] font-bold text-[#4a2c1f]">
                      {r.name}
                    </p>
                    <p className="font-elegant text-[2.5cqw] text-[#a98a5b]">
                      {formatDate(r.createdAt)}
                      {r.attendance === "hadir" && r.count > 1
                        ? ` · ${r.count} pax`
                        : ""}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-[2.2cqw] py-[0.9cqw] font-elegant text-[2.5cqw] font-semibold ${BADGE_CLS[r.attendance] ?? BADGE_CLS.ragu}`}
                  >
                    {BADGE_LABEL[r.attendance] ?? "Masih Ragu"}
                  </span>
                </div>
                {r.message && (
                  <p className="mt-[1.8cqw] whitespace-pre-wrap font-elegant text-[3cqw] leading-relaxed text-[#5e4a3f]">
                    “{r.message}”
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

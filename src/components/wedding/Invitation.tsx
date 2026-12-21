"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Volume2, VolumeX } from "lucide-react";
import { ASSET } from "@/lib/config";
import CoverSlide from "./CoverSlide";
import WishingSlide from "./WishingSlide";
import ImageSlide from "./ImageSlide";
import PemberkatanSlide from "./PemberkatanSlide";
import ResepsiSlide from "./ResepsiSlide";
import GallerySlide from "./GallerySlide";
import GiftSlide from "./GiftSlide";
import RsvpSlide from "./RsvpSlide";

/**
 * Alur undangan Egi & Tabah:
 *   Slide 1 (OPENING.jpg + nama tamu + tombol BUKA UNDANGAN)
 *     → tekan BUKA UNDANGAN: slide opening HILANG PERMANEN
 *       (tidak muncul lagi), musik "Beautiful In White" langsung play
 *     → Slide WISHING dst. cukup DI-SCROLL ke bawah sampai penutup.
 *   Slide 2  : WHISING.jpg ("OUR WISH WEDDING")
 *   Slide 3  : COUPLE.jpg — mempelai
 *   Slide 4  : PEMBERKATAN.jpg — tombol maps + countdown 5 Jan 2027
 *   Slide 5  : RESEPSI.jpg — tombol maps
 *   Slide 6  : OUR GALLERY — foto-foto mempelai (bisa di-tap → lightbox)
 *   Slide 7  : GIFT.jpg — tombol salin nomor rekening
 *   Slide 8  : RSVP & Ucapan (BG.jpg) — form kehadiran + daftar ucapan
 *   Slide 9  : CLOSING.jpg — penutup
 */
export default function Invitation() {
  const searchParams = useSearchParams();
  const code = (searchParams.get("to") ?? "").trim();

  const [opened, setOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [musicIdx, setMusicIdx] = useState(0);
  const [resolvedName, setResolvedName] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const literalName = code
    ? decodeURIComponent(code).replace(/\+/g, " ")
    : "Tamu Undangan";
  const guestName = resolvedName ?? literalName;

  // Resolusi nama tamu dari kode (?to=kode) lewat database
  useEffect(() => {
    if (!code) return;
    let alive = true;
    fetch(`/api/guests/lookup?code=${encodeURIComponent(code.toLowerCase())}`)
      .then((r) => r.json())
      .then((data: { name?: string | null }) => {
        if (alive) setResolvedName(data?.name ?? literalName);
      })
      .catch(() => {
        if (alive) setResolvedName(literalName);
      });
    return () => {
      alive = false;
    };
  }, [code, literalName]);

  // Kunci scroll selama slide opening masih tertutup
  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  /** BUKA UNDANGAN → buang slide opening, play musik (gesture klik asli) */
  const handleOpen = () => {
    setOpened(true);
    window.scrollTo(0, 0);

    const audio = audioRef.current;
    if (audio) {
      audio.muted = false;
      audio.volume = 1;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((err) => {
            console.warn("Autoplay tertahan browser:", err);
            setIsPlaying(false);
          });
      }
    }
  };

  // Fallback jika sentuhan pertama tertahan kebijakan browser
  useEffect(() => {
    if (!opened || isPlaying) return;

    const unlockAudio = () => {
      const audio = audioRef.current;
      if (audio && audio.paused) {
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    };

    window.addEventListener("touchstart", unlockAudio, { once: true });
    window.addEventListener("click", unlockAudio, { once: true });

    return () => {
      window.removeEventListener("touchstart", unlockAudio);
      window.removeEventListener("click", unlockAudio);
    };
  }, [opened, isPlaying]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const currentMusicSrc =
    ASSET.music[Math.min(musicIdx, ASSET.music.length - 1)];

  return (
    <div className="min-h-svh w-full bg-[#f4ecdd]">
      {/* Elemen audio dengan fallback chain (ganti link di config.ts) */}
      <audio
        ref={audioRef}
        src={currentMusicSrc}
        loop
        preload="auto"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setMusicIdx((i) => (i < ASSET.music.length - 1 ? i + 1 : i));
        }}
      />

      {!opened && <CoverSlide guestName={guestName} onOpen={handleOpen} />}

      {opened && (
        <main className="relative mx-auto w-full max-w-[480px] shadow-[0_0_50px_rgba(94,44,32,0.18)]">
          {/* Slide 2 — Wishing (musik sudah play sejak tombol ditekan) */}
          <WishingSlide />

          {/* Slide 3 — Couple */}
          <ImageSlide srcs={ASSET.couple} alt="Mempelai Egi & Tabah" />

          {/* Slide 4 — Pemberkatan + maps + countdown */}
          <PemberkatanSlide />

          {/* Slide 5 — Resepsi + maps */}
          <ResepsiSlide />

          {/* Slide 6 — Our Gallery (foto-foto mempelai) */}
          <GallerySlide />

          {/* Slide 7 — Gift + salin nomor rekening */}
          <GiftSlide />

          {/* Slide 8 — RSVP & Ucapan (form kehadiran + daftar ucapan) */}
          <RsvpSlide guestName={guestName} />

          {/* Slide 9 — Penutup */}
          <ImageSlide
            srcs={ASSET.closing}
            alt="Penutup — terima kasih Egi & Tabah"
            eager
          />

          {/* Tombol melayang Play/Pause musik */}
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={isPlaying ? "Matikan musik" : "Putar musik"}
            className="fixed bottom-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/75 bg-[#7b2d26]/90 text-[#f9f2e3] shadow-lg backdrop-blur-md transition hover:opacity-90 active:scale-95"
          >
            {isPlaying ? (
              <Volume2 className="h-5 w-5 animate-pulse" aria-hidden />
            ) : (
              <VolumeX className="h-5 w-5" aria-hidden />
            )}
          </button>
        </main>
      )}
    </div>
  );
}

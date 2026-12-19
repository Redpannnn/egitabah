"use client";

import { useEffect, useState } from "react";

type SmartImageProps = {
  /** Daftar sumber gambar — kalau gagal load, otomatis coba sumber berikutnya. */
  srcs: readonly string[];
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
  eager?: boolean;
  /** Dipanggil sekali saat gambar pertama berhasil tampil. */
  onLoaded?: () => void;
  /** Dipanggil kalau SEMUA sumber gagal dimuat (cth: file belum diupload). */
  onAllFailed?: () => void;
};

/**
 * Image dengan fallback chain antar sumber (raw GitHub → jsDelivr).
 * Kalau satu sumber gagal (404/CDN limit), otomatis pindah ke berikutnya.
 */
export default function SmartImage({
  srcs,
  alt = "",
  className = "",
  style,
  eager = false,
  onLoaded,
  onAllFailed,
}: SmartImageProps) {
  const [idx, setIdx] = useState(0);
  const [failedAll, setFailedAll] = useState(false);
  const src = srcs[Math.min(idx, srcs.length - 1)];

  useEffect(() => {
    if (failedAll) onAllFailed?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [failedAll]);

  if (!srcs || srcs.length === 0 || failedAll) return null;

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      onLoad={onLoaded}
      onError={() => {
        if (idx < srcs.length - 1) {
          setIdx((i) => i + 1);
        } else {
          setFailedAll(true);
        }
      }}
    />
  );
}

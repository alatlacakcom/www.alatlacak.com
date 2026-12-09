"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import {
  hlrOperatorName,
  hlrPlaceName,
  isHlrNotFound,
  normalizeSimCard,
  type HlrData,
} from "@/lib/hlr";

/**
 * Format teks yang didukung WhatsApp: *tebal*, _miring_, `monospace`.
 * Watermark www.alatlacak.com disematkan di header dan footer.
 */
export function whatsappResultText(data: HlrData, geoProvince?: string | null): string {
  const operator = hlrOperatorName(data);
  const city =
    hlrPlaceName(data.location, data.country) ?? hlrPlaceName(data.hlr, data.country);
  const province = data.province?.trim() || geoProvince?.trim() || null;
  const simCard = normalizeSimCard(data.sim_card);
  const status =
    data.number_status === true
      ? "Aktif"
      : data.number_status === false
        ? "Tidak Aktif"
        : "—";

  return [
    "*HASIL CEK NOMOR HP*",
    "_www.alatlacak.com_",
    "",
    `*Nomor:* ${data.phone}`,
    `*Operator:* ${operator ?? "—"}`,
    `*Status:* ${status}`,
    `*Kab/Kota:* ${city ?? "—"}`,
    ...(province ? [`*Provinsi:* ${province}`] : []),
    `*Negara:* ${data.country ?? "Indonesia"}`,
    `*SIM Card:* ${simCard ?? "—"}`,
    "",
    "_Perkiraan wilayah jaringan, bukan lokasi GPS._",
    "_Dibagikan dari www.alatlacak.com_",
  ].join("\n");
}

export default function HlrWhatsAppShare({
  data,
  geoProvince,
}: {
  data: HlrData;
  geoProvince?: string | null;
}) {
  const [copied, setCopied] = useState(false);

  if (isHlrNotFound(data)) return null;

  const text = whatsappResultText(data, geoProvince);

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Hasil cek nomor HP", text });
        return;
      } catch {
        // dibatalkan user atau share gagal — lanjut ke fallback clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard tidak tersedia — user bisa menyalin manual
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20 animate-fade-in"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      {copied ? "Tersalin — tempel di WhatsApp" : "Bagikan hasil"}
    </button>
  );
}

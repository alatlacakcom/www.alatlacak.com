"use client";

import { useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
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

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard tidak tersedia — user bisa menyeleksi teks manual
    }
  };

  return (
    <div className="mt-4 animate-fade-in overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-muted px-4 py-2.5 sm:px-5">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <MessageCircle
            className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
            aria-hidden="true"
          />
          Format WhatsApp
        </h3>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "Teks disalin" : "Salin teks untuk WhatsApp"}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {copied ? "Tersalin" : "Salin"}
        </button>
      </div>
      <pre className="whitespace-pre-wrap break-words px-4 py-4 font-mono text-[13px] leading-relaxed text-foreground sm:px-5">
        {text}
      </pre>
      <p className="border-t border-border px-4 py-2.5 text-xs text-muted-foreground sm:px-5">
        Tempel ke WhatsApp — format *tebal* dan _miring_ akan tampil otomatis.
      </p>
    </div>
  );
}

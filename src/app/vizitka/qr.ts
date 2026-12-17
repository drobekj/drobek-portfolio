import "server-only";
import { qrcodegen } from "./vendor/qrcodegen";

export const DEFAULT_VIZITKA_QR_URL = "https://drobek-portfolio.vercel.app/vizitka";

// At build time, VIZITKA_QR_URL overrides the canonical destination.
// Never derive this URL from the current host or a Preview deployment.
export function getVizitkaQr() {
  const configured = process.env.VIZITKA_QR_URL?.trim() || DEFAULT_VIZITKA_QR_URL;
  const url = new URL(configured);
  if (url.protocol !== "https:" || url.username || url.password) {
    throw new Error("VIZITKA_QR_URL must be an absolute HTTPS URL without credentials");
  }
  const targetUrl = url.href;
  const qr = qrcodegen.QrCode.encodeText(targetUrl, qrcodegen.QrCode.Ecc.MEDIUM);
  // One SVG path using contiguous horizontal module runs. Four-module quiet zone is added by the renderer.
  let path = "";
  for (let y = 0; y < qr.size; y++) {
    for (let x = 0; x < qr.size;) {
      if (!qr.getModule(x, y)) { x++; continue; }
      const start = x;
      while (x < qr.size && qr.getModule(x, y)) x++;
      const width = x - start;
      path += `M${start} ${y}h${width}v1h-${width}z`;
    }
  }
  return { targetUrl, path, size: qr.size };
}

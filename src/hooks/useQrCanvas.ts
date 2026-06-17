import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import logoDarkUrl from "../assets/logo-dark.svg";
import logoWhiteUrl from "../assets/logo-white.svg";
import type { QrOptions } from "../types";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to load logo image."));
    img.src = src;
  });
}

interface UseQrCanvasResult {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  isRendering: boolean;
  renderError: string | null;
}

/** Draws the QR code (and optional centered logo) onto a canvas whenever value/options change. */
export function useQrCanvas(value: string | null, options: QrOptions): UseQrCanvasResult {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isRendering, setIsRendering] = useState(false);
  const [renderError, setRenderError] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !value) return;

    let cancelled = false;
    setIsRendering(true);
    setRenderError(null);

    (async () => {
      try {
        await QRCode.toCanvas(canvas, value, {
          width: options.size,
          margin: 2,
          errorCorrectionLevel: options.includeLogo ? "H" : "M",
          color: {
            dark: options.fgColor,
            light: options.bgColor,
          },
        });

        if (options.includeLogo) {
          const logoSrc = options.useWhiteLogo ? logoWhiteUrl : logoDarkUrl;
          const logoImg = await loadImage(logoSrc);
          if (cancelled) return;
          const ctx = canvas.getContext("2d");
          if (!ctx) return;
          const logoSize = options.size * 0.22;
          const x = (options.size - logoSize) / 2;
          const y = (options.size - logoSize) / 2;
          ctx.drawImage(logoImg, x, y, logoSize, logoSize);
        }
      } catch (err) {
        if (!cancelled) {
          setRenderError(err instanceof Error ? err.message : "Failed to render QR code.");
        }
      } finally {
        if (!cancelled) setIsRendering(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [value, options.size, options.fgColor, options.bgColor, options.includeLogo, options.useWhiteLogo]);

  return { canvasRef, isRendering, renderError };
}

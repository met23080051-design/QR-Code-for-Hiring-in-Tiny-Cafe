import { useState, type RefObject } from "react";
import { canCopyImagesToClipboard, copyCanvasToClipboard, downloadCanvasAsPng } from "../utils/canvasExport";

interface Props {
  canvasRef: RefObject<HTMLCanvasElement>;
  disabled: boolean;
}

export function ActionButtons({ canvasRef, disabled }: Props) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const clipboardSupported = canCopyImagesToClipboard();

  function handleDownload() {
    if (!canvasRef.current) return;
    downloadCanvasAsPng(canvasRef.current, "qr-code.png");
  }

  async function handleCopy() {
    if (!canvasRef.current) return;
    try {
      await copyCanvasToClipboard(canvasRef.current);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    } finally {
      setTimeout(() => setCopyStatus("idle"), 2000);
    }
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex gap-3">
        <button
          type="button"
          onClick={handleDownload}
          disabled={disabled}
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Download PNG
        </button>
        <button
          type="button"
          onClick={handleCopy}
          disabled={disabled || !clipboardSupported}
          title={clipboardSupported ? undefined : "Not supported in this browser"}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-400"
        >
          Copy to Clipboard
        </button>
      </div>
      {copyStatus === "copied" && <p className="text-xs text-green-600">Copied!</p>}
      {copyStatus === "error" && <p className="text-xs text-red-600">Couldn't copy image.</p>}
    </div>
  );
}

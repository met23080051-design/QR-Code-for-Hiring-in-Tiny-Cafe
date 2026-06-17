import type { RefObject } from "react";
import { isBelowMinPrintSize, pixelsToCm } from "../utils/size";
import { hasLowContrast } from "../utils/contrast";
import type { QrOptions } from "../types";

interface Props {
  canvasRef: RefObject<HTMLCanvasElement>;
  options: QrOptions;
  note: string | null;
  isRendering: boolean;
  renderError: string | null;
  hasValue: boolean;
}

export function QrPreview({ canvasRef, options, note, isRendering, renderError, hasValue }: Props) {
  const tooSmall = isBelowMinPrintSize(options.size);
  const cm = pixelsToCm(options.size).toFixed(1);
  const lowContrast = hasLowContrast(options.fgColor, options.bgColor);

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className="flex items-center justify-center rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
        style={{ width: options.size + 32, height: options.size + 32 }}
      >
        {hasValue ? (
          <canvas ref={canvasRef} width={options.size} height={options.size} />
        ) : (
          <p className="px-6 text-center text-sm text-slate-400">
            Fill in the form to generate a QR code.
          </p>
        )}
      </div>

      {isRendering && <p className="text-xs text-slate-400">Rendering…</p>}
      {renderError && <p className="text-sm text-red-600">{renderError}</p>}

      {hasValue && note && (
        <p className="max-w-sm text-center text-sm text-slate-600">{note}</p>
      )}

      {hasValue && tooSmall && (
        <div className="max-w-sm rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-center text-xs text-amber-800">
          ⚠ At {options.size}px (~{cm}cm when printed at 300 DPI), this code is smaller than
          the recommended 2×2cm minimum for reliable scanning. Choose a larger size for print.
        </div>
      )}

      {hasValue && lowContrast && (
        <div className="max-w-sm rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-center text-xs text-amber-800">
          ⚠ Low contrast between QR and background color may cause scan failures. A dark QR
          color on a light background works best.
        </div>
      )}
    </div>
  );
}

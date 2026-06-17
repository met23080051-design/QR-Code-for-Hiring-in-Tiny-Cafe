import { QR_SIZES, type QrOptions } from "../types";
import { labelClass } from "./forms/shared";

interface Props {
  options: QrOptions;
  onChange: (options: QrOptions) => void;
}

export function CustomizationPanel({ options, onChange }: Props) {
  return (
    <div className="space-y-5">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
        Customize
      </h2>

      <div>
        <label htmlFor="size-select" className={labelClass}>
          Size
        </label>
        <select
          id="size-select"
          value={options.size}
          onChange={(e) =>
            onChange({ ...options, size: Number(e.target.value) as QrOptions["size"] })
          }
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        >
          {QR_SIZES.map((size) => (
            <option key={size} value={size}>
              {size} × {size} px
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="fg-color" className={labelClass}>
            QR color
          </label>
          <div className="flex items-center gap-2">
            <input
              id="fg-color"
              type="color"
              value={options.fgColor}
              onChange={(e) => onChange({ ...options, fgColor: e.target.value })}
              className="h-9 w-9 cursor-pointer rounded border border-slate-300"
            />
            <span className="text-xs text-slate-500">{options.fgColor}</span>
          </div>
        </div>

        <div>
          <label htmlFor="bg-color" className={labelClass}>
            Background
          </label>
          <div className="flex items-center gap-2">
            <input
              id="bg-color"
              type="color"
              value={options.bgColor}
              onChange={(e) => onChange({ ...options, bgColor: e.target.value })}
              className="h-9 w-9 cursor-pointer rounded border border-slate-300"
            />
            <span className="text-xs text-slate-500">{options.bgColor}</span>
          </div>
        </div>
      </div>

      <div className="space-y-3 border-t border-slate-200 pt-4">
        <label className="flex items-center justify-between text-sm font-medium text-slate-700">
          Embed logo
          <input
            type="checkbox"
            checked={options.includeLogo}
            onChange={(e) => onChange({ ...options, includeLogo: e.target.checked })}
            className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
          />
        </label>

        {options.includeLogo && (
          <label className="flex items-center justify-between text-sm text-slate-600">
            Use white logo (for dark QR colors)
            <input
              type="checkbox"
              checked={options.useWhiteLogo}
              onChange={(e) => onChange({ ...options, useWhiteLogo: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
            />
          </label>
        )}
      </div>
    </div>
  );
}

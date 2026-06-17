import type { ContentType } from "../types";

const TABS: { type: ContentType; label: string }[] = [
  { type: "url", label: "URL" },
  { type: "text", label: "Text" },
  { type: "email", label: "Email" },
  { type: "phone", label: "Phone" },
  { type: "wifi", label: "WiFi" },
];

interface Props {
  active: ContentType;
  onChange: (type: ContentType) => void;
}

export function ContentTypeTabs({ active, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="QR content type">
      {TABS.map(({ type, label }) => {
        const isActive = type === active;
        return (
          <button
            key={type}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(type)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              isActive
                ? "bg-brand-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

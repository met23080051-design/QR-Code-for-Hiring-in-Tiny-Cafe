import { useEffect, useMemo, useState } from "react";
import { ContentTypeTabs } from "./components/ContentTypeTabs";
import { CustomizationPanel } from "./components/CustomizationPanel";
import { QrPreview } from "./components/QrPreview";
import { ActionButtons } from "./components/ActionButtons";
import { UrlForm } from "./components/forms/UrlForm";
import { TextForm } from "./components/forms/TextForm";
import { EmailForm } from "./components/forms/EmailForm";
import { PhoneForm } from "./components/forms/PhoneForm";
import { WifiForm } from "./components/forms/WifiForm";
import { useQrCanvas } from "./hooks/useQrCanvas";
import { buildQrContent } from "./utils/qrContent";
import { trackQrGeneration } from "./lib/firebase";
import type { ContentFormState, ContentType, QrOptions } from "./types";

const DEFAULT_FORM_STATE: ContentFormState = {
  url: { url: "" },
  text: { text: "" },
  email: { email: "" },
  phone: { phone: "" },
  wifi: { ssid: "", password: "", security: "WPA" },
};

const DEFAULT_OPTIONS: QrOptions = {
  size: 300,
  fgColor: "#ea580c",
  bgColor: "#ffffff",
  includeLogo: false,
  useWhiteLogo: false,
};

export default function App() {
  const [contentType, setContentType] = useState<ContentType>("url");
  const [formState, setFormState] = useState<ContentFormState>(DEFAULT_FORM_STATE);
  const [options, setOptions] = useState<QrOptions>(DEFAULT_OPTIONS);

  const { value, error, note } = useMemo(
    () => buildQrContent(contentType, formState),
    [contentType, formState],
  );

  const { canvasRef, isRendering, renderError } = useQrCanvas(value, options);

  useEffect(() => {
    if (value) void trackQrGeneration(contentType);
  }, [value, contentType]);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-5">
          <h1 className="text-xl font-bold text-slate-900">QR Code Generator</h1>
          <p className="text-sm text-slate-500">Utility tool for URLs, text, email, phone & WiFi</p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_280px_1fr]">
          <section className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <ContentTypeTabs active={contentType} onChange={setContentType} />

            <div>
              {contentType === "url" && (
                <UrlForm
                  value={formState.url}
                  onChange={(url) => setFormState((s) => ({ ...s, url }))}
                  error={error}
                />
              )}
              {contentType === "text" && (
                <TextForm
                  value={formState.text}
                  onChange={(text) => setFormState((s) => ({ ...s, text }))}
                  error={error}
                />
              )}
              {contentType === "email" && (
                <EmailForm
                  value={formState.email}
                  onChange={(email) => setFormState((s) => ({ ...s, email }))}
                  error={error}
                />
              )}
              {contentType === "phone" && (
                <PhoneForm
                  value={formState.phone}
                  onChange={(phone) => setFormState((s) => ({ ...s, phone }))}
                  error={error}
                />
              )}
              {contentType === "wifi" && (
                <WifiForm
                  value={formState.wifi}
                  onChange={(wifi) => setFormState((s) => ({ ...s, wifi }))}
                  error={error}
                />
              )}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <CustomizationPanel options={options} onChange={setOptions} />
          </section>

          <section className="flex flex-col items-center justify-start gap-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <QrPreview
              canvasRef={canvasRef}
              options={options}
              note={note}
              isRendering={isRendering}
              renderError={renderError}
              hasValue={Boolean(value)}
            />
            <ActionButtons canvasRef={canvasRef} disabled={!value} />
          </section>
        </div>
      </main>
    </div>
  );
}

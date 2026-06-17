import type { ContentFormState, ContentType, WifiSecurity } from "../types";
import {
  validateEmail,
  validatePhone,
  validateText,
  validateUrl,
  validateWifi,
} from "./validators";

/** Escapes characters reserved by the WIFI: QR payload spec (\, ;, ,, :, "). */
function escapeWifiField(value: string): string {
  return value.replace(/([\\;,:"])/g, "\\$1");
}

function buildWifiPayload(ssid: string, password: string, security: WifiSecurity): string {
  const enc = security === "nopass" ? "nopass" : security;
  const pass = security === "nopass" ? "" : escapeWifiField(password);
  return `WIFI:T:${enc};S:${escapeWifiField(ssid)};P:${pass};;`;
}

export interface QrContentResult {
  value: string | null;
  error: string | null;
  /** Human-readable explanation of what scanning this code will do. */
  note: string | null;
}

export function buildQrContent(
  type: ContentType,
  data: ContentFormState,
): QrContentResult {
  switch (type) {
    case "url": {
      const error = validateUrl(data.url.url);
      if (error) return { value: null, error, note: null };
      const url = data.url.url.trim();
      return { value: url, error: null, note: `Opens ${url} in a web browser.` };
    }
    case "text": {
      const error = validateText(data.text.text);
      if (error) return { value: null, error, note: null };
      return {
        value: data.text.text,
        error: null,
        note: "Displays this plain text on the scanning device.",
      };
    }
    case "email": {
      const error = validateEmail(data.email.email);
      if (error) return { value: null, error, note: null };
      const email = data.email.email.trim();
      return {
        value: `mailto:${email}`,
        error: null,
        note: `Opens the default email app with “${email}” pre-filled as the recipient.`,
      };
    }
    case "phone": {
      const error = validatePhone(data.phone.phone);
      if (error) return { value: null, error, note: null };
      const phone = data.phone.phone.trim();
      return {
        value: `tel:${phone}`,
        error: null,
        note: `Opens the phone dialer with “${phone}” ready to call.`,
      };
    }
    case "wifi": {
      const { ssid, password, security } = data.wifi;
      const error = validateWifi(ssid, password, security);
      if (error) return { value: null, error, note: null };
      return {
        value: buildWifiPayload(ssid.trim(), password, security),
        error: null,
        note: `Connects the device to the WiFi network “${ssid.trim()}”.`,
      };
    }
    default:
      return { value: null, error: "Unsupported content type.", note: null };
  }
}

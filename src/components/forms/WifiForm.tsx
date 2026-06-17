import type { WifiData, WifiSecurity } from "../../types";
import { errorClass, inputClass, labelClass } from "./shared";

interface Props {
  value: WifiData;
  onChange: (value: WifiData) => void;
  error: string | null;
}

const SECURITY_OPTIONS: { value: WifiSecurity; label: string }[] = [
  { value: "WPA", label: "WPA / WPA2" },
  { value: "WEP", label: "WEP" },
  { value: "nopass", label: "No Password" },
];

export function WifiForm({ value, onChange, error }: Props) {
  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="wifi-ssid" className={labelClass}>
          Network name (SSID)
        </label>
        <input
          id="wifi-ssid"
          type="text"
          placeholder="MyHomeWiFi"
          value={value.ssid}
          onChange={(e) => onChange({ ...value, ssid: e.target.value })}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="wifi-security" className={labelClass}>
          Security type
        </label>
        <select
          id="wifi-security"
          value={value.security}
          onChange={(e) => onChange({ ...value, security: e.target.value as WifiSecurity })}
          className={inputClass}
        >
          {SECURITY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {value.security !== "nopass" && (
        <div>
          <label htmlFor="wifi-password" className={labelClass}>
            Password
          </label>
          <input
            id="wifi-password"
            type="text"
            placeholder="Network password"
            value={value.password}
            onChange={(e) => onChange({ ...value, password: e.target.value })}
            className={inputClass}
          />
        </div>
      )}

      {error && <p className={errorClass}>{error}</p>}
    </div>
  );
}

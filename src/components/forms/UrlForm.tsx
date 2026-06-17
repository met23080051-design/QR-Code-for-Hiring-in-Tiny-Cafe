import type { UrlData } from "../../types";
import { errorClass, inputClass, labelClass } from "./shared";

interface Props {
  value: UrlData;
  onChange: (value: UrlData) => void;
  error: string | null;
}

export function UrlForm({ value, onChange, error }: Props) {
  return (
    <div>
      <label htmlFor="url-input" className={labelClass}>
        Website URL
      </label>
      <input
        id="url-input"
        type="text"
        inputMode="url"
        placeholder="https://example.com"
        value={value.url}
        onChange={(e) => onChange({ url: e.target.value })}
        className={inputClass}
      />
      {error && <p className={errorClass}>{error}</p>}
    </div>
  );
}

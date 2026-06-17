import type { PhoneData } from "../../types";
import { errorClass, inputClass, labelClass } from "./shared";

interface Props {
  value: PhoneData;
  onChange: (value: PhoneData) => void;
  error: string | null;
}

export function PhoneForm({ value, onChange, error }: Props) {
  return (
    <div>
      <label htmlFor="phone-input" className={labelClass}>
        Phone number
      </label>
      <input
        id="phone-input"
        type="tel"
        inputMode="tel"
        placeholder="+84 912 345 678"
        value={value.phone}
        onChange={(e) => onChange({ phone: e.target.value })}
        className={inputClass}
      />
      {error && <p className={errorClass}>{error}</p>}
    </div>
  );
}

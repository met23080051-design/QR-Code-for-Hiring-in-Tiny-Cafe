import type { EmailData } from "../../types";
import { errorClass, inputClass, labelClass } from "./shared";

interface Props {
  value: EmailData;
  onChange: (value: EmailData) => void;
  error: string | null;
}

export function EmailForm({ value, onChange, error }: Props) {
  return (
    <div>
      <label htmlFor="email-input" className={labelClass}>
        Email address
      </label>
      <input
        id="email-input"
        type="email"
        inputMode="email"
        placeholder="name@example.com"
        value={value.email}
        onChange={(e) => onChange({ email: e.target.value })}
        className={inputClass}
      />
      {error && <p className={errorClass}>{error}</p>}
    </div>
  );
}

import type { TextData } from "../../types";
import { errorClass, inputClass, labelClass } from "./shared";

interface Props {
  value: TextData;
  onChange: (value: TextData) => void;
  error: string | null;
}

export function TextForm({ value, onChange, error }: Props) {
  return (
    <div>
      <label htmlFor="text-input" className={labelClass}>
        Text content
      </label>
      <textarea
        id="text-input"
        rows={4}
        placeholder="Nhập nội dung bất kỳ, hỗ trợ tiếng Việt…"
        value={value.text}
        onChange={(e) => onChange({ text: e.target.value })}
        className={`${inputClass} resize-none`}
      />
      {error && <p className={errorClass}>{error}</p>}
    </div>
  );
}

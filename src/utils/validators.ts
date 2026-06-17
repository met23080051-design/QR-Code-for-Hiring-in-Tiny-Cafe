const URL_PATTERN = /^https?:\/\/[^\s]+\.[^\s]+$/i;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[\d][\d\s().-]{5,}$/;

export function validateUrl(url: string): string | null {
  if (!url.trim()) return "Enter a website URL.";
  if (!URL_PATTERN.test(url.trim())) {
    return "URL must start with http:// or https:// and include a domain.";
  }
  return null;
}

export function validateText(text: string): string | null {
  if (!text.trim()) return "Enter some text.";
  if (text.length > 2000) return "Text is too long (max 2000 characters).";
  return null;
}

export function validateEmail(email: string): string | null {
  if (!email.trim()) return "Enter an email address.";
  if (!EMAIL_PATTERN.test(email.trim())) return "Enter a valid email address.";
  return null;
}

export function validatePhone(phone: string): string | null {
  if (!phone.trim()) return "Enter a phone number.";
  if (!PHONE_PATTERN.test(phone.trim())) return "Enter a valid phone number.";
  return null;
}

export function validateWifi(
  ssid: string,
  password: string,
  security: "WPA" | "WEP" | "nopass",
): string | null {
  if (!ssid.trim()) return "Enter the network name (SSID).";
  if (security !== "nopass" && !password) {
    return "Enter the network password, or choose “No Password”.";
  }
  return null;
}

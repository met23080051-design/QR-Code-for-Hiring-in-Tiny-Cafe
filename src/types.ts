export type ContentType = "url" | "text" | "email" | "phone" | "wifi";

export type WifiSecurity = "WPA" | "WEP" | "nopass";

export interface UrlData {
  url: string;
}

export interface TextData {
  text: string;
}

export interface EmailData {
  email: string;
}

export interface PhoneData {
  phone: string;
}

export interface WifiData {
  ssid: string;
  password: string;
  security: WifiSecurity;
}

export interface ContentFormState {
  url: UrlData;
  text: TextData;
  email: EmailData;
  phone: PhoneData;
  wifi: WifiData;
}

export const QR_SIZES = [150, 200, 300, 400, 500] as const;
export type QrSize = (typeof QR_SIZES)[number];

export interface QrOptions {
  size: QrSize;
  fgColor: string;
  bgColor: string;
  includeLogo: boolean;
  useWhiteLogo: boolean;
}

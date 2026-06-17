/**
 * Optional AI content moderation via Google Gemini: screens user-entered
 * text/URL content before it's encoded into a QR code, to catch obviously
 * abusive or unsafe content. VITE_GEMINI_API_KEY is optional — when unset,
 * moderation is skipped and content is always allowed through.
 */
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

export interface ModerationResult {
  allowed: boolean;
  reason?: string;
}

/**
 * Sends `content` to Gemini and asks it to flag unsafe/abusive material.
 * Fails open (allowed: true) on any network/parsing error or missing key,
 * so a moderation outage never blocks the core QR-generation feature.
 */
export async function moderateContent(content: string): Promise<ModerationResult> {
  if (!GEMINI_API_KEY) {
    return { allowed: true };
  }

  try {
    const response = await fetch(`${GEMINI_ENDPOINT}?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text:
                  "You are a content safety filter for a QR code generator. " +
                  'Reply with exactly "SAFE" or "UNSAFE: <short reason>" for the ' +
                  `following user-submitted content:\n\n${content}`,
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      console.warn("Gemini moderation request failed, allowing content.");
      return { allowed: true };
    }

    const data = await response.json();
    const text: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (text?.trim().toUpperCase().startsWith("UNSAFE")) {
      return { allowed: false, reason: text.trim() };
    }
    return { allowed: true };
  } catch (err) {
    console.warn("Gemini moderation error, allowing content:", err);
    return { allowed: true };
  }
}

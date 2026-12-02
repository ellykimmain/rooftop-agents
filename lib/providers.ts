import type { ApiKeys } from "./types";

/**
 * Wiring seam for real calls.
 *
 * The UI never talks to a provider directly: `buildRun()` produces a result either
 * from the rule-based engine (no keys) or, later, from these endpoints. Keeping the
 * request shapes here means the screens and types do not change when the switch
 * is turned on.
 */
export const PROVIDERS = {
  openai: {
    id: "gpt",
    label: "OpenAI",
    model: "gpt-4o",
    endpoint: "https://api.openai.com/v1/chat/completions",
    envKey: "OPENAI_API_KEY",
    buildBody: (system: string, user: string) => ({
      model: "gpt-4o",
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      temperature: 0.8,
    }),
  },
  anthropic: {
    id: "claude",
    label: "Anthropic",
    model: "claude-3-5-sonnet-latest",
    endpoint: "https://api.anthropic.com/v1/messages",
    envKey: "ANTHROPIC_API_KEY",
    buildBody: (system: string, user: string) => ({
      model: "claude-3-5-sonnet-latest",
      max_tokens: 1200,
      system,
      messages: [{ role: "user", content: user }],
    }),
  },
  google: {
    id: "gemini",
    label: "Google",
    model: "gemini-2.0-flash",
    endpoint: "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
    envKey: "GOOGLE_API_KEY",
    buildBody: (_system: string, user: string) => ({
      contents: [{ role: "user", parts: [{ text: user }] }],
    }),
  },
} as const;

export function connectedProviders(keys: ApiKeys) {
  return (Object.keys(PROVIDERS) as Array<keyof typeof PROVIDERS>).filter((id) => Boolean(keys[id]));
}

/** True once at least one key exists — the point where live calls can replace the simulation. */
export function canCallLive(keys: ApiKeys) {
  return connectedProviders(keys).length > 0;
}

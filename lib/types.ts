export type AgentId = "yoon" | "gpt" | "claude" | "gemini";

export type RoomKind = "shorts" | "marketing" | "money" | "custom";

export interface Room {
  id: string;
  emoji: string;
  name: string;
  tagline: string;
  kind: RoomKind;
  members: AgentId[];
  builtin?: boolean;
  featured?: boolean;
}

export interface Scene {
  n: number;
  seconds: number;
  ko: string;
  en: string;
}

export interface RunMessage {
  id: string;
  agent: AgentId;
  text: string;
  tag?: string;
}

export interface TokenUsage {
  gpt: number;
  claude: number;
  gemini: number;
  total: number;
  baseline: number;
  savedPct: number;
}

export interface RunResult {
  id: string;
  roomId: string;
  roomName: string;
  roomEmoji: string;
  kind: RoomKind;
  topic: string;
  hook: string;
  altHooks: string[];
  narration: string;
  scenes: Scene[];
  factNotes: string[];
  checklist: string[];
  messages: RunMessage[];
  tokens: TokenUsage;
  mode: "save" | "full";
  createdAt: number;
  sample?: boolean;
}

export interface SparringRun {
  messages: RunMessage[];
  result: Omit<RunResult, "id" | "createdAt" | "roomId" | "roomName" | "roomEmoji">;
}

export interface ApiKeys {
  openai: string;
  anthropic: string;
  google: string;
}

import type { AgentId, Room, Scene } from "./types";

export const AGENTS: Record<
  AgentId,
  { id: AgentId; name: string; role: string; model: string; emoji: string; color: string; soft: string }
> = {
  yoon: {
    id: "yoon",
    name: "융융이",
    role: "총괄 실장",
    model: "지휘 · 검수",
    emoji: "🐰",
    color: "#F5C664",
    soft: "rgba(245,198,100,0.14)",
  },
  gpt: {
    id: "gpt",
    name: "챗지피티",
    role: "기획 워커",
    model: "GPT-4o",
    emoji: "🤖",
    color: "#10A37F",
    soft: "rgba(16,163,127,0.14)",
  },
  claude: {
    id: "claude",
    name: "클로드",
    role: "카피·비판",
    model: "Claude 3.5 Sonnet",
    emoji: "🟣",
    color: "#D97757",
    soft: "rgba(217,119,87,0.14)",
  },
  gemini: {
    id: "gemini",
    name: "제미나이",
    role: "팩트체크",
    model: "Gemini",
    emoji: "🔵",
    color: "#5B8DEF",
    soft: "rgba(91,141,239,0.14)",
  },
};

export const BUILTIN_ROOMS: Room[] = [
  {
    id: "shorts",
    emoji: "🎬",
    name: "숏폼 제작 옥상",
    tagline: "뒤적 × Astra · 대본부터 프롬프트까지 원스톱",
    kind: "shorts",
    members: ["yoon", "gpt", "claude", "gemini"],
    builtin: true,
    featured: true,
  },
  {
    id: "marketing",
    emoji: "🏥",
    name: "병원 마케팅 전략실",
    tagline: "원장 vs 환자 심리 스파링",
    kind: "marketing",
    members: ["yoon", "gpt", "claude"],
    builtin: true,
  },
  {
    id: "money",
    emoji: "💰",
    name: "데일리 머니픽 연구소",
    tagline: "스레드 훅 × 지원금 공고",
    kind: "money",
    members: ["yoon", "gpt", "claude", "gemini"],
    builtin: true,
  },
];

export const PRESETS = [
  {
    label: "유바 카운티 파이브",
    text: "멀쩡한 차 버리고 영하 10도 산으로 간 5명 미스터리 실화",
  },
  {
    label: "트롬프 가족",
    text: "호주에서 하루아침에 사라진 5인 가족, 차를 버리고 걸어간 이유",
  },
  {
    label: "발렌티치",
    text: "무전에 '저건 비행기가 아니다'를 남기고 사라진 조종사",
  },
];

export const ROOM_EMOJIS = ["🎬", "🏥", "💰", "🧵", "✍️", "🔍"];

import type { AgentId, Room, Scene } from "./types";

export const AGENTS: Record<
  AgentId,
  { id: AgentId; name: string; role: string; model: string; emoji: string; color: string; soft: string }
> = {
  yoon: {
    id: "yoon",
    name: "융융이",
    role: "총괄 디렉터",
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
    name: "숏폼 제작실",
    tagline: "숏폼 대본 · 장면 프롬프트 파이프라인",
    kind: "shorts",
    members: ["yoon", "gpt", "claude", "gemini"],
    builtin: true,
    featured: true,
  },
  {
    id: "dev",
    emoji: "💻",
    name: "제품 개발실",
    tagline: "MVP 구조 · UX 개선 · API 비용 점검",
    kind: "marketing",
    members: ["yoon", "gpt", "claude"],
    builtin: true,
  },
  {
    id: "marketing",
    emoji: "📣",
    name: "홍보 마케팅실",
    tagline: "캠페인 기획 · 경쟁사 분석 · 성과 지표",
    kind: "money",
    members: ["yoon", "gpt", "claude", "gemini"],
    builtin: true,
  },
];

export const PRESETS_BY_KIND: Record<string, { label: string; text: string }[]> = {
  shorts: [
    { label: "AI 자동화 3단계", text: "1인 기업·크리에이터용 AI 자동화 파이프라인 3단계 요약 쇼츠" },
    { label: "런칭 30초 티저", text: "신제품 출시 30초 티저: 첫 3초에 시선을 붙이는 오프닝" },
  ],
  marketing: [
    { label: "API 비용 48% 절감", text: "멀티 AI 라우팅으로 API 토큰 비용 48% 절감하는 아키텍처 설계" },
    { label: "온보딩 이탈 30%", text: "SaaS 첫 화면 이탈률 30% 줄이는 온보딩 UX 개편안" },
  ],
  money: [
    { label: "B2B 런칭 캠페인", text: "B2B SaaS 런칭 캠페인: 타깃 한 문장과 채널 2개로 정리" },
    { label: "경쟁사 메시지 비교", text: "경쟁사 3곳 메시지 비교로 우리 제품 포지셔닝 잡기" },
  ],
};

export const ROOM_EMOJIS = ["🎬", "💻", "📣", "🧵", "✍️", "🔍"];

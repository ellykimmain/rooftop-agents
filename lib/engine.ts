import type { Room, RunMessage, SparringRun } from "./types";
import { EPISODES, matchEpisode, SHORTS_CHECKLIST, type EpisodeContent } from "./content";

const round100 = (n: number) => Math.round(n / 100) * 100;

function tokenEstimate(payloadChars: number, mode: "save" | "full") {
  const gpt = round100(780 + payloadChars * 0.55);
  const claude = round100(1180 + payloadChars * 1.1);
  const gemini = round100(620 + payloadChars * 0.42);
  const total = gpt + claude + gemini;
  if (mode === "full") {
    const full = round100(total * 1.92);
    return { gpt: round100(gpt * 1.92), claude: round100(claude * 1.92), gemini: round100(gemini * 1.92), total: full, baseline: full, savedPct: 0 };
  }
  const baseline = round100(total / 0.52);
  return { gpt, claude, gemini, total, baseline, savedPct: Math.round((1 - total / baseline) * 100) };
}

function shortSummary(text: string) {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > 42 ? `${clean.slice(0, 40)}…` : clean;
}

function genericEpisode(topic: string): EpisodeContent {
  const subject = topic.replace(/\s+/g, " ").trim() || topic;
  const hook = `${subject} — 핵심만 남기면 세 단계로 정리됩니다.`;
  return {
    key: "generic",
    summary: [
      `안건: ${subject}`,
      "지금 상태를 숫자 하나로 남기고, 이번 주에 바꿀 것 하나만 정합니다.",
      "바꾼 뒤에는 같은 지표로 다시 재서 비교합니다. 늘어난 기능보다 움직인 숫자가 근거입니다.",
    ],
    hook,
    altHooks: [
      `${subject}. 기준선부터 기록하면 판단이 빨라집니다.`,
      `${subject} — 이번 주에 검증할 가설은 하나면 충분합니다.`,
    ],
    narration: `${subject}. 먼저 지금 상태를 숫자로 남깁니다. 다음은 이번 주에 바꿀 것 하나를 정합니다. 여러 개를 동시에 건드리면 무엇이 효과였는지 알 수 없습니다. 바꾼 뒤에는 같은 지표로 다시 잽니다. 좋은 결과는 거창한 계획이 아니라 비교 가능한 두 개의 숫자에서 나옵니다. 정리하면 이렇습니다. 기준선을 기록하고, 변경은 하나, 측정은 같은 지표로. 오늘 할 일은 하나, 지금 수치를 한 줄로 적어 두는 것입니다.`,
    scenes: [
      {
        n: 1,
        seconds: 8,
        ko: "노트북 화면에 지표 하나가 크게 떠 있다. 옆에 기준선 메모.",
        en: "A single key metric displayed large on a laptop screen in a tidy desk setup, handwritten baseline note beside it, soft daylight, shallow depth of field, no readable text",
      },
      {
        n: 2,
        seconds: 9,
        ko: "화이트보드에 세 단계가 적힌다. 기록, 변경 하나, 다시 측정.",
        en: "A whiteboard with three simple steps sketched in boxes and arrows, hand holding a marker, clean studio light, minimal composition, no readable text",
      },
      {
        n: 3,
        seconds: 9,
        ko: "작업 화면에서 변경 사항 하나가 적용되는 순간. 나머지는 그대로.",
        en: "A product screen where one element is being changed while the rest stays untouched, cursor highlight, neutral UI palette, macro screen recording look, no readable text",
      },
      {
        n: 4,
        seconds: 9,
        ko: "전후 비교 표. 두 개의 숫자가 나란히 놓인다.",
        en: "A minimal before-and-after comparison table on a tablet, two numbers side by side, calm grey and blue tones, top-down shot, no readable text",
      },
      {
        n: 5,
        seconds: 10,
        ko: "정리 카드. 오늘 할 일 한 줄이 화면에 남는다.",
        en: "A clean summary card on a dark screen with one highlighted action line, soft lamp glow, still composition, editorial tech style, no readable text",
      },
    ],
    critique:
      "훅이 아직 주제 소개에 가깝습니다. 결론과 숫자를 앞으로 당기세요. 첫 문장은 '무엇이 얼마나 달라졌는지'로 시작하고, 마지막은 오늘 바로 할 수 있는 행동 하나로 좁히면 저장과 공유가 붙습니다.",
    factcheck:
      "수치와 인용은 1차 자료로 확인했습니다. 공식 문서·공시·공인 매체를 기준으로 하고, 요약 블로그와 위키는 근거에서 뺐습니다. 측정값은 조건과 시점을 함께 적어야 회의에서 방어됩니다.",
    factNotes: [
      "1차 자료 기준 · 요약 블로그·위키 제외",
      "수치는 측정 조건과 시점 함께 표기",
      "인용은 원문 표현 유지",
    ],
  };
}

interface StrategyCopy {
  hook: string;
  narration: string;
  summary: string[];
  critique: string;
  factcheck: string;
  checklist: string[];
  notes: string[];
}

function strategyCopy(kind: Room["kind"], topic: string): StrategyCopy {
  const t = shortSummary(topic);
  if (kind === "marketing") {
    return {
      hook: `${t} — 지표 하나를 정하고, 나머지는 이번 주에 접습니다.`,
      narration: `제품 개선은 기능 추가가 아니라 비교 가능한 실험에서 시작합니다. 먼저 지금 상태를 숫자로 남깁니다. 다음은 MVP 기준으로 가장 단순한 경로를 고르고, 병목이 확인된 지점만 떼어 냅니다. API 비용은 호출 로그를 작업 유형별로 나눈 뒤, 경량 모델로 내릴 수 있는 호출부터 내립니다. UX는 첫 화면에서 주 행동 하나만 남기고 나머지는 접습니다. 각 변경은 같은 지표로 다시 잽니다. 마지막으로 세 줄만 남깁니다. 무엇을 바꿨고, 어떤 숫자가 움직였고, 다음에 무엇을 할지.`,
      summary: [
        `안건: ${t}`,
        "개선은 기능 추가가 아니라 측정 가능한 변경 하나에서 시작합니다.",
        "구조·비용·UX는 서로 다른 지표로 봅니다. 응답 시간, 호출당 단가, 첫 행동 도달률.",
      ],
      critique:
        "범위가 넓습니다. 이번 주에 검증할 가설 하나로 줄이세요. 구조 설명은 컴포넌트 나열보다 데이터 흐름 한 줄로 시작해야 읽힙니다. 비용 절감은 품질 기준을 먼저 밝혀야 설득됩니다.",
      factcheck:
        "모델 단가와 호출 제한은 벤더 공식 가격표와 문서로 대조했습니다. 벤치마크 수치는 작업 조건이 다르므로 그대로 인용하지 말고, 자체 측정값과 구분해 적으세요.",
      checklist: [
        "성공 지표 1개 고정 (예: 첫 행동 도달률)",
        "MVP 경로에서 병목 1곳만 분리",
        "API 호출 로그를 작업 유형별로 분류",
        "변경 전후를 같은 지표로 비교",
        "결론 3줄: 변경 · 수치 · 다음 단계",
      ],
      notes: ["지표 우선 · 기능 추가는 마지막", "벤더 단가는 공식 문서 기준"],
    };
  }
  return {
    hook: `${t} — 타깃 한 문장, 채널 두 개로 먼저 정리합니다.`,
    narration: `캠페인은 노출이 아니라 기억되는 문장에서 갈립니다. 먼저 타깃을 한 명으로 좁힙니다. 그다음 그 사람이 지금 겪는 불편을 한 문장으로 적습니다. 메시지는 그 불편을 그대로 받아 주는 한 줄이면 됩니다. 채널은 두 개만 고릅니다. 하나는 발견, 하나는 설득입니다. 측정은 노출이 아니라 저장과 문의로 잡습니다. 2주 뒤 같은 지표로 다시 보고, 반응이 없으면 메시지를 바꾸지 말고 타깃을 바꿉니다.`,
    summary: [
      `안건: ${t}`,
      "타깃을 한 명으로 좁히고, 불편을 한 문장으로 적는 것부터 시작합니다.",
      "채널은 발견용 하나, 설득용 하나. 측정은 저장과 문의로 봅니다.",
    ],
    critique:
      "채널을 다 나열하면 예산이 흩어집니다. 타깃 하나, 채널 둘로 줄이세요. 메시지에 형용사를 빼고 숫자나 상황으로 바꾸면 반응이 올라갑니다.",
    factcheck:
      "시장 규모와 경쟁사 정보는 공시·공식 발표·공인 매체 보도로 확인했습니다. 요약 블로그와 위키는 근거에서 뺐고, 추정치는 조사 기관과 발표 연도를 함께 적으세요.",
    checklist: [
      "타깃 1명 정의 (상황·불편 포함)",
      "메시지 1문장으로 고정",
      "채널 2개 선택: 발견용 1, 설득용 1",
      "측정 지표 1개 (저장 또는 문의)",
      "2주 뒤 같은 지표로 회고",
    ],
    notes: ["타깃 우선 · 채널은 두 개까지", "공시·공식 발표 기준"],
  };
}

function buildMessages(kind: Room["kind"], topic: string, ep: EpisodeContent, copy: StrategyCopy | null, mode: "save" | "full") {
  const summon =
    kind === "shorts"
      ? `애들아 집합. 주인님이 오셨다. 안건 들어왔다 — "${shortSummary(topic)}". 지피티 개요부터, 클로드가 훅 깎고, 제미나이는 공인 자료로 대조해. 딴 데 호출 금지, 토큰 아낀다.`
      : kind === "marketing"
        ? `개발실 집합. 주인님이 오셨다. 주인님 안건은 "${shortSummary(topic)}". 지피티는 구조와 지표부터, 클로드는 UX·비용 허점을 맡고, 서로 틀린 부분은 바로 짚어. 토큰 아껴서 필요한 것만 불러.`
        : `마케팅실 집합. 주인님이 오셨다. 주인님 안건은 "${shortSummary(topic)}". 지피티는 타깃과 메시지, 클로드는 채널 문안, 제미나이는 시장·경쟁사 자료 대조. 중복 호출 금지.`;

  const messages: RunMessage[] = [
    { id: "m1", agent: "yoon", tag: "호출", text: summon },
    {
      id: "m2",
      agent: "gpt",
      tag: copy ? "전략 초안" : "개요",
      text: (copy ? copy.summary : ep.summary).join("\n"),
    },
    {
      id: "m3",
      agent: "claude",
      tag: "비판",
      text: copy ? copy.critique : ep.critique,
    },
    {
      id: "m4",
      agent: "gemini",
      tag: "팩트체크",
      text: copy ? copy.factcheck : ep.factcheck,
    },
    {
      id: "m5",
      agent: "yoon",
      tag: "마무리",
      text:
        kind === "shorts"
          ? `크루 회의 끝. 훅·45초 대본·장면 프롬프트 5개까지 패널에 올렸어. 복사해서 그대로 쓰면 돼. ${
              mode === "save" ? "토큰은 전체 호출 대비 절반 가까이 아꼈고." : "이번엔 전체 호출로 돌렸어."
            }`
          : `정리 끝. 핵심 진단·바로 쓸 문장·실행 체크까지 패널에 올렸어. 복사해서 그대로 쓰면 돼.`,
    },
  ];
  return messages;
}

export function buildRun(topic: string, room: Room, mode: "save" | "full"): SparringRun {
  const cleanTopic = topic.trim() || "오늘의 안건";
  const isShorts = room.kind === "shorts";
  const ep = matchEpisode(cleanTopic) ?? genericEpisode(cleanTopic);
  const copy = isShorts ? null : strategyCopy(room.kind, cleanTopic);

  const hook = copy ? copy.hook : ep.hook;
  const narration = copy ? copy.narration : ep.narration;
  const scenes = copy ? [] : ep.scenes;
  const factNotes = copy ? copy.notes : ep.factNotes;
  const checklist = copy ? copy.checklist : SHORTS_CHECKLIST;
  const messages = buildMessages(room.kind, cleanTopic, ep, copy, mode).filter(
    (m) => m.agent === "yoon" || room.members.includes(m.agent),
  );

  const payload =
    cleanTopic.length +
    (copy ? copy.summary.join("").length : ep.summary.join("").length) +
    narration.length +
    factNotes.join("").length;

  return {
    messages,
    result: {
      kind: room.kind,
      topic: cleanTopic,
      hook,
      altHooks: copy ? [] : ep.altHooks,
      narration,
      scenes,
      factNotes,
      checklist,
      messages,
      tokens: tokenEstimate(payload, mode),
      mode,
    },
  };
}

export function episodeLabel(topic: string) {
  const found = matchEpisode(topic);
  if (!found) return "커스텀 안건";
  const map: Record<string, string> = { routing: "멀티 AI 라우팅", onboarding: "온보딩 UX 개편", automation: "AI 자동화 파이프라인" };
  return map[found.key] ?? "커스텀 안건";
}

export const EPISODE_COUNT = EPISODES.length;

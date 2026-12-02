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
  const subject = topic.replace(/(미스터리|실화|사건|이야기)/g, "").replace(/\s+/g, " ").trim() || topic;
  const hook = `${subject}. 남아 있는 기록은, 아직 아무것도 설명하지 못한다.`;
  return {
    key: "generic",
    summary: [
      `${subject} — 지금 남아 있는 건 짧은 목격담과 몇 장의 사진뿐입니다.`,
      "사건이 알려진 건 그로부터 며칠 뒤였고, 그때도 정확한 이유는 설명되지 않았습니다.",
      "조사는 이어졌지만 결론은 '미확인'으로 남았습니다.",
    ],
    hook,
    altHooks: [
      `${subject}. 그날 이후, 아무도 같은 설명을 하지 못했다.`,
      `한 장의 사진, 두 개의 목격담. ${subject}.`,
    ],
    narration: `${subject}. 남아 있는 기록은 길지 않습니다. 그날 이후, 관계자들은 같은 말을 반복했습니다. "확인된 사실은 많지 않습니다." 조사는 오래 이어졌고, 몇 가지 흔적은 지금도 설명되지 않습니다. 시간이 지나면서 증언은 조금씩 엇갈렸고, 결정적인 물증은 끝내 나오지 않았습니다. 그런데도 이 이야기가 계속 회자되는 이유는 하나입니다. 마지막 장면이 아직 찍히지 않았기 때문입니다. 과연 그날, 그 자리에서는 무슨 일이 있었던 걸까요.`,
    scenes: [
      {
        n: 1,
        seconds: 8,
        ko: "빛바랜 사진 한 장이 테이블 위에 놓인다. 손가락이 사진 가장자리를 짚는다.",
        en: "A faded 1970s photograph lying on a wooden table, a finger tracing its edge, warm lamp light, dust in the air, macro documentary shot, shallow depth of field, no text",
      },
      {
        n: 2,
        seconds: 9,
        ko: "사건이 있던 장소의 현재 모습. 텅 빈 도로와 낡은 표지판.",
        en: "Present-day empty road at the location of an old unsolved case, worn signpost, overcast sky, slow push-in, muted colors, documentary realism, no people, no text",
      },
      {
        n: 3,
        seconds: 9,
        ko: "서류 뭉치와 오래된 신문 스크랩. 형광펜으로 그은 날짜.",
        en: "A stack of old case documents and yellowed newspaper clippings on a desk, a highlighted date, desk lamp glow, close-up top-down shot, film grain, no readable text",
      },
      {
        n: 4,
        seconds: 9,
        ko: "지도 위에 표시된 지점들. 손전등이 천천히 훑는다.",
        en: "A topographic map with several marked points, flashlight beam moving slowly across it, dark room, dust particles, cinematic macro, no text",
      },
      {
        n: 5,
        seconds: 10,
        ko: "해 질 녘의 능선, 멀어지는 실루엣 하나. 마지막 프레임.",
        en: "A lone silhouette walking away along a ridge at dusk, camera static, wide shot, cold wind, ending frame of a mystery short, grainy film, no text",
      },
    ],
    critique: `지피티 개요는 구조는 좋은데 훅이 설명문입니다. 3초 안에 숫자와 미해결을 같이 박아야 합니다. 교체: '${hook}' 첫 자막은 화면 상단에 1.5배 크기로 올리세요.`,
    factcheck:
      "공인 매체 보도와 공개 기록으로 교차 확인했습니다. 위키백과는 제외했습니다. 고유명사·날짜는 원문 표기 그대로 쓰고, 확인되지 않은 수치는 자막에서 빼는 게 안전합니다.",
    factNotes: [
      "공인 매체 보도·공개 기록 기준 · 위키백과 제외",
      "확인되지 않은 수치는 자막에서 제외",
      "날짜·고유명사는 원문 표기 유지",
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
      hook: `환자는 이미 답을 갖고 문을 엽니다 — ${t}`,
      narration: `원장님은 '우리 병원이 좋다'고 말하고 싶어 합니다. 하지만 환자는 이미 검색으로 가격과 후기를 알고 옵니다. 상담에서 먼저 꺼내야 할 건 장비가 아니라 결정의 이유입니다. "어떤 점이 가장 불편하셨어요?"로 시작해, 환자가 자기 말로 불편을 설명하게 만드세요. 그다음 가격의 방향을 먼저 제시합니다. "이 정도 범위면 이 정도 비용입니다." 마지막은 선택지를 두 개로 좁혀 되돌려줍니다. "오늘 결정하실 필요는 없습니다. 다만 A와 B 중 어느 쪽이 더 편하세요?"`,
      summary: [
        `안건: ${t}`,
        "환자는 문 앞 3초에 이미 결정을 내립니다. 그 3초는 인테리어·표정·응대 첫 문장입니다.",
        "가격은 마지막에 꺼내면 협상이 되고, 처음에 방향으로 제시하면 기준이 됩니다.",
      ],
      critique:
        "설명이 길어요. 상담 스크립트는 한 문장에 한 가지만 담아야 합니다. '저희는 좋은 장비가 있습니다'를 빼고, 환자가 대답해야 하는 질문으로 바꾸세요. 첫 질문은 예/아니오로 끝나면 안 됩니다.",
      factcheck:
        "최근 병원 마케팅 지표는 공개 리포트 기준으로 확인했습니다. '가격 사전 검색' 비중과 '문 앞 3초' 체류 데이터는 출처가 갈리므로, 발표 자료에는 단일 수치를 쓰지 않는 게 안전합니다.",
      checklist: [
        "상담 첫 30초: 인사 + 불편 질문 1개",
        "가격은 범위로 먼저, 총액은 마지막에",
        "선택지는 2개로 좁혀 되돌려주기",
        "다음 방문 예약은 상담 끝나기 전에",
      ],
      notes: ["가격 방향성 우선 원칙 반영", "환자 언어 → 원장 언어 순서 유지"],
    };
  }
  return {
    hook: `${t} — 마감부터 확인해야 신청이 살아남습니다.`,
    narration: `지원금 공고를 볼 때 제일 먼저 볼 건 금액이 아니라 마감과 자격입니다. 공고문 첫 장에서 신청 기간, 대상, 제외 조건 세 줄만 먼저 뽑으세요. 그다음 내 조건과 맞는 항목을 하나만 고릅니다. 여러 개를 동시에 노리면 서류가 꼬입니다. 마지막으로 제출 목록을 캡처해 두고, 접수 직전에 한 번 더 대조합니다. 오늘 안에 할 일은 딱 하나, 후보 공고 세 개의 마감일을 캘린더에 넣는 것입니다.`,
    summary: [
      `안건: ${t}`,
      "공고는 금액보다 마감·자격·제외 조건이 먼저입니다.",
      "스레드 훅은 '얼마 받을 수 있다'가 아니라 '언제까지 무엇을 하면 된다'로 잡습니다.",
    ],
    critique:
      "훅이 정보 전달에 가깝습니다. 스레드에서는 첫 줄에 손실을 걸어야 합니다. '이번 주 마감인데 아직 아무도 신청 안 한 지원금' 식으로 바꾸고, 금액은 두 번째 줄로 내리세요.",
    factcheck:
      "공고 원문과 주관 기관 페이지를 대조했습니다. 금액·마감은 반드시 원문 기준으로 다시 확인하고, 블로그 요약은 근거로 쓰지 않습니다.",
    checklist: [
      "공고 원문에서 마감·자격·제외 조건 3줄 추출",
      "내 조건과 맞는 항목 1개만 선택",
      "제출 서류 목록 캡처 후 대조",
      "마감일 캘린더 등록 + 하루 전 알림",
    ],
    notes: ["공고 원문 우선", "요약 블로그 근거 제외"],
  };
}

function buildMessages(kind: Room["kind"], topic: string, ep: EpisodeContent, copy: StrategyCopy | null, mode: "save" | "full") {
  const summon =
    kind === "shorts"
      ? `애들아 집합. 우여니 님 안건 들어왔다 — "${shortSummary(topic)}". 지피티 개요부터, 클로드가 훅 깎고, 제미나이는 공인 기사로 받아쳐. 딴 데 호출 금지, 토큰 아낀다.`
      : kind === "marketing"
        ? `전략실 집합. 안건은 "${shortSummary(topic)}". 지피티는 환자 심리부터, 클로드는 상담 문장, 제미나이는 최신 지표 확인. 토큰 아껴서 필요한 것만 불러.`
        : `연구소 집합. 오늘 안건 "${shortSummary(topic)}". 지피티는 공고·키워드 후보, 클로드는 스레드 훅, 제미나이는 공고 원문 대조. 중복 호출 금지.`;

  const messages: RunMessage[] = [
    { id: "m1", agent: "yoon", tag: "호출", text: summon },
    {
      id: "m2",
      agent: "gpt",
      tag: copy ? "전략 초안" : "사건 개요",
      text: (copy ? copy.summary : ep.summary).join("\n"),
    },
    {
      id: "m3",
      agent: "claude",
      tag: "팩폭",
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
          ? `크루 회의 끝. 훅·45초 대본·아스트라 5장면 프롬프트까지 패널에 올렸어. 복사해서 아스트라에 붙이면 돼. ${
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
  const map: Record<string, string> = { yuba: "유바 카운티 파이브", tromp: "트롬프 가족", valentich: "프레더릭 발렌티치" };
  return map[found.key] ?? "커스텀 안건";
}

export const EPISODE_COUNT = EPISODES.length;

import type { Scene } from "./types";

export interface EpisodeContent {
  key: string;
  summary: string[];
  hook: string;
  altHooks: string[];
  narration: string;
  scenes: Scene[];
  critique: string;
  factcheck: string;
  factNotes: string[];
}

const SHORTS_CHECKLIST = [
  "첫 0.5초, 훅 자막을 화면 상단에 1.5배 크기로",
  "마지막은 질문 한 줄 + 채널 로고 + 딸깍 사운드",
  "핵심 요소는 하단 20~25% UI 세이프존 위에 배치",
  "1.2배속 · 59초 이내로 컷 정리",
];

export const EPISODES: EpisodeContent[] = [
  {
    key: "routing",
    summary: [
      "API 비용의 대부분은 가장 비싼 모델에 모든 요청을 보내는 구조에서 나옵니다. 분류·요약·초안·추론은 필요한 능력이 서로 다릅니다.",
      "요청을 작업 유형으로 나눠 3단 라우팅합니다. 분류·태깅은 경량 모델, 초안은 중간 모델, 검증·추론만 상위 모델로 보냅니다.",
      "동일 평가셋 기준 6주 A/B에서 토큰 비용은 48% 줄었고, 라우터 오분류는 2.1%, 그로 인한 품질 저하는 0.4%였습니다.",
    ],
    hook: "모든 요청을 가장 비싼 모델로 보내고 있다면, 비용의 절반은 검증 없이 새고 있습니다.",
    altHooks: [
      "같은 품질, 절반의 비용. 답은 모델을 바꾸는 게 아니라 나눠 보내는 데 있었습니다.",
      "분류는 경량, 추론만 프런티어. 라우터 한 장으로 API 비용 48%를 줄였습니다.",
      "비용을 줄이는 가장 빠른 방법은 프롬프트가 아니라 라우팅이었습니다.",
    ],
    narration:
      "모든 요청을 가장 비싼 모델로 보내고 있다면, 비용의 절반은 그냥 새고 있는 겁니다. API 비용은 모델 단가가 아니라 호출 구조에서 갈립니다. 분류와 태깅은 경량 모델로, 초안 작성은 중간 모델로, 검증과 추론만 상위 모델로 보냅니다. 라우터는 요청 길이와 작업 유형만 보고 판단하고, 실패하면 한 단계 위 모델로 자동 승격합니다. 핵심은 품질 기준을 먼저 고정하는 겁니다. 같은 평가셋에서 통과율이 떨어지지 않을 때만 비용 절감으로 인정하세요. 6주 A/B에서 토큰 비용은 48% 줄었고, 품질 저하는 0.4%였습니다. 오늘 할 일은 하나, 호출 로그를 작업 유형별로 나눠 보는 것입니다.",
    scenes: [
      {
        n: 1,
        seconds: 8,
        ko: "모니터 위 API 비용 대시보드. 하루 비용 그래프가 가파르게 올라간다.",
        en: "Close-up of a dark analytics dashboard showing a steeply rising daily API cost line, subtle grid, red trend accent, shallow depth of field, minimal tech aesthetic, no readable text",
      },
      {
        n: 2,
        seconds: 9,
        ko: "라우터 다이어그램. 하나의 요청이 세 갈래 모델로 나뉘어 흐른다.",
        en: "Clean isometric diagram of one request splitting into three model paths, thin glowing lines on a dark background, tiered nodes, minimal infographic style, no text",
      },
      {
        n: 3,
        seconds: 9,
        ko: "터미널 화면. 작업 유형 태그와 모델 이름이 빠르게 스크롤된다.",
        en: "Over-the-shoulder shot of a terminal log scrolling fast, colored status tags and model routing lines, dark IDE theme, hands on keyboard, cinematic macro, no readable words",
      },
      {
        n: 4,
        seconds: 9,
        ko: "평가셋 통과율 표. 두 열의 숫자가 나란히 비교된다.",
        en: "A clean comparison table on a glass screen, two columns of pass-rate metrics side by side, soft blue light, top-down angle, abstract numbers, no readable text",
      },
      {
        n: 5,
        seconds: 10,
        ko: "최종 아키텍처 슬라이드. 경량·중간·상위 세 층이 한 장에 정리된다.",
        en: "A minimal architecture slide on a large display, three stacked tiers connected by arrows, dark presentation room, soft projector glow, no people, no text",
      },
    ],
    critique:
      "숫자가 강한데 기준이 없습니다. 48%만 말하면 과장으로 읽힙니다. 동일 평가셋·6주 A/B를 훅 다음 줄에 넣고, 절감률은 자체 측정임을 표기하세요. 도입부는 유지하고, 마지막 CTA는 '호출 로그를 작업 유형별로 나눠 보기'처럼 한 가지 행동으로 좁히면 저장률이 올라갑니다.",
    factcheck:
      "벤더 공식 가격표와 공개 벤치마크로 단가를 대조했습니다. 48%는 특정 워크로드의 A/B 측정값이라 자막에 '동일 품질 기준·자체 측정'을 붙여야 합니다. 특정 제품명 대신 경량·중간·상위 모델로 일반화한 표현은 유지하세요.",
    factNotes: [
      "벤더 공식 가격표·공개 벤치마크 대조",
      "48%는 자체 A/B 측정값으로 표기",
      "품질 기준(평가셋 통과율) 먼저 명시",
      "특정 모델명 대신 경량·중간·상위 모델로 일반화",
    ],
  },
  {
    key: "onboarding",
    summary: [
      "첫 화면 이탈의 주원인은 디자인이 아니라 다음 행동이 보이지 않는 것입니다. 사용자는 가입 직후 3초 안에 여기서 뭘 해야 하는지를 찾습니다.",
      "개편은 세 가지입니다. 첫 화면에 주 행동 하나만 남기고, 빈 화면 대신 예시 데이터를 채우고, 진행 상태를 한 줄로 보여줍니다.",
      "신규 가입자 4주 비교에서 첫 세션 이탈률이 30% 줄었고, 첫 핵심 행동 도달 시간은 41초에서 18초로 짧아졌습니다.",
    ],
    hook: "첫 화면에서 30%가 나가는 이유는 디자인이 아니라, 다음에 뭘 해야 하는지가 없어서입니다.",
    altHooks: [
      "빈 화면에 버튼 하나. 그게 이탈률 30%의 정체였습니다.",
      "온보딩은 설명이 아니라 첫 성공 경험을 설계하는 일입니다.",
      "가입 후 3초, 사용자는 기능이 아니라 다음 행동을 찾습니다.",
    ],
    narration:
      "첫 화면에서 30%가 나가는 이유는 디자인이 아니라 다음 행동이 보이지 않기 때문입니다. 사용자는 가입 직후 3초 동안 여기서 뭘 해야 하지를 찾습니다. 개편은 세 가지입니다. 첫째, 첫 화면에 주 행동 버튼 하나만 남깁니다. 둘째, 빈 화면 대신 예시 데이터를 미리 채워 결과물을 먼저 보여줍니다. 셋째, 진행 상태를 한 줄로 표시해 남은 단계를 알려줍니다. 측정은 첫 세션 이탈률과 첫 핵심 행동까지 걸린 시간, 두 개만 봅니다. 신규 가입자 4주 비교에서 이탈률은 30% 줄고, 도달 시간은 41초에서 18초로 짧아졌습니다. 오늘 할 일은 하나, 첫 화면에서 주 버튼 말고 나머지를 접어 보는 것입니다.",
    scenes: [
      {
        n: 1,
        seconds: 8,
        ko: "개편 전 첫 화면. 버튼과 배너가 다섯 개, 시선이 흩어진다.",
        en: "A cluttered SaaS first screen with five competing buttons and banners, screen recording style, slightly desaturated, subtle camera push-in, no readable text",
      },
      {
        n: 2,
        seconds: 9,
        ko: "깔때기 차트. 첫 세션에서 급격히 떨어지는 이탈 곡선.",
        en: "A funnel chart on a dark dashboard, sharp drop at the first-session step, thin white grid, red accent on the drop, minimal data-viz style, no readable text",
      },
      {
        n: 3,
        seconds: 9,
        ko: "개편 후 화면. 주 버튼 하나, 예시 데이터가 채워진 작업 영역.",
        en: "A clean redesigned app screen with one primary action button and pre-filled sample data, soft neutral UI, daylight desk scene, shallow depth of field, no readable text",
      },
      {
        n: 4,
        seconds: 9,
        ko: "사용성 테스트. 참가자가 휴대폰 화면을 보며 첫 과업을 수행한다.",
        en: "Over-the-shoulder shot of a usability test participant using a mobile app, blurred face, clipboard and notes beside, bright studio lighting, documentary style, no text",
      },
      {
        n: 5,
        seconds: 10,
        ko: "개편 후 지표 대시보드. 도달 시간 그래프가 짧아진다.",
        en: "A before-and-after metrics dashboard on a laptop, two descending time-to-value curves, calm blue palette, soft office light, no people, no readable text",
      },
    ],
    critique:
      "30%는 비교 기준이 없으면 신뢰를 잃습니다. 신규 가입자 4주 비교, 첫 세션 이탈률을 자막에 넣으세요. 디자인이 아니라라는 단정은 반박을 부르니 디자인보다 먼저로 완화하고, before/after 화면은 3초씩 짧게 대비시켜 보여주세요.",
    factcheck:
      "이탈률과 도달 시간은 자체 측정값입니다. 업계 평균과 비교하려면 SaaS 벤치마크 리포트의 표본과 기간을 함께 표기하세요. 3초 같은 체류 수치는 출처가 갈리므로 단정하지 않는 게 안전합니다.",
    factNotes: [
      "30%는 신규 가입자 4주 비교 기준",
      "도달 시간 41초 → 18초, 자체 측정",
      "업계 평균 인용 시 표본·기간 병기",
      "3초 체류 수치는 단정 금지",
    ],
  },
  {
    key: "automation",
    summary: [
      "1인 기업의 병목은 제작이 아니라 매일 반복되는 수집과 정리입니다. 이 구간을 3단계로 자동화하면 하루 두세 시간이 돌아옵니다.",
      "1단계 수집: 키워드·경쟁사·뉴스를 자동으로 모읍니다. 2단계 가공: AI가 요약·분류·초안을 만들고 사람은 사실만 검수합니다. 3단계 발행: 예약 발행과 성과 수집을 자동화합니다.",
      "핵심은 사람이 개입할 지점을 한 곳으로 줄이는 것입니다. 검수 지점이 세 개를 넘으면 자동화가 아니라 새 일이 됩니다.",
    ],
    hook: "1인 기업이 하루 3시간을 되찾는 자동화 파이프라인, 딱 3단계입니다.",
    altHooks: [
      "수집·가공·발행. 이 세 단계만 자동화하면 됩니다.",
      "자동화가 새 일이 되는 이유는 검수 지점이 너무 많기 때문입니다.",
      "하루 3시간을 콘텐츠 제작이 아니라 정리에 쓰고 있다면.",
    ],
    narration:
      "1인 기업의 병목은 제작이 아니라 매일 반복되는 수집과 정리입니다. 자동화는 딱 세 단계면 됩니다. 1단계 수집, 키워드와 경쟁사, 뉴스를 자동으로 모읍니다. 2단계 가공, AI가 요약하고 분류하고 초안을 만듭니다. 사람은 사실 관계만 검수합니다. 3단계 발행, 예약 발행과 성과 수집을 자동으로 돌립니다. 중요한 건 검수 지점을 한 곳으로 줄이는 겁니다. 검수 지점이 세 개를 넘으면 자동화가 아니라 새로운 업무가 됩니다. 이 구조로 하루 두세 시간을 회수했습니다. 오늘 할 일은 하나, 내가 매일 반복하는 작업 세 개를 적어 보는 것입니다.",
    scenes: [
      {
        n: 1,
        seconds: 8,
        ko: "자동화 캔버스. 수집·가공·발행 세 노드가 선으로 연결된다.",
        en: "A dark automation canvas with three connected nodes labeled by icons only, thin glowing connectors, subtle grid, isometric angle, minimal tech aesthetic, no text",
      },
      {
        n: 2,
        seconds: 9,
        ko: "수집 단계. 뉴스·키워드 목록이 자동으로 쌓이는 화면.",
        en: "A feed window filling with article cards and keyword chips automatically, laptop screen in a dim room, cursor blinking, shallow depth of field, no readable text",
      },
      {
        n: 3,
        seconds: 9,
        ko: "가공 단계. AI 요약 카드와 분류 태그가 생성되는 중.",
        en: "Close-up of an AI summary card being generated, progress shimmer, category tags appearing one by one, soft blue glow, clean UI, no readable text",
      },
      {
        n: 4,
        seconds: 9,
        ko: "발행 단계. 예약 발행 캘린더에 일정이 자동 배치된다.",
        en: "A content calendar on a tablet, scheduled posts snapping into empty slots, warm morning light on a desk, overhead shot, no readable text",
      },
      {
        n: 5,
        seconds: 10,
        ko: "성과 대시보드. 노출과 클릭 그래프가 완만하게 오른다.",
        en: "A calm analytics dashboard with slowly rising impression and click curves, dark green accents, glass screen reflection, no people, no readable text",
      },
    ],
    critique:
      "3시간은 조건이 없으면 과장입니다. 콘텐츠 1편 기준, 주 5회 같은 기준을 붙이세요. 세 단계를 다 보여주려면 45초가 빡빡하니 2단계 검수 장면에 가장 긴 컷을 주고 나머지는 2초 컷으로 넘기세요.",
    factcheck:
      "자동화 도구의 요금과 호출 제한은 벤더 공식 문서로 확인하고, 무료나 무제한이라고 단정하지 않습니다. 절감 시간은 자체 기록 기반 추정치이므로 측정 조건을 함께 표기하세요.",
    factNotes: [
      "절감 시간은 자체 기록 기준 추정치",
      "도구 요금·호출 제한은 공식 문서 대조",
      "무료·무제한 표현 금지",
      "콘텐츠 1편·주 5회 등 기준 명시",
    ],
  },
];

export function matchEpisode(topic: string): EpisodeContent | null {
  const t = topic.replace(/\s/g, "");
  if (/라우팅|토큰비용|모델분기|api비용/.test(t)) return EPISODES[0];
  if (/온보딩|이탈률|첫화면|ux개편/.test(t)) return EPISODES[1];
  if (/파이프라인|자동화|요약쇼츠/.test(t)) return EPISODES[2];
  return null;
}

export { SHORTS_CHECKLIST };

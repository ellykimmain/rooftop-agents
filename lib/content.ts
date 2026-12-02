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
  "마지막은 '이거 진짤까?' + 뒤적 로고 + 딸깍 사운드",
  "뒤적이는 하단 20~25% UI 세이프존 위에 배치",
  "1.2배속 · 59초 이내로 컷 정리",
];

export const EPISODES: EpisodeContent[] = [
  {
    key: "yuba",
    summary: [
      "1978년 2월, 미국 캘리포니아 유바 카운티의 다섯 남자가 농구 경기를 보고 돌아오던 길이었습니다.",
      "다음 날, 이들이 탄 차가 눈 덮인 국유림 진입로에 그대로 버려진 채 발견됩니다. 시동은 걸렸고 연료도 남아 있었습니다.",
      "13주 뒤 네 명은 숨진 채 발견됐고, 게리 매디어스는 지금까지 발견되지 않았습니다.",
    ],
    hook: "시동이 걸리는 차를 두고, 영하의 산으로 걸어간 5명. 그중 1명은 아직도 없다.",
    altHooks: [
      "멀쩡한 차를 버리고 산으로 간 5명, 1명은 아직도 못 찾았다.",
      "차는 멀쩡했고, 연료도 남아 있었다. 그런데 5명은 차를 두고 사라졌다.",
    ],
    narration:
      "1978년 2월, 미국 캘리포니아 유바 카운티. 다섯 남자는 농구 경기를 보고 돌아오는 길이었습니다. 다음 날, 이들이 탄 차가 눈 덮인 산길에 버려진 채 발견됩니다. 시동은 걸렸고, 연료도 남아 있었습니다. 그런데 이들은 차를 두고 영하의 산으로 걸어 올라갔습니다. 왜였을까요. 13주 뒤, 산속 관리 초소에서 한 명이 숨진 채 발견됩니다. 문은 안쪽에서 잠겨 있었고, 난방기는 꺼져 있었습니다. 나머지 세 명도 그리 멀지 않은 곳에서. 그리고 다섯 번째 남자, 게리 매디어스는 지금까지 발견되지 않았습니다. 멀쩡한 차를 두고, 이들은 산에서 무엇을 보려 했던 걸까요.",
    scenes: [
      {
        n: 1,
        seconds: 8,
        ko: "1978년 겨울, 눈 덮인 산길 갈림길에 홀로 서 있는 낡은 스테이션 왜건. 불은 꺼져 있고, 발자국만 길게 이어진다.",
        en: "A 1970s American station wagon parked alone at a snow-covered mountain turnout at dusk, headlights off, a single line of footprints leading away, deep blue winter light, 35mm film grain, documentary reenactment, wide static shot, no people, no text",
      },
      {
        n: 2,
        seconds: 9,
        ko: "겨울 코트를 입은 다섯 남자가 차를 등지고 눈길을 걸어 올라간다. 뒤에서 본 구도, 한 명은 가방을 들었다.",
        en: "Five men in 1970s winter coats walking away from a parked car up a snowy forest trail, seen from behind, one carrying a duffel bag, cold blue dusk, falling snow, handheld documentary framing, grainy 16mm, no text",
      },
      {
        n: 3,
        seconds: 9,
        ko: "산속 관리 초소 내부. 백열전구 하나, 선반 위 통조림, 바닥엔 젖은 신발 자국.",
        en: "Interior of a small forest service trailer at night, single dim bulb, canned food on a shelf, wet footprints on the floor, frost on the window, empty room, eerie stillness, cinematic documentary, no people, no text",
      },
      {
        n: 4,
        seconds: 9,
        ko: "수색 지도 위에 빨간 동그라미가 그려진다. 손전등 불빛, 옆엔 1978년 신문 지면.",
        en: "Close-up of a topographic search map on a wooden table, red circles drawn around a forest road, a flashlight beam sweeping across, 1978 newspaper clippings beside it, dust floating in the light, macro documentary shot, no text overlay",
      },
      {
        n: 5,
        seconds: 10,
        ko: "눈 덮인 능선에 남은 한 줄의 발자국. 카메라가 따라가면 자국이 눈밭에 묻히며 끝난다.",
        en: "A single set of footprints crossing a snowy ridge at night, camera tracking low over the snow as the trail fades and disappears, cold moonlight, final frame of a mystery short, grainy film, no people, no text",
      },
    ],
    critique:
      "지피티 개요는 사실은 맞지만 훅이 '미스터리 실화'에서 끝납니다. 3초 안에 '멀쩡한 차'와 '1명 미발견'을 동시에 박아야 스크롤이 멈춥니다. 훅 교체: '시동이 걸리는 차를 두고, 영하의 산으로 걸어간 5명. 그중 1명은 아직도 없다.' 첫 자막은 화면 상단에 1.5배 크기로 올리세요.",
    factcheck:
      "당시 지역지·UPI 보도와 수사 기록 교차 확인했습니다. 위키백과는 뺐습니다. '차량 정상 작동', '4명 발견 · 1명 미발견' 모두 일치. 다만 '영하 10도'는 그날 산간 체감 기준이라 자막에는 '영하의 산'으로 낮추는 게 안전합니다.",
    factNotes: [
      "위키백과 제외 · 1978년 지역지·UPI 보도, 수사 기록 기준",
      "'차량 시동 정상 · 연료 잔존' 일치",
      "'4명 발견 · 게리 매디어스 미발견' 일치",
      "'영하 10도' → 자막은 '영하의 산'으로 완화 권장",
    ],
  },
  {
    key: "tromp",
    summary: [
      "2016년 8월, 호주 빅토리아주 실반의 한 가족이 갑자기 집을 나섰습니다.",
      "며칠 뒤 이들이 탄 차가 뉴사우스웨일스의 한 야외 주차장에 버려진 채 발견됩니다.",
      "가족은 흩어져 발견됐고, 모두 '무언가가 우리를 쫓고 있었다'고 말했습니다. 그 무언가가 뭔지는 끝내 밝혀지지 않았습니다.",
    ],
    hook: "집도 차도 버리고 1,500km를 달려간 가족. 그들은 '뭔가가 쫓아온다'고만 말했다.",
    altHooks: [
      "새벽에 집을 나선 5인 가족, 나흘 뒤 차를 버리고 숲에서 발견됐다.",
      "'아무것도 안 들고 나왔다' — 가족이 사라진 그 밤의 기록.",
    ],
    narration:
      "2016년 8월, 호주 빅토리아주 실반. 한 가족이 아무 설명 없이 집을 나섭니다. 휴대전화도 두고, 예약도 없이. 나흘 뒤, 이들이 탄 차가 뉴사우스웨일스의 야외 주차장에 버려진 채 발견됩니다. 열쇠는 꽂혀 있었고, 차는 잠기지도 않았습니다. 가족은 숲에서 흩어진 채로 발견됩니다. 아버지는 길에서, 어머니와 딸은 차에서 수십 킬로미터 떨어진 곳에서요. 이들이 입을 모아 한 말은 하나였습니다. '우리를 쫓는 게 있다.' 경찰은 어떤 위협도 찾지 못했습니다. 그런데도 이 가족은 지금도 그 밤에 대해 말하지 않습니다. 그들은 그날 밤, 무엇에서 도망친 걸까요.",
    scenes: [
      {
        n: 1,
        seconds: 8,
        ko: "새벽 4시, 불 꺼진 교외 주택 앞에 세워진 가족용 SUV. 현관문만 열린 채다.",
        en: "A suburban Australian house at 4am, family SUV idling in the driveway, front door left open, warm porch light, empty street, cold blue pre-dawn sky, cinematic documentary, no people, no text",
      },
      {
        n: 2,
        seconds: 9,
        ko: "고속도로를 달리는 차 안, 뒷좌석에 접힌 담요와 아이 신발만 보인다.",
        en: "Inside a moving car at night on a long highway, folded blankets and a child's shoes on the back seat, dashboard glow, empty seats, handheld close shot, moody, no people, no text",
      },
      {
        n: 3,
        seconds: 9,
        ko: "숲 가장자리 야외 주차장에 버려진 차. 문은 열려 있고 열쇠는 꽂혀 있다.",
        en: "An abandoned family SUV in a gravel parking lot at the edge of a forest, doors open, keys still in the ignition, tall wet grass, overcast morning light, documentary reenactment, no people, no text",
      },
      {
        n: 4,
        seconds: 9,
        ko: "수색대의 손전등이 숲을 훑는다. 나뭇가지에 걸린 옷자락 하나.",
        en: "Search party flashlights sweeping through dense Australian bush at night, a piece of clothing caught on a branch in the foreground, fog, slow pan, cinematic realism, no visible faces, no text",
      },
      {
        n: 5,
        seconds: 10,
        ko: "아무도 없는 숲길, 안개 너머로 희미한 실루엣이 사라진다.",
        en: "Empty forest road at dawn, a faint human silhouette dissolving into fog in the distance, static wide shot, muted green and grey palette, unsettling calm, no text",
      },
    ],
    critique:
      "개요는 좋은데 숫자가 없어서 임팩트가 약합니다. '나흘', '차를 버린 주차장', '쫓아온다'는 말을 훅에 넣으세요. 교체안: '집도 차도 버리고 1,500km를 달려간 가족. 그들은 뭔가가 쫓아온다고만 말했다.' 이건 확인된 거리라 팩트체크와 충돌 없습니다.",
    factcheck:
      "2016년 ABC·시드니 모닝헤럴드 보도와 경찰 발표 기준으로 확인했습니다. 위키백과 제외. '가족 5명 실종', '차량 방치', '모두 생존 발견' 일치. 다만 '1,500km'는 이동 경로 합산 기준이라 '1,500km를 달려간'보다 '1,500km 떨어진 곳에서 발견된'이 안전합니다.",
    factNotes: [
      "위키백과 제외 · 2016년 ABC·SMH 보도, 경찰 발표 기준",
      "'5인 가족 실종 후 전원 생존 발견' 일치",
      "'차량 방치 · 열쇠 꽂힌 채' 일치",
      "이동 거리는 '1,500km 떨어진 곳'으로 표기",
    ],
  },
  {
    key: "valentich",
    summary: [
      "1978년 10월 21일, 스무 살 조종사 프레더릭 발렌티치가 경비행기를 몰고 호주 배스 해협 상공에 있었습니다.",
      "무전으로 '내 위에 큰 항공기가 있다', '저건 비행기가 아니다'라고 말한 직후, 통신이 끊깁니다.",
      "기체와 조종사는 수십 년이 지난 지금도 발견되지 않았습니다.",
    ],
    hook: "'저건 비행기가 아니다.' 그 한마디를 남기고, 비행기는 사라졌다.",
    altHooks: [
      "관제사가 들은 마지막 말은 '저건 비행기가 아닙니다'였다.",
      "20살 조종사와 경비행기, 47년째 발견되지 않았다.",
    ],
    narration:
      "1978년 10월 21일 저녁, 스무 살 조종사 프레더릭 발렌티치가 경비행기를 몰고 호주 배스 해협을 건너고 있었습니다. 그런데 관제사에게 이상한 말을 남깁니다. '내 위에 큰 항공기가 있다.' 관제사는 그런 항공기가 없다고 답했고, 잠시 뒤 그는 이렇게 말합니다. '저건 비행기가 아닙니다.' 그게 마지막 무전이었습니다. 레이더에서 사라진 뒤, 수색대가 바다를 뒤졌지만 기체도, 조종사도 나오지 않았습니다. 이후 수십 년 동안 목격담만 흘러나왔습니다. 같은 해, 그 바다 위에서 무슨 일이 있었던 걸까요.",
    scenes: [
      {
        n: 1,
        seconds: 8,
        ko: "1978년의 작은 비행장, 해 질 녘 경비행기 한 대에 오르는 젊은 조종사의 뒷모습.",
        en: "A young pilot climbing into a small Cessna at a rural airfield in 1978, sunset, seen from behind, propeller still, warm orange sky, 1970s film grain, documentary reenactment, no text",
      },
      {
        n: 2,
        seconds: 9,
        ko: "야간 조종석, 계기판 불빛만 켜진 어두운 화면. 창밖은 캄캄한 바다.",
        en: "Cockpit interior at night, instrument panel glowing green, dark sea outside the window, pilot's hand on the yoke, shallow depth of field, tense atmosphere, no face visible, no text",
      },
      {
        n: 3,
        seconds: 9,
        ko: "레이더 화면 위 작은 점 하나가 사라진다. 관제사의 손이 화면을 짚는다.",
        en: "Close-up of an old green radar screen, a single blip fading away, a controller's hand pointing at the glass, dim control room, 1978 technology, no text",
      },
      {
        n: 4,
        seconds: 9,
        ko: "새벽 바다 위 수색선의 불빛. 넓은 수면과 안개.",
        en: "A search vessel's lights on a vast dark sea before dawn, fog over the water, aerial wide shot, cold blue tones, loneliness, no text",
      },
      {
        n: 5,
        seconds: 10,
        ko: "텅 빈 활주로, 바람에 흔들리는 windsock. 화면에 '이거 진짤까?'를 얹는다.",
        en: "An empty rural runway at dusk, wind sock moving in the wind, long shadows, static wide shot, dust, ending frame for a mystery short, grainy film, no people, no text",
      },
    ],
    critique:
      "훅이 좋은데 '47년째'는 넣지 마세요. 숫자가 오히려 주의를 뺏습니다. 교체: '저건 비행기가 아니다. 그 한마디를 남기고, 비행기는 사라졌다.' 그리고 무전 음성은 실제 기록처럼 보이게 자막을 짧게 끊어 주세요.",
    factcheck:
      "1978년 당시 호주 ABC·The Age 보도와 교통안전국 기록 기준입니다. 위키백과 제외. '1978년 10월 21일', '배스 해협', '마지막 무전 내용' 일치. '저건 비행기가 아니다'는 당시 보도에 나온 표현 그대로 쓰면 됩니다.",
    factNotes: [
      "위키백과 제외 · 1978년 ABC·The Age 보도, 교통안전국 기록 기준",
      "'1978-10-21 배스 해협 · 경비행기 실종' 일치",
      "'저건 비행기가 아니다' 당시 보도 표현과 일치",
      "기체·조종사 미발견 확인",
    ],
  },
];

export function matchEpisode(topic: string): EpisodeContent | null {
  const t = topic.replace(/\s/g, "");
  if (/유바|차버리고|산으로간/.test(t)) return EPISODES[0];
  if (/트롬프|5인가족|하루아침/.test(t)) return EPISODES[1];
  if (/발렌티치|프레더릭|무전|조종사/.test(t)) return EPISODES[2];
  return null;
}

export { SHORTS_CHECKLIST };

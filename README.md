# 우여니 옥상 비서실 (Rooftop Agents)

융융이(총괄 실장)가 챗지피티·클로드·제미나이를 옥상에 불러 모아, 숏폼 안건 하나로 **3초 훅 → 45초 대본 → Astra 장면 프롬프트 5개**까지 한 판에 정리하는 모바일 PWA 프로토타입입니다.

- 위치: `/workspace/rooftop-agents`
- 스택: Next.js 15 (App Router) · TypeScript · Tailwind CSS 3.4 · Pretendard / JetBrains Mono 자가 호스팅
- 뷰포트 기준: 390×844 (모바일 퍼스트, `max-w-[430px]` 프레임)
- 상태 저장: `localStorage` (`rooftop-agents.v1`)
- 키가 없어도 규칙 기반 시뮬레이션으로 전부 동작하고, 키를 넣으면 실제 호출로 바꿀 수 있는 이음새를 `lib/providers.ts`에 두었습니다.

## 화면

| 탭 | 내용 |
| --- | --- |
| 옥상 | 융융 실장 배지, 실시간 접속 현황, 토큰 지킴이 카드(절약률·중복 호출 0%), 작업방 3개 + 새 작업방 |
| 작업방 | 안건 입력 → `옥상 집합 & 스파링 시작` → 5개 말풍선 핑퐁 → Astra 원스톱 패널(훅·나레이션·장면 5개·팩트체크 메모·복사 2종) |
| 기록 | 실행 기록, 절약 토큰, 복사 횟수, 기록 상세(패널 재열람·다시 돌리기) |
| 토큰 | 이번 달 절약률, 호출 모드(절약/전체), 워커별 사용량, 지킴이 규칙 |
| 설정 | OpenAI·Anthropic·Google 키 입력(로컬 저장), 기본 모드, PWA 설치 안내, 데이터 초기화 |

## 실행

```bash
cd /workspace/rooftop-agents
npm install
npm run dev        # http://localhost:3000
# 또는
npm run build && npm start
```

## 구조

```
app/                 layout, page(단일 셸), globals.css
components/          App(탭·라우팅) · Dashboard · RoomView · AstraPanel
                     RecordsTab · RecordView · TokensTab · SettingsTab · ui · icons
lib/
  data.ts            에이전트 4명, 기본 작업방 3개, 예시 안건
  content.ts         뒤적 실제 편(유바·트롬프·발렌티치) 큐레이션 + 커스텀 안건 생성기
  engine.ts          방 종류별 스파링 로그/패널 생성, 토큰 추정
  providers.ts       실제 LLM 연결용 엔드포인트·요청 형식 이음새
  store.tsx          localStorage 상태(방·기록·모드·키·복사 수)
  utils.ts           복사, 시간 표기, Astra 프롬프트 팩
public/              manifest.json, 아이콘 3종, 폰트 5종
```

### 시뮬레이션 범위

- 안건에 `유바`, `트롬프`, `발렌티치/조종사/무전` 키워드가 있으면 그 편의 훅·대본·장면 프롬프트를 사용하고, 그 외에는 입력 문장으로 커스텀 대본을 만듭니다.
- 토큰 수치는 글자 수 기반 **예상치**입니다. 실제 청구와 다를 수 있습니다.
- 기록 2건은 첫 실행 시 들어가는 **샘플**이며 `샘플` 칩으로 표시됩니다.
- 실제 LLM 호출, 결제, 로그인은 없습니다. 키는 브라우저에만 저장되고 서버로 보내지 않습니다.

### 실제 호출로 전환할 때

`buildRun()`이 돌려주는 `SparringRun` 형태만 유지하면 화면은 그대로 둘 수 있습니다. `lib/providers.ts`의 `PROVIDERS`에 정의된 엔드포인트·모델·요청 본문을 서버 라우트에서 호출하고, 응답을 `RunResult`로 매핑하면 됩니다. 브라우저에 저장한 키를 서버로 보내지 않으려면 서버 환경변수(`OPENAI_API_KEY` 등)를 쓰는 쪽이 안전합니다.

## 배포

| 항목 | 값 |
| --- | --- |
| GitHub | https://github.com/ellykimmain/rooftop-agents |
| 프로덕션 (모바일에서 바로 열기) | **https://rooftop-agents.vercel.app** |
| Vercel 프로젝트 | `ellykimmain-2107/rooftop-agents` (Next.js 기본 설정, 환경변수 없음) |

`main` 브랜치에 푸시하면 Vercel이 자동으로 프로덕션 배포합니다. 결제·로그인·서버 저장이 없는 정적 앱이라 별도 설정 없이 동작합니다.

## 검증 (2026-12-02)

- `npm run build` 성공 (Next 15.5.29, 타입체크 포함)
- 390×844 · DPR 2 캡처 11장, 콘솔 에러 0, 가로 오버플로 0
- 확인한 흐름: 스파링 실행 → 패널 생성 → 프롬프트/대본 복사 → 기록 저장·상세 → 토큰 모드 전환(전체 호출) → 병원방 패널 → 새 작업방 생성 → 새로고침 후 상태 유지
- 스크린샷: `downloads/rooftop_agents/01_dashboard.png` … `11_marketing_room.png`

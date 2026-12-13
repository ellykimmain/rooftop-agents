# 주인님 비서실 (MASTER'S AGENCY)

융융(총괄 디렉터)이 챗지피티·클로드·제미나이 크루를 불러 모아, 안건 하나로 **숏폼 대본·장면 프롬프트**, **제품 개선안**, **캠페인 문안**까지 한 번에 정리하는 모바일 PWA 프로토타입입니다.

- 위치: `/workspace/rooftop-agents`
- 스택: Next.js 15 (App Router) · TypeScript · Tailwind CSS 3.4 · Pretendard / JetBrains Mono 자가 호스팅
- 뷰포트 기준: 390×844 (모바일 퍼스트, `max-w-[430px]` 프레임)
- 상태 저장: `localStorage` (`rooftop-agents.v1`)
- 키가 없어도 규칙 기반 시뮬레이션으로 전부 동작하고, 키를 넣으면 실제 호출로 바꿀 수 있는 이음새를 `lib/providers.ts`에 두었습니다.

## 화면

| 탭 | 내용 |
| --- | --- |
| 본부 | 융융 디렉터 배지, 실시간 접속 현황, 토큰 가드 카드(절약률·중복 호출 0%), 작업방 3개(숏폼 제작실 · 제품 개발실 · 홍보 마케팅실) + 새 작업방 |
| 작업방 | 안건 입력 → `크루 회의 시작` → 말풍선 핑퐁 → 결과 패널(훅·대본·장면 프롬프트 또는 진단·스크립트·체크리스트) |
| 기록 | 실행 기록, 절약 토큰, 복사 횟수, 기록 상세(패널 재열람·다시 돌리기) |
| 토큰 | 이번 달 절약률, 호출 모드(절약/전체), 워커별 사용량, 가드 규칙 |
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
  content.ts         예시 안건 3건(라우팅·온보딩·자동화) 큐레이션 + 일반 안건 생성기
  engine.ts          방 종류별 회의록/패널 생성, 토큰 추정
  providers.ts       실제 LLM 연결용 엔드포인트·요청 형식 이음새
  store.tsx          localStorage 상태(방·기록·모드·키·복사 수)
  utils.ts           복사, 시간 표기, Astra 프롬프트 팩
public/              manifest.json, 아이콘 3종, 폰트 5종
```

### 시뮬레이션 범위

- 안건에 `라우팅`, `온보딩/이탈률`, `자동화/파이프라인` 키워드가 있으면 준비된 예시 패널을 사용하고, 그 외에는 입력 문장으로 일반 대본을 만듭니다.
- 토큰 수치는 글자 수 기반 **예상치**입니다. 실제 청구와 다를 수 있습니다.
- 기록 4건은 첫 실행 시 들어가는 **샘플**이며 `샘플` 칩으로 표시됩니다.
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
- 확인한 흐름: 크루 회의 실행 → 패널 생성 → 프롬프트/대본 복사 → 기록 저장·상세 → 토큰 모드 전환(전체 호출) → 제품 개발실 패널 → 새 작업방 생성 → 새로고침 후 상태 유지
- 스크린샷: `downloads/rooftop_agents/01_dashboard.png` … `11_marketing_room.png`

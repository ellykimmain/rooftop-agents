"use client";

import React, { useState } from "react";
import { AGENTS } from "@/lib/data";
import { useApp } from "@/lib/store";
import { canCallLive, connectedProviders } from "@/lib/providers";
import type { AgentId } from "@/lib/types";
import { KeyIcon, ShieldIcon, TrashIcon } from "./icons";
import { useToast } from "./Toast";
import { Chip, Sheet, Toggle } from "./ui";

const KEY_META: { id: AgentId; field: "openai" | "anthropic" | "google"; placeholder: string }[] = [
  { id: "gpt", field: "openai", placeholder: "sk-..." },
  { id: "claude", field: "anthropic", placeholder: "sk-ant-..." },
  { id: "gemini", field: "google", placeholder: "AIza..." },
];

export default function SettingsTab() {
  const { keys, saveKeys, mode, setMode, resetData } = useApp();
  const { notify } = useToast();
  const [draft, setDraft] = useState({ ...keys });
  const [confirmOpen, setConfirmOpen] = useState(false);
  const live = canCallLive(keys);
  const linked = connectedProviders(keys).length;

  function save(field: "openai" | "anthropic" | "google") {
    saveKeys({ ...keys, [field]: draft[field].trim() });
    notify(draft[field].trim() ? "키를 이 기기에만 저장했어" : "키를 지웠어");
  }

  return (
    <div className="roof-sky min-h-screen px-5 pb-8 pt-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[10px] font-semibold tracking-[0.22em] text-lamp/70">CONTROL ROOM</div>
          <h1 className="mt-1.5 text-[21px] font-bold tracking-tight">설정</h1>
          <p className="mt-1 text-[11.5px] text-muted">키를 넣으면 진짜로 일합니다.</p>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-[14px] border border-line bg-surface text-muted">
          <KeyIcon size={18} />
        </span>
      </div>

      <section className="mt-4 rounded-xl2 border border-line bg-surface p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[12.5px] font-semibold">API 연결</h2>
          <Chip tone={linked ? "good" : "muted"}>{linked}/3 연결</Chip>
        </div>
        <p className="mt-1 text-[9.5px] leading-relaxed text-faint">
          키가 없으면 규칙 기반 시뮬레이션으로 돌아갑니다. 키는 서버가 아니라 이 브라우저에만 저장돼요.
        </p>
        <div className={`mt-2 flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[9.5px] ${live ? "border-good/25 bg-good/[0.06] text-good" : "border-line bg-white/[0.02] text-faint"}`}>
          <ShieldIcon size={10} />
          {live ? "실제 호출로 전환할 준비가 됐어요 · 아직 시뮬레이션 출력" : "시뮬레이션 모드 · 키를 넣으면 실제 호출로 전환"}
        </div>

        <div className="mt-3 space-y-3">
          {KEY_META.map(({ id, field, placeholder }) => {
            const a = AGENTS[id];
            const connected = Boolean(keys[field]);
            return (
              <div key={field}>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: a.color }} />
                    <span className="text-[11px] font-medium">{a.name}</span>
                    <span className="text-[9px] text-faint">{a.model}</span>
                  </span>
                  <span className={`text-[9px] font-medium ${connected ? "text-good" : "text-faint"}`}>
                    {connected ? "연결됨" : "미연결"}
                  </span>
                </div>
                <div className="mt-1.5 flex gap-1.5">
                  <input
                    type="password"
                    value={draft[field]}
                    onChange={(e) => setDraft((d) => ({ ...d, [field]: e.target.value }))}
                    placeholder={placeholder}
                    autoComplete="off"
                    spellCheck={false}
                    aria-label={`${a.name} API 키`}
                    className="h-9 min-w-0 flex-1 rounded-lg border border-line bg-black/25 px-2.5 font-mono text-[11px] text-cream outline-none placeholder:text-faint/60 focus:border-lamp/40"
                  />
                  <button
                    onClick={() => save(field)}
                    className="shrink-0 rounded-lg border border-line bg-white/[0.04] px-3 text-[10.5px] font-medium text-muted active:bg-white/[0.08]"
                  >
                    저장
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-3 rounded-xl2 border border-line bg-surface p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[12.5px] font-semibold">기본 호출 모드</h2>
            <p className="mt-0.5 text-[9.5px] text-faint">토큰 절약을 기본으로 켜둡니다</p>
          </div>
          <Toggle on={mode === "save"} onChange={(v) => setMode(v ? "save" : "full")} label="기본 토큰 절약" />
        </div>
      </section>

      <section className="mt-3 rounded-xl2 border border-line bg-surface p-4">
        <h2 className="text-[12.5px] font-semibold">앱에 설치</h2>
        <ol className="mt-2 space-y-1.5 text-[10.5px] leading-relaxed text-muted">
          <li>
            <span className="mr-1 text-lamp">1.</span>브라우저 메뉴에서 <span className="text-cream">홈 화면에 추가</span>
          </li>
          <li>
            <span className="mr-1 text-lamp">2.</span>아이콘을 누르면 주소창 없이 열립니다
          </li>
          <li>
            <span className="mr-1 text-lamp">3.</span>기록·설정은 이 기기에 저장됩니다
          </li>
        </ol>
        <div className="mt-2.5 flex items-center gap-1.5 text-[9px] text-faint">
          <ShieldIcon size={10} />
          PWA · 버전 0.1.0 · 오프라인 캐시 없음
        </div>
      </section>

      <section className="mt-3 rounded-xl2 border border-line bg-surface p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[12.5px] font-semibold">데이터 비우기</h2>
            <p className="mt-0.5 text-[9.5px] text-faint">기록·커스텀 방·키를 모두 지웁니다</p>
          </div>
          <button
            onClick={() => setConfirmOpen(true)}
            className="inline-flex items-center gap-1 rounded-lg border border-bad/30 bg-bad/10 px-2.5 py-1.5 text-[10px] font-medium text-bad"
          >
            <TrashIcon size={11} />
            초기화
          </button>
        </div>
      </section>

      <p className="mt-4 px-1 text-center text-[9px] leading-relaxed text-faint/70">
        우여니 에이전시는 프로토타입입니다. 실제 LLM 응답과 요금 청구는 연결한 키의 제공자 정책을 따릅니다.
      </p>

      <Sheet
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="정말 다 지울까?"
        subtitle="기록, 만든 작업방, 저장한 키가 이 기기에서 사라집니다."
      >
        <div className="space-y-2 pb-1">
          <button
            onClick={() => {
              resetData();
              setDraft({ openai: "", anthropic: "", google: "" });
              setConfirmOpen(false);
              notify("데이터를 비웠어");
            }}
            className="w-full rounded-xl border border-bad/35 bg-bad/10 py-3 text-[12px] font-semibold text-bad"
          >
            모두 지우기
          </button>
          <button
            onClick={() => setConfirmOpen(false)}
            className="w-full rounded-xl border border-line py-3 text-[12px] font-medium text-muted"
          >
            취소
          </button>
        </div>
      </Sheet>
    </div>
  );
}

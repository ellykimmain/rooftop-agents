"use client";

import React from "react";
import { AGENTS } from "@/lib/data";
import { useApp } from "@/lib/store";
import { formatNumber } from "@/lib/utils";
import { BoltIcon, CheckIcon, ShieldIcon, SparkIcon } from "./icons";
import { Chip, Toggle } from "./ui";

const RULES = [
  { title: "개요는 GPT 1회만", desc: "같은 안건을 다시 요약하지 않습니다." },
  { title: "훅 확정 전엔 대본 금지", desc: "클로드 낭독 대본은 훅이 정해진 뒤 1회만." },
  { title: "팩트체크는 선택 호출", desc: "수치·고유명사가 있을 때만 제미나이를 부릅니다." },
];

export default function TokensTab() {
  const { sessions, mode, setMode } = useApp();

  const used = sessions.reduce((a, s) => a + s.tokens.total, 0);
  const baseline = sessions.reduce((a, s) => a + s.tokens.baseline, 0);
  const saved = Math.max(0, baseline - used);
  const pct = baseline ? Math.round((saved / baseline) * 100) : 0;

  const byAgent = {
    gpt: sessions.reduce((a, s) => a + s.tokens.gpt, 0),
    claude: sessions.reduce((a, s) => a + s.tokens.claude, 0),
    gemini: sessions.reduce((a, s) => a + s.tokens.gemini, 0),
  };
  const maxAgent = Math.max(byAgent.gpt, byAgent.claude, byAgent.gemini, 1);
  const calls = { gpt: sessions.length, claude: sessions.length * 2, gemini: sessions.length };

  return (
    <div className="roof-sky min-h-screen px-5 pb-8 pt-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[10px] font-semibold tracking-[0.22em] text-lamp/70">TOKEN KEEPER</div>
          <h1 className="mt-1.5 text-[21px] font-bold tracking-tight">토큰 지킴이</h1>
          <p className="mt-1 text-[11.5px] text-muted">필요한 애만, 필요한 만큼만 부른다.</p>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-[14px] border border-lamp/30 bg-lamp/10 text-lamp">
          <ShieldIcon size={18} />
        </span>
      </div>

      <div className="relative mt-4 overflow-hidden rounded-xl2 border border-lamp/25 bg-[linear-gradient(155deg,#241E12,#141C29_70%)] p-4">
        <div className="pointer-events-none absolute -right-10 -top-14 h-36 w-36 rounded-full bg-lamp/10 blur-2xl" />
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-cream">
            <BoltIcon size={13} className="text-lamp" />
            이번 달 절약
          </span>
          <Chip tone="good">{mode === "save" ? "절약 모드 ON" : "전체 호출 중"}</Chip>
        </div>
        <div className="mt-3 flex items-end gap-2">
          <span className="text-[38px] font-bold leading-none tracking-[-0.04em]">{pct}</span>
          <span className="pb-1 text-[14px] font-semibold text-cream/80">%</span>
          <span className="pb-1.5 text-[10.5px] text-muted">{formatNumber(saved)} 토큰 아낌</span>
        </div>
        <div className="mt-3 h-[6px] overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-lamp/60 to-lamp" style={{ width: `${Math.max(pct, 6)}%` }} />
        </div>
        <div className="mt-2 flex justify-between text-[9.5px] text-faint">
          <span>사용 {formatNumber(used)}</span>
          <span>전체 호출이면 {formatNumber(baseline)}</span>
        </div>
      </div>

      {/* mode */}
      <div className="mt-4 overflow-hidden rounded-xl2 border border-line bg-surface">
        <div className="flex items-center justify-between px-4 pt-3.5">
          <div>
            <div className="text-[12.5px] font-semibold">호출 모드</div>
            <div className="mt-0.5 text-[10px] text-faint">실행할 때마다 이 모드로 돌아갑니다</div>
          </div>
          <Toggle on={mode === "save"} onChange={(v) => setMode(v ? "save" : "full")} label="토큰 절약 모드" />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 px-3 pb-3">
          <button
            onClick={() => setMode("save")}
            className={`rounded-xl border p-2.5 text-left ${
              mode === "save" ? "border-lamp/40 bg-lamp/[0.08]" : "border-line bg-white/[0.02]"
            }`}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-lamp">
              <SparkIcon size={11} />
              토큰 절약
            </div>
            <ul className="mt-1.5 space-y-0.5 text-[9.5px] leading-relaxed text-muted">
              <li>GPT 1회 · Claude 1~2회</li>
              <li>Gemini 필요할 때만</li>
              <li>한 판 ≈ 4,000 토큰</li>
            </ul>
          </button>
          <button
            onClick={() => setMode("full")}
            className={`rounded-xl border p-2.5 text-left ${
              mode === "full" ? "border-warn/40 bg-warn/[0.07]" : "border-line bg-white/[0.02]"
            }`}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-warn">전체 호출</div>
            <ul className="mt-1.5 space-y-0.5 text-[9.5px] leading-relaxed text-muted">
              <li>3명 × 3단계 전부 호출</li>
              <li>교차 검증 최대치</li>
              <li>한 판 ≈ 8,000 토큰</li>
            </ul>
          </button>
        </div>
      </div>

      {/* per agent */}
      <div className="mt-4 rounded-xl2 border border-line bg-surface p-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-[12.5px] font-semibold">워커별 사용량</h2>
          <span className="text-[9.5px] text-faint">최근 {sessions.length}판 · 예상치</span>
        </div>
        <div className="mt-3 space-y-2.5">
          {(["gpt", "claude", "gemini"] as const).map((id) => {
            const a = AGENTS[id];
            const v = byAgent[id];
            return (
              <div key={id}>
                <div className="flex items-center justify-between text-[10.5px]">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: a.color }} />
                    <span className="font-medium text-cream/90">{a.name}</span>
                    <span className="text-[9px] text-faint">{a.model}</span>
                  </span>
                  <span className="tabular-nums text-muted">
                    {formatNumber(v)} <span className="text-faint">· {calls[id]}회</span>
                  </span>
                </div>
                <div className="mt-1 h-[5px] overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${Math.max((v / maxAgent) * 100, 4)}%`, background: `${a.color}CC` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* rules */}
      <div className="mt-4 rounded-xl2 border border-line bg-surface p-4">
        <h2 className="text-[12.5px] font-semibold">지킴이 규칙</h2>
        <div className="mt-2.5 space-y-2">
          {RULES.map((r) => (
            <div key={r.title} className="flex items-start gap-2">
              <span className="mt-[1px] grid h-4 w-4 shrink-0 place-items-center rounded-full border border-good/35 bg-good/10 text-good">
                <CheckIcon size={9} strokeWidth={2.6} />
              </span>
              <div>
                <div className="text-[11px] font-medium text-cream/90">{r.title}</div>
                <div className="text-[9.5px] leading-relaxed text-faint">{r.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 text-center text-[9.5px] leading-relaxed text-faint/70">
        실제 API 연결 전에는 글자 수 기준 예상치입니다.
        <br />
        키를 넣으면 제공자 응답의 실제 토큰으로 집계됩니다.
      </p>
    </div>
  );
}

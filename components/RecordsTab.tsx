"use client";

import React from "react";
import { useApp } from "@/lib/store";
import { useHydrated } from "@/lib/useHydrated";
import type { RunResult } from "@/lib/types";
import { formatNumber, relativeTime } from "@/lib/utils";
import { ChevronRight, CrownIcon, HistoryIcon, SparkIcon } from "./icons";
import { Chip } from "./ui";

export default function RecordsTab({ onOpen }: { onOpen: (id: string) => void }) {
  const { sessions, copied } = useApp();
  const hydrated = useHydrated();
  const saved = sessions.reduce((a, s) => a + (s.tokens.baseline - s.tokens.total), 0);

  return (
    <div className="roof-sky min-h-screen px-5 pb-8 pt-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[10px] font-semibold tracking-[0.22em] text-lamp/70">ARCHIVE</div>
          <h1 className="mt-1.5 text-[21px] font-bold tracking-tight">회의 기록</h1>
          <p className="mt-1 text-[11.5px] text-muted">회의에서 끝난 안건은 여기 남아 있어.</p>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-[14px] border border-line bg-surface text-muted">
          <HistoryIcon size={18} />
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <Stat label="실행" value={`${sessions.length}회`} />
        <Stat label="절약 토큰" value={formatNumber(saved)} tone />
        <Stat label="복사" value={`${copied}회`} />
      </div>

      <div className="mt-4 space-y-2">
        {sessions.length === 0 ? (
          <div className="rounded-xl2 border border-dashed border-line-strong px-4 py-10 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-line bg-surface text-lamp">
              <CrownIcon size={20} />
            </div>
            <p className="mt-3 text-[12px] text-muted">아직 기록이 없어.</p>
            <p className="mt-1 text-[10.5px] text-faint">크루 회의를 한 번 돌리면 여기에 쌓여.</p>
          </div>
        ) : (
          sessions.map((s) => (
            <RecordCard key={s.id} session={s} hydrated={hydrated} onClick={() => onOpen(s.id)} />
          ))
        )}
      </div>

      <p className="mt-5 text-center text-[9.5px] text-faint/70">
        기록은 이 기기에만 저장됩니다 · 최대 30개
      </p>
    </div>
  );
}

function Stat({ label, value, tone = false }: { label: string; value: string; tone?: boolean }) {
  return (
    <div className="rounded-xl border border-line bg-surface/80 px-3 py-2.5">
      <div className="text-[9.5px] text-faint">{label}</div>
      <div className={`mt-1 text-[14px] font-bold tabular-nums ${tone ? "text-lamp" : "text-cream"}`}>{value}</div>
    </div>
  );
}

function RecordCard({
  session,
  hydrated,
  onClick,
}: {
  session: RunResult;
  hydrated: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-start gap-3 rounded-xl2 border border-line bg-surface/90 p-3.5 text-left active:scale-[0.995]"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[13px] border border-white/10 bg-[linear-gradient(160deg,#2A2115,#1A2230)] text-[17px]">
        {session.roomEmoji}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5">
          <span className="truncate text-[10.5px] text-muted">{session.roomName}</span>
          <span className="text-[8.5px] text-faint">{hydrated ? relativeTime(session.createdAt) : ""}</span>
          {session.sample ? <Chip tone="muted" className="ml-auto">샘플</Chip> : null}
        </span>
        <span className="mt-0.5 line-clamp-1 block text-[12.5px] font-semibold text-cream">{session.topic}</span>
        <span className="mt-1 line-clamp-2 block text-[10.5px] leading-relaxed text-muted">{session.hook}</span>
        <span className="mt-1.5 flex items-center gap-1.5 text-[9px] text-faint">
          <SparkIcon size={9} className="text-lamp/70" />
          {formatNumber(session.tokens.total)} 토큰
          <span className="text-white/15">·</span>
          {session.tokens.savedPct}% 절약
          <span className="text-white/15">·</span>
          {session.scenes.length ? `장면 ${session.scenes.length}개` : `체크 ${session.checklist.length}개`}
        </span>
      </span>
      <ChevronRight size={15} className="mt-3 shrink-0 text-faint" />
    </button>
  );
}

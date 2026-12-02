"use client";

import React, { useState } from "react";
import { AGENTS } from "@/lib/data";
import type { RunResult } from "@/lib/types";
import { formatNumber, relativeTime } from "@/lib/utils";
import { useHydrated } from "@/lib/useHydrated";
import AstraPanel from "./AstraPanel";
import { BoltIcon, ChevronDown, ChevronLeft, PlayIcon } from "./icons";
import { AgentAvatar, Chip } from "./ui";

export default function RecordView({
  session,
  onBack,
  onRerun,
}: {
  session: RunResult;
  onBack: () => void;
  onRerun: () => void;
}) {
  const [logOpen, setLogOpen] = useState(false);
  const hydrated = useHydrated();

  return (
    <div className="min-h-screen pb-10">
      <header className="sticky top-0 z-30 border-b border-line bg-[#0A0E15]">
        <div className="flex h-[54px] items-center gap-2 px-3">
          <button onClick={onBack} aria-label="뒤로" className="grid h-9 w-9 place-items-center rounded-full text-muted">
            <ChevronLeft size={20} />
          </button>
          <span className="grid h-8 w-8 place-items-center rounded-[10px] border border-line bg-surface text-[15px]">
            {session.roomEmoji}
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-[13.5px] font-semibold leading-tight">기록 · {session.roomName}</h1>
            <p className="text-[9.5px] text-faint">{hydrated ? relativeTime(session.createdAt) : ""}</p>
          </div>
          <button
            onClick={onRerun}
            className="inline-flex items-center gap-1 rounded-full border border-lamp/30 bg-lamp/10 px-2.5 py-[5px] text-[9.5px] font-semibold text-lamp"
          >
            <PlayIcon size={9} />
            다시 돌리기
          </button>
        </div>
      </header>

      <div className="px-5 pt-4">
        <div className="rounded-xl2 border border-line bg-surface p-3.5">
          <div className="text-[9.5px] font-semibold tracking-[0.16em] text-lamp/80">안건</div>
          <p className="mt-1.5 text-[13px] font-semibold leading-relaxed">{session.topic}</p>
          <div className="mt-2 flex items-center gap-1.5 text-[9.5px] text-faint">
            <BoltIcon size={10} className="text-lamp/70" />
            {formatNumber(session.tokens.total)} 토큰 · {session.tokens.savedPct}% 절약
            {session.sample ? <Chip tone="muted" className="ml-auto">샘플 기록</Chip> : null}
          </div>
        </div>

        {session.messages?.length ? (
          <div className="mt-3">
            <button
              onClick={() => setLogOpen((v) => !v)}
              className="flex w-full items-center justify-between rounded-xl border border-line bg-white/[0.02] px-3 py-2.5"
            >
              <span className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                스파링 로그 <span className="text-faint">{session.messages.length}개</span>
              </span>
              <ChevronDown size={14} className={`text-faint transition-transform ${logOpen ? "" : "-rotate-90"}`} />
            </button>
            {logOpen ? (
              <div className="mt-2.5 space-y-2.5">
                {session.messages.map((m) => {
                  const a = AGENTS[m.agent];
                  return (
                    <div key={m.id} className="flex gap-2.5">
                      <AgentAvatar agent={m.agent} size={28} />
                      <div className="min-w-0 flex-1 rounded-2xl rounded-tl-[6px] border border-line agent-bubble px-3 py-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-semibold" style={{ color: a.color }}>
                            {a.name}
                          </span>
                          {m.tag ? <span className="text-[8.5px] text-faint">{m.tag}</span> : null}
                        </div>
                        <p className="mt-0.5 whitespace-pre-line text-[11px] leading-[1.65] text-cream/80">{m.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
        ) : null}

        <AstraPanel result={session} compact />
      </div>
    </div>
  );
}

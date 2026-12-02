"use client";

import React from "react";
import { AGENTS } from "@/lib/data";
import { useApp } from "@/lib/store";
import { useHydrated } from "@/lib/useHydrated";
import type { Room } from "@/lib/types";
import { formatNumber, relativeTime, todayLabel } from "@/lib/utils";
import {
  BoltIcon,
  ChevronRight,
  CrownIcon,
  PlusIcon,
  ShieldIcon,
} from "./icons";
import { AgentDot } from "./ui";

const ROOM_TINT: Record<string, string> = {
  shorts: "linear-gradient(160deg,#2A2115,#1A2230)",
  marketing: "linear-gradient(160deg,#12251F,#17202C)",
  money: "linear-gradient(160deg,#1B2338,#171F2B)",
  custom: "linear-gradient(160deg,#262033,#171F2B)",
};

export default function Dashboard({
  onOpenRoom,
  onNewRoom,
}: {
  onOpenRoom: (id: string) => void;
  onNewRoom: () => void;
}) {
  const { rooms, sessions } = useApp();
  const hydrated = useHydrated();

  const totalSaved = sessions.reduce((acc, s) => acc + (s.tokens.baseline - s.tokens.total), 0);
  const totalBaseline = sessions.reduce((acc, s) => acc + s.tokens.baseline, 0);
  const savedPct = totalBaseline ? Math.round((totalSaved / totalBaseline) * 100) : 0;
  const blocked = sessions.filter((s) => s.mode === "save").length * 3;

  const running = new Set<string>(["yoon"]);

  return (
    <div className="roof-sky relative min-h-screen">
      <div className="stars pointer-events-none absolute inset-x-0 top-0 h-44" />
      <div className="relative px-5 pb-6 pt-4">
        {/* header */}
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.22em] text-lamp/70">
              UYOUNI AGENCY
              <span className="h-[3px] w-[3px] rounded-full bg-lamp/50" />
              <span className="tracking-[0.12em] text-faint">SEOUL</span>
            </div>
            <h1 className="mt-1.5 text-[23px] font-bold leading-[1.25] tracking-[-0.02em]">
              우여니 에이전시
            </h1>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full border border-lamp/35 bg-lamp/10 px-2 py-[4px] text-[10.5px] font-semibold text-lamp">
                <CrownIcon size={11} strokeWidth={2} />
                융융 디렉터
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-good/25 bg-good/10 px-2 py-[4px] text-[10.5px] font-medium text-good">
                <span className="h-1.5 w-1.5 animate-glow rounded-full bg-good" />
                지휘 중
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="grid h-11 w-11 place-items-center rounded-[15px] border border-lamp/30 bg-lamp/10 text-lamp shadow-lamp">
              <CrownIcon size={21} strokeWidth={1.6} />
            </div>
            <span className="text-[10px] text-faint">{hydrated ? todayLabel() : ""}</span>
          </div>
        </div>

        {/* connection bar */}
        <div className="mt-5 grid grid-cols-4 gap-1.5 rounded-2xl border border-line bg-surface/80 p-2.5 backdrop-blur">
          {(["yoon", "gpt", "claude", "gemini"] as const).map((id) => {
            const a = AGENTS[id];
            const on = running.has(id);
            return (
              <div key={id} className="flex flex-col items-center gap-1 rounded-xl px-1 py-1.5">
                <div className="flex items-center gap-1.5">
                  <span
                    className={on ? "animate-glow" : ""}
                    style={{ color: a.color, fontSize: 10, lineHeight: 1 }}
                  >
                    <AgentDot agent={id} size={6} />
                  </span>
                  <span className="text-[10.5px] font-medium text-cream">{a.name}</span>
                </div>
                <span className={on ? "text-[9.5px] font-medium text-good" : "text-[9.5px] text-faint"}>
                  {on ? "지휘중" : "대기"}
                </span>
              </div>
            );
          })}
        </div>

        {/* token keeper */}
        <div className="relative mt-3 overflow-hidden rounded-xl2 border border-lamp/25 bg-[linear-gradient(155deg,#241E12_0%,#181F2C_55%,#141C29_100%)] p-4">
          <div className="pointer-events-none absolute -right-10 -top-16 h-36 w-36 rounded-full bg-lamp/10 blur-2xl" />
          <div className="relative flex items-start justify-between">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-[11px] border border-lamp/30 bg-lamp/15 text-lamp">
                <BoltIcon size={15} strokeWidth={2} />
              </span>
              <div>
                <div className="text-[13px] font-semibold text-cream">토큰 가드</div>
                <div className="text-[10px] text-faint">필요한 AI만 골라 부릅니다</div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-good/30 bg-good/10 px-2 py-[4px] text-[10px] font-semibold text-good">
              <ShieldIcon size={10} strokeWidth={2} />
              절약 가동 중
            </span>
          </div>

          <div className="relative mt-3.5 flex items-end justify-between">
            <div className="flex items-baseline gap-1">
              <span className="text-[30px] font-bold leading-none tracking-[-0.03em] text-cream">
                {savedPct}
              </span>
              <span className="text-[13px] font-semibold text-cream/80">%</span>
              <span className="ml-1 text-[10.5px] text-muted">전체 호출 대비 절약</span>
            </div>
            <div className="text-right">
              <div className="text-[11.5px] font-semibold text-lamp">{formatNumber(totalSaved)} 토큰</div>
              <div className="text-[9.5px] text-faint">중복 호출 0% · 차단 {blocked}회</div>
            </div>
          </div>

          <div className="relative mt-2.5 h-[5px] overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-lamp/70 to-lamp"
              style={{ width: `${Math.max(savedPct, 8)}%` }}
            />
          </div>
        </div>

        {/* rooms */}
        <div className="mt-5 flex items-baseline justify-between">
          <h2 className="text-[13px] font-semibold">작업방</h2>
          <span className="text-[10.5px] text-faint">{rooms.length}개 · 밤 8시 업로드</span>
        </div>

        <div className="mt-2 space-y-2">
          {rooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              lastLabel={hydrated ? lastRunLabel(sessions, room.id) : "불러오는 중"}
              onClick={() => onOpenRoom(room.id)}
            />
          ))}

          <button
            onClick={onNewRoom}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl2 border border-dashed border-line-strong bg-white/[0.015] py-3 text-[12px] font-medium text-muted active:scale-[0.995]"
          >
            <PlusIcon size={14} />
            새 작업방 만들기
          </button>
        </div>

        <p className="mt-4 text-center text-[10px] leading-relaxed text-faint/80">
          키가 없으면 시뮬레이션으로, 키를 넣으면 실제 호출로 돌아갑니다.
        </p>
      </div>
    </div>
  );
}

function lastRunLabel(sessions: ReturnType<typeof useApp>["sessions"], roomId: string) {
  const found = sessions.find((s) => s.roomId === roomId);
  if (!found) return "아직 실행 전";
  return `최근 ${relativeTime(found.createdAt)}`;
}

function RoomCard({
  room,
  lastLabel,
  onClick,
}: {
  room: Room;
  lastLabel: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-xl2 border p-3.5 text-left transition-transform active:scale-[0.995] ${
        room.featured ? "border-lamp/25 bg-[linear-gradient(150deg,#1D1B15,#141C29_60%)]" : "border-line bg-surface/90"
      }`}
    >
      {room.featured ? (
        <span className="pointer-events-none absolute -right-8 -top-10 h-24 w-24 rounded-full bg-lamp/10 blur-2xl" />
      ) : null}
      <span
        className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] border border-white/10 text-[19px]"
        style={{ background: ROOM_TINT[room.kind] ?? ROOM_TINT.custom }}
      >
        {room.emoji}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5">
          <span className="truncate text-[14px] font-semibold tracking-tight">{room.name}</span>
          {room.featured ? (
            <span className="shrink-0 rounded-full bg-lamp/15 px-1.5 py-[2px] text-[9px] font-semibold text-lamp">
              핵심
            </span>
          ) : null}
        </span>
        <span className="mt-0.5 block truncate text-[11px] text-muted">{room.tagline}</span>
        <span className="mt-1.5 flex items-center gap-1.5 text-[9.5px] text-faint">
          <span className="flex items-center gap-[3px]">
            {room.members
              .filter((m) => m !== "yoon")
              .map((m) => (
                <AgentDot key={m} agent={m} size={5} />
              ))}
          </span>
          <span>{room.members.length}명 대기</span>
          <span className="text-white/15">|</span>
          <span>{lastLabel}</span>
        </span>
      </span>
      <ChevronRight size={16} className="shrink-0 text-faint transition-transform group-active:translate-x-0.5" />
    </button>
  );
}

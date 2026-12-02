"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AGENTS, PRESETS } from "@/lib/data";
import { buildRun } from "@/lib/engine";
import { useApp } from "@/lib/store";
import type { Room, RunMessage, RunResult } from "@/lib/types";
import { cn, formatNumber } from "@/lib/utils";
import AstraPanel from "./AstraPanel";
import {
  BoltIcon,
  ChevronLeft,
  ChevronDown,
  PlayIcon,
  SparkIcon,
  UsersIcon,
} from "./icons";
import { AgentAvatar, Chip } from "./ui";

const ROOM_PLACEHOLDER: Record<string, string> = {
  shorts: "멀쩡한 차 버리고 영하 10도 산으로 간 5명 미스터리 실화",
  marketing: "병원 상담에서 가격을 언제 꺼내야 할까",
  money: "12월 서울 소상공인 지원금 공고 3건 정리",
  custom: "오늘 이 방에서 다룰 안건을 적어줘",
};

const ROOM_META: Record<string, string[]> = {
  shorts: ["뒤적 숏폼", "45초", "1.2배속", "훅 자막 상단"],
  marketing: ["상담 스크립트", "가격 방향성", "문 앞 3초"],
  money: ["스레드 훅", "공고 원문", "마감 우선"],
  custom: ["커스텀 안건"],
};

const LOG_HINT: Record<string, string> = {
  shorts: "지피티 개요 → 클로드 훅 → 제미나이 팩트체크 → 융융이 정리",
  marketing: "지피티 심리 → 클로드 상담 문장 → 융융이 정리",
  money: "지피티 공고 → 클로드 스레드 훅 → 제미나이 원문 대조",
  custom: "융융이가 부른 워커들이 순서대로 의견을 냅니다",
};

const SHORT_NAME: Record<string, string> = { gpt: "GPT", claude: "Claude", gemini: "Gemini" };

export default function RoomView({
  room,
  onBack,
  initialTopic,
}: {
  room: Room;
  onBack: () => void;
  initialTopic?: string;
}) {
  const { mode, setMode, addSession } = useApp();
  const [topic, setTopic] = useState(
    initialTopic ?? (room.kind === "custom" ? "" : ROOM_PLACEHOLDER[room.kind] ?? ""),
  );
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const [visible, setVisible] = useState(0);
  const [result, setResult] = useState<RunResult | null>(null);
  const [logOpen, setLogOpen] = useState(true);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setTopic(initialTopic ?? (room.kind === "custom" ? "" : ROOM_PLACEHOLDER[room.kind] ?? ""));
    setPhase("idle");
    setVisible(0);
    setResult(null);
    setLogOpen(true);
  }, [room.id, room.kind, initialTopic]);

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  const finish = useCallback(
    (run: RunResult) => {
      setPhase("done");
      setResult(run);
      addSession(run);
    },
    [addSession],
  );

  const start = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    const built = buildRun(topic, room, mode);
    const messages = built.messages;
    const session: RunResult = {
      ...built.result,
      id: `run-${Date.now()}`,
      roomId: room.id,
      roomName: room.name,
      roomEmoji: room.emoji,
      createdAt: Date.now(),
    };
    setResult(null);
    setVisible(0);
    setPhase("running");
    setLogOpen(true);
    window.setTimeout(() => {
      document.getElementById("sparring-log")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);

    let count = 0;
    timer.current = setInterval(() => {
      count += 1;
      setVisible(count);
      if (count >= messages.length) {
        if (timer.current) clearInterval(timer.current);
        timer.current = null;
        window.setTimeout(() => finish(session), 450);
      }
    }, 780);
  }, [topic, room, mode, finish]);

  const messages: RunMessage[] = result?.messages ?? buildRun(topic, room, mode).messages;
  const shown = phase === "idle" ? [] : phase === "done" ? messages : messages.slice(0, visible);
  const runningAgent = phase === "running" && visible < messages.length ? messages[visible].agent : null;

  return (
    <div className="relative min-h-screen pb-10">
      <header className="sticky top-0 z-30 border-b border-line bg-[#0A0E15]">
        <div className="flex h-[54px] items-center gap-2 px-3">
          <button
            onClick={onBack}
            aria-label="뒤로"
            className="grid h-9 w-9 place-items-center rounded-full text-muted active:bg-white/5"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="grid h-8 w-8 place-items-center rounded-[10px] border border-line bg-surface text-[15px]">
            {room.emoji}
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-[13.5px] font-semibold leading-tight">{room.name}</h1>
            <p className="text-[9.5px] text-faint">
              융융이 + 워커 {room.members.filter((m) => m !== "yoon").length}명
            </p>
          </div>
          <button
            onClick={() => setMode(mode === "save" ? "full" : "save")}
            aria-label="토큰 모드 전환"
            className={cn(
              "inline-flex items-center gap-1 rounded-full border px-2 py-[5px] text-[9.5px] font-semibold",
              mode === "save" ? "border-good/35 bg-good/10 text-good" : "border-warn/35 bg-warn/10 text-warn",
            )}
          >
            <BoltIcon size={10} strokeWidth={2.2} />
            {mode === "save" ? "토큰 절약" : "전체 호출"}
          </button>
        </div>
      </header>

      <div className="px-5 pt-4">
        {/* topic */}
        <div className="rounded-xl2 border border-line bg-surface/90 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-[0.16em] text-lamp/80">오늘의 안건</span>
            <span className="text-[9.5px] text-faint">{topic.replace(/\s/g, "").length}자</span>
          </div>
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            rows={2}
            placeholder={ROOM_PLACEHOLDER[room.kind] ?? ROOM_PLACEHOLDER.custom}
            className="mt-2 min-h-[44px] w-full bg-transparent text-[13.5px] font-medium leading-[1.6] text-cream outline-none placeholder:text-faint/70"
          />
          <div className="mt-1 flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
            {room.kind === "shorts"
              ? PRESETS.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => setTopic(p.text)}
                    className={cn(
                      "shrink-0 rounded-full border px-2.5 py-[5px] text-[10px] transition-colors",
                      topic === p.text
                        ? "border-lamp/40 bg-lamp/10 text-lamp"
                        : "border-line bg-white/[0.02] text-muted active:bg-white/[0.05]",
                    )}
                  >
                    {p.label}
                  </button>
                ))
              : null}
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-line pt-2.5">
            {(ROOM_META[room.kind] ?? ROOM_META.custom).map((m) => (
              <Chip key={m} tone="muted">
                {m}
              </Chip>
            ))}
          </div>
        </div>

        {/* call plan */}
        <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-line bg-white/[0.02] px-3 py-2">
          <span className="flex min-w-0 items-center gap-1.5 text-[10px] text-muted">
            <UsersIcon size={12} className="shrink-0 text-lamp/80" />
            <span className="truncate">
              소집{" "}
              <span className="text-cream">
                {room.members
                  .filter((m) => m !== "yoon")
                  .map((m) => `${SHORT_NAME[m]} ${m === "claude" ? 2 : 1}`)
                  .join(" · ")}
              </span>
            </span>
          </span>
          <span className="shrink-0 text-[9.5px] text-faint">
            {mode === "save" ? "중복 호출 차단" : "전원 3회 호출"}
          </span>
        </div>

        {/* CTA */}
        {phase !== "done" ? (
          <button
            onClick={start}
            disabled={phase === "running" || !topic.trim()}
            className={cn(
              "mt-3 flex w-full items-center justify-center gap-1.5 rounded-[15px] py-3.5 text-[13.5px] font-bold transition-transform active:scale-[0.99]",
              phase === "running"
                ? "border border-lamp/25 bg-lamp/[0.07] text-lamp"
                : !topic.trim()
                  ? "border border-line bg-white/[0.04] text-faint"
                  : "lamp-btn",
            )}
          >
            {phase === "running" ? (
              <>
                <span className="flex gap-1">
                  <span className="h-1.5 w-1.5 animate-blink rounded-full bg-lamp" />
                  <span className="h-1.5 w-1.5 animate-blink rounded-full bg-lamp [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-blink rounded-full bg-lamp [animation-delay:300ms]" />
                </span>
                옥상에 애들 올라오는 중
              </>
            ) : (
              <>
                <PlayIcon size={14} />
                옥상 집합 & 스파링 시작
                <span className="ml-1 rounded-md bg-black/15 px-1.5 py-[2px] text-[9px] font-semibold text-[#3A2A0C]">
                  토큰 절약
                </span>
              </>
            )}
          </button>
        ) : (
          <div className="mt-3 flex items-center gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-[15px] border border-good/25 bg-good/[0.06] px-3 py-2.5">
              <SparkIcon size={14} className="text-good" />
              <div className="text-[10.5px] leading-tight text-cream/90">
                스파링 완료 · <span className="text-good">{formatNumber(result?.tokens.total ?? 0)} 토큰</span>
                <div className="text-[9px] text-faint">
                  전체 호출 대비 {result?.tokens.savedPct ?? 0}% 절약 · 패널 준비됨
                </div>
              </div>
            </div>
            <button
              onClick={start}
              className="rounded-[15px] border border-line px-3 py-2.5 text-[11px] font-semibold text-muted active:bg-white/5"
            >
              다시
            </button>
          </div>
        )}

        {/* log */}
        <div id="sparring-log" className="mt-5 scroll-mt-16">
          <div className="flex items-center justify-between">
            <button onClick={() => setLogOpen((v) => !v)} className="flex items-center gap-1.5">
              <h2 className="text-[13px] font-semibold">스파링 로그</h2>
              <span className="text-[10px] text-faint">
                {phase === "idle" ? "대기 중" : phase === "running" ? `${shown.length}/${messages.length}` : `${messages.length}개`}
              </span>
              <ChevronDown
                size={13}
                className={cn("text-faint transition-transform", logOpen ? "" : "-rotate-90")}
              />
            </button>
            {phase === "done" ? <span className="text-[9.5px] text-faint">그대로 복사 가능</span> : null}
          </div>

          {logOpen ? (
            <div className="mt-3 space-y-2.5">
              {phase === "idle" ? (
                <EmptyLog room={room} />
              ) : (
                shown.map((m, i) => <MessageRow key={m.id} message={m} last={i === shown.length - 1} />)
              )}
              {runningAgent ? <TypingRow agent={runningAgent} /> : null}
            </div>
          ) : null}
        </div>

        {phase === "done" && result ? <AstraPanel result={result} /> : null}

        <p className="mt-5 text-center text-[9.5px] leading-relaxed text-faint/70">
          프로토타입 · 실제 LLM 호출 없이 규칙 기반으로 생성합니다.
          <br />
          설정에서 API 키를 넣으면 같은 흐름으로 실제 호출에 연결됩니다.
        </p>
      </div>
    </div>
  );
}

function EmptyLog({ room }: { room: Room }) {
  return (
    <div className="rounded-xl2 border border-dashed border-line-strong bg-white/[0.015] px-4 py-5 text-center">
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {room.members.map((m) => (
          <span
            key={m}
            className="inline-flex items-center gap-1 rounded-full border border-line bg-white/[0.03] px-2 py-[3px] text-[9.5px] text-muted"
          >
            <span style={{ fontSize: 10 }}>{AGENTS[m].emoji}</span>
            {AGENTS[m].name}
          </span>
        ))}
      </div>
      <p className="mt-3 text-[11.5px] leading-relaxed text-muted">
        안건을 던지면 융융이가 애들을 불러 모읍니다.
        <br />
        <span className="text-faint">{LOG_HINT[room.kind] ?? LOG_HINT.custom}</span>
      </p>
    </div>
  );
}

function MessageRow({ message, last }: { message: RunMessage; last: boolean }) {
  const a = AGENTS[message.agent];
  const isYoon = message.agent === "yoon";
  return (
    <div className={cn("relative flex gap-2.5", last ? "animate-fadeUp" : "")}>
      <AgentAvatar agent={message.agent} size={32} />
      <div
        className={cn(
          "min-w-0 flex-1 rounded-2xl rounded-tl-[6px] border px-3 py-2.5",
          isYoon ? "border-lamp/25 bg-lamp/[0.06]" : "border-line agent-bubble",
        )}
      >
        <div className="flex items-center gap-1.5">
          <span className="text-[10.5px] font-semibold" style={{ color: a.color }}>
            {a.name}
          </span>
          <span className="text-[8.5px] text-faint">{a.model}</span>
          {message.tag ? (
            <span className="ml-auto rounded-full border border-line bg-black/25 px-1.5 py-[2px] text-[8.5px] text-muted">
              {message.tag}
            </span>
          ) : null}
        </div>
        <p className="mt-1 whitespace-pre-line text-[11.8px] leading-[1.68] text-cream/88">{message.text}</p>
      </div>
    </div>
  );
}

function TypingRow({ agent }: { agent: RunMessage["agent"] }) {
  const a = AGENTS[agent];
  return (
    <div className="flex animate-fadeUp gap-2.5">
      <AgentAvatar agent={agent} size={32} active />
      <div className="flex items-center gap-2 rounded-2xl rounded-tl-[6px] border border-line agent-bubble px-3 py-3">
        <span className="text-[10px] font-medium" style={{ color: a.color }}>
          {a.name}
        </span>
        <span className="flex gap-1">
          <span className="h-1 w-1 animate-blink rounded-full bg-muted" />
          <span className="h-1 w-1 animate-blink rounded-full bg-muted [animation-delay:150ms]" />
          <span className="h-1 w-1 animate-blink rounded-full bg-muted [animation-delay:300ms]" />
        </span>
        <span className="text-[9px] text-faint">작성 중</span>
      </div>
    </div>
  );
}

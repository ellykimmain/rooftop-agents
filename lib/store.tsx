"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { BUILTIN_ROOMS } from "./data";
import { buildRun } from "./engine";
import type { ApiKeys, Room, RunResult } from "./types";

const STORAGE_KEY = "rooftop-agents.v1";

interface Persisted {
  customRooms: Room[];
  sessions: RunResult[];
  mode: "save" | "full";
  keys: ApiKeys;
  copied: number;
}

interface AppContextValue {
  ready: boolean;
  rooms: Room[];
  sessions: RunResult[];
  mode: "save" | "full";
  keys: ApiKeys;
  copied: number;
  addRoom: (room: Room) => void;
  addSession: (session: RunResult) => void;
  setMode: (mode: "save" | "full") => void;
  saveKeys: (keys: ApiKeys) => void;
  resetData: () => void;
  markCopied: () => void;
}

const emptyKeys: ApiKeys = { openai: "", anthropic: "", google: "" };

function seedSessions(): RunResult[] {
  const now = Date.now();
  const [shortsRoom, devRoom, marketingRoom] = BUILTIN_ROOMS;
  const seeds: Array<{ room: typeof shortsRoom; topic: string; daysAgo: number }> = [
    { room: shortsRoom, topic: "1인 기업·크리에이터용 AI 자동화 파이프라인 3단계 요약 쇼츠", daysAgo: 1 },
    { room: devRoom, topic: "멀티 AI 라우팅으로 API 토큰 비용 48% 절감하는 아키텍처 설계", daysAgo: 2 },
    { room: devRoom, topic: "SaaS 첫 화면 이탈률 30% 줄이는 온보딩 UX 개편안", daysAgo: 3 },
    { room: marketingRoom, topic: "B2B SaaS 런칭 캠페인: 타깃 한 문장과 채널 2개로 정리", daysAgo: 4 },
  ];
  return seeds.map((seed, i) => {
    const run = buildRun(seed.topic, seed.room, "save");
    return {
      ...run.result,
      id: `seed-${i}`,
      roomId: seed.room.id,
      roomName: seed.room.name,
      roomEmoji: seed.room.emoji,
      createdAt: now - seed.daysAgo * 24 * 60 * 60 * 1000 - (i + 1) * 38 * 60 * 1000,
      sample: true,
    };
  });
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [customRooms, setCustomRooms] = useState<Room[]>([]);
  const [sessions, setSessions] = useState<RunResult[]>(() => seedSessions());
  const [mode, setModeState] = useState<"save" | "full">("save");
  const [keys, setKeys] = useState<ApiKeys>(emptyKeys);
  const [copied, setCopied] = useState(0);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Persisted>;
        if (parsed.customRooms) setCustomRooms(parsed.customRooms);
        if (parsed.sessions?.length) {
          // 샘플 기록은 항상 최신 예시로 교체하고, 직접 돌린 기록만 그대로 둔다.
          const real = parsed.sessions.filter((run) => !run.sample);
          const next = [...real, ...seedSessions()]
            .sort((a, b) => b.createdAt - a.createdAt)
            .slice(0, 30);
          setSessions(next);
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...parsed, sessions: next }));
        }
        if (parsed.mode) setModeState(parsed.mode);
        if (parsed.keys) setKeys({ ...emptyKeys, ...parsed.keys });
        if (typeof parsed.copied === "number") setCopied(parsed.copied);
      } else {
        const seed = seedSessions();
        const init: Persisted = { customRooms: [], sessions: seed, mode: "save", keys: emptyKeys, copied: 0 };
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(init));
      }
    } catch {
      /* storage unavailable — keep in-memory defaults */
    }
    setReady(true);
  }, []);

  const persist = useCallback((patch: Partial<Persisted>) => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const base: Persisted = raw
        ? JSON.parse(raw)
        : { customRooms: [], sessions: [], mode: "save", keys: emptyKeys, copied: 0 };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...base, ...patch }));
    } catch {
      /* ignore */
    }
  }, []);

  const addRoom = useCallback(
    (room: Room) => {
      setCustomRooms((prev) => {
        const next = [...prev, room];
        persist({ customRooms: next });
        return next;
      });
    },
    [persist],
  );

  const addSession = useCallback(
    (session: RunResult) => {
      setSessions((prev) => {
        const next = [session, ...prev].slice(0, 30);
        persist({ sessions: next });
        return next;
      });
    },
    [persist],
  );

  const setMode = useCallback(
    (next: "save" | "full") => {
      setModeState(next);
      persist({ mode: next });
    },
    [persist],
  );

  const saveKeys = useCallback(
    (next: ApiKeys) => {
      setKeys(next);
      persist({ keys: next });
    },
    [persist],
  );

  const markCopied = useCallback(() => {
    setCopied((prev) => {
      const next = prev + 1;
      persist({ copied: next });
      return next;
    });
  }, [persist]);

  const resetData = useCallback(() => {
    setSessions([]);
    setCustomRooms([]);
    setKeys(emptyKeys);
    setModeState("save");
    setCopied(0);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const rooms = useMemo(() => [...BUILTIN_ROOMS, ...customRooms], [customRooms]);

  const value: AppContextValue = {
    ready,
    rooms,
    sessions,
    mode,
    keys,
    copied,
    addRoom,
    addSession,
    setMode,
    saveKeys,
    resetData,
    markCopied,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}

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
  const shorts = BUILTIN_ROOMS[0];
  const seeds: Array<{ topic: string; daysAgo: number }> = [
    { topic: "무전에 '저건 비행기가 아니다'를 남기고 사라진 조종사", daysAgo: 1 },
    { topic: "호주에서 하루아침에 사라진 5인 가족, 차를 버리고 걸어간 이유", daysAgo: 3 },
  ];
  return seeds.map((seed, i) => {
    const run = buildRun(seed.topic, shorts, "save");
    return {
      ...run.result,
      id: `seed-${i}`,
      roomId: shorts.id,
      roomName: shorts.name,
      roomEmoji: shorts.emoji,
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
        if (parsed.sessions?.length) setSessions(parsed.sessions);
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

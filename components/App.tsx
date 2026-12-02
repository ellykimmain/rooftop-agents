"use client";

import React, { useEffect, useState } from "react";
import { AGENTS, ROOM_EMOJIS } from "@/lib/data";
import { useApp } from "@/lib/store";
import type { AgentId, Room } from "@/lib/types";
import { cn } from "@/lib/utils";
import Dashboard from "./Dashboard";
import RecordView from "./RecordView";
import RecordsTab from "./RecordsTab";
import RoomView from "./RoomView";
import SettingsTab from "./SettingsTab";
import TokensTab from "./TokensTab";
import { ToastProvider, useToast } from "./Toast";
import { HistoryIcon, PlusIcon, RoofIcon, SlidersIcon, BoltIcon } from "./icons";
import { Sheet } from "./ui";

type Tab = "home" | "records" | "tokens" | "settings";

const TABS: { id: Tab; label: string; icon: (p: { size?: number; className?: string }) => React.JSX.Element }[] = [
  { id: "home", label: "옥상", icon: RoofIcon },
  { id: "records", label: "기록", icon: HistoryIcon },
  { id: "tokens", label: "토큰", icon: BoltIcon },
  { id: "settings", label: "설정", icon: SlidersIcon },
];

export default function App() {
  return (
    <ToastProvider>
      <Shell />
    </ToastProvider>
  );
}

function Shell() {
  const { rooms, sessions, addRoom } = useApp();
  const { notify } = useToast();
  const [tab, setTab] = useState<Tab>("home");
  const [roomId, setRoomId] = useState<string | null>(null);
  const [pendingTopic, setPendingTopic] = useState<string | undefined>(undefined);
  const [recordId, setRecordId] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const room = rooms.find((r) => r.id === roomId) ?? null;
  const session = sessions.find((s) => s.id === recordId) ?? null;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [tab, roomId, recordId]);

  function openRoom(id: string, topic?: string) {
    setRecordId(null);
    setPendingTopic(topic);
    setRoomId(id);
  }

  return (
    <div className="relative mx-auto min-h-screen w-full max-w-[430px] bg-night text-cream">
      {room ? (
        <RoomView
          room={room}
          initialTopic={pendingTopic}
          onBack={() => {
            setRoomId(null);
            setPendingTopic(undefined);
          }}
        />
      ) : session ? (
        <RecordView
          session={session}
          onBack={() => setRecordId(null)}
          onRerun={() => {
            setRecordId(null);
            openRoom(session.roomId, session.topic);
          }}
        />
      ) : (
        <>
          <div className="pb-[76px]">
            {tab === "home" && (
              <Dashboard
                onOpenRoom={openRoom}
                onNewRoom={() => setSheetOpen(true)}
              />
            )}
            {tab === "records" && <RecordsTab onOpen={(id) => setRecordId(id)} />}
            {tab === "tokens" && <TokensTab />}
            {tab === "settings" && <SettingsTab />}
          </div>
          <nav className="fixed bottom-0 left-1/2 z-50 w-full max-w-[430px] -translate-x-1/2 border-t border-line bg-[#0A0E15]/90 backdrop-blur-xl">
            <div className="grid grid-cols-4 pb-[env(safe-area-inset-bottom)]">
              {TABS.map(({ id, label, icon: Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    onClick={() => setTab(id)}
                    aria-label={label}
                    aria-current={active ? "page" : undefined}
                    className="relative flex flex-col items-center gap-1 pb-2 pt-2.5"
                  >
                    <span
                      className={cn(
                        "absolute top-0 h-[2px] w-6 rounded-full transition-opacity",
                        active ? "bg-lamp opacity-100" : "opacity-0",
                      )}
                    />
                    <Icon size={19} className={active ? "text-lamp" : "text-faint"} />
                    <span className={cn("text-[9.5px] font-medium", active ? "text-lamp" : "text-faint")}>
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        </>
      )}

      <NewRoomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onCreate={(r) => {
          addRoom(r);
          setSheetOpen(false);
          notify("새 작업방을 열었어");
          setTimeout(() => openRoom(r.id), 60);
        }}
      />
    </div>
  );
}

function NewRoomSheet({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (room: Room) => void;
}) {
  const [emoji, setEmoji] = useState("🧵");
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [members, setMembers] = useState<AgentId[]>(["gpt", "claude", "gemini"]);

  useEffect(() => {
    if (open) {
      setEmoji("🧵");
      setName("");
      setGoal("");
      setMembers(["gpt", "claude", "gemini"]);
    }
  }, [open]);

  const workerName = (id: AgentId) => AGENTS[id].name;

  return (
    <Sheet open={open} onClose={onClose} title="새 옥상 작업방" subtitle="방 이름과 부를 워커를 정해줘">
      <div className="space-y-3.5 pb-1">
        <div>
          <label className="text-[10px] font-medium text-faint">아이콘</label>
          <div className="mt-1.5 flex gap-1.5">
            {ROOM_EMOJIS.map((e) => (
              <button
                key={e}
                onClick={() => setEmoji(e)}
                className={cn(
                  "grid h-10 w-10 place-items-center rounded-xl border text-[17px]",
                  emoji === e ? "border-lamp/50 bg-lamp/10" : "border-line bg-white/[0.02]",
                )}
                aria-label={`아이콘 ${e}`}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-[10px] font-medium text-faint" htmlFor="room-name">
            방 이름
          </label>
          <input
            id="room-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="예: 스레드 카드뉴스 옥상"
            className="mt-1.5 h-11 w-full rounded-xl border border-line bg-black/25 px-3 text-[12.5px] outline-none placeholder:text-faint/60 focus:border-lamp/40"
          />
        </div>

        <div>
          <label className="text-[10px] font-medium text-faint" htmlFor="room-goal">
            이 방에서 할 일
          </label>
          <input
            id="room-goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="예: 카드뉴스 6장 스토리라인 뽑기"
            className="mt-1.5 h-11 w-full rounded-xl border border-line bg-black/25 px-3 text-[12.5px] outline-none placeholder:text-faint/60 focus:border-lamp/40"
          />
        </div>

        <div>
          <label className="text-[10px] font-medium text-faint">부를 워커</label>
          <div className="mt-1.5 flex gap-1.5">
            {(["gpt", "claude", "gemini"] as const).map((id) => {
              const on = members.includes(id);
              return (
                <button
                  key={id}
                  onClick={() => setMembers((prev) => (on ? prev.filter((m) => m !== id) : [...prev, id]))}
                  className={cn(
                    "flex flex-1 items-center justify-center gap-1 rounded-xl border py-2 text-[10.5px] font-medium",
                    on ? "border-lamp/40 bg-lamp/10 text-lamp" : "border-line bg-white/[0.02] text-faint",
                  )}
                >
                  <span style={{ color: AGENTS[id].color }}>{AGENTS[id].emoji}</span>
                  {workerName(id)}
                </button>
              );
            })}
          </div>
        </div>

        <button
          disabled={!name.trim() || members.length === 0}
          onClick={() =>
            onCreate({
              id: `custom-${Date.now()}`,
              emoji,
              name: name.trim(),
              tagline: goal.trim() || "커스텀 안건 스파링",
              kind: "custom",
              members: ["yoon", ...members],
            })
          }
          className={cn(
            "mt-1 flex w-full items-center justify-center gap-1.5 rounded-xl py-3 text-[12.5px] font-bold",
            name.trim() && members.length > 0 ? "lamp-btn" : "border border-line bg-white/[0.03] text-faint",
          )}
        >
          <PlusIcon size={14} />
          작업방 열기
        </button>
      </div>
    </Sheet>
  );
}

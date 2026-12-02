"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { AGENTS } from "@/lib/data";
import type { AgentId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CloseIcon } from "./icons";

export function AgentAvatar({
  agent,
  size = 34,
  ring = true,
  active = false,
}: {
  agent: AgentId;
  size?: number;
  ring?: boolean;
  active?: boolean;
}) {
  const a = AGENTS[agent];
  return (
    <span
      className={cn("relative grid shrink-0 place-items-center rounded-full", active && "animate-glow")}
      style={{
        width: size,
        height: size,
        background: a.soft,
        border: `1px solid ${ring ? `${a.color}55` : "transparent"}`,
        fontSize: size * 0.46,
      }}
      aria-label={a.name}
    >
      <span className="leading-none">{a.emoji}</span>
      <span
        className="absolute -bottom-0.5 -right-0.5 rounded-full border-2 border-[#0E141E]"
        style={{ width: 9, height: 9, background: a.color }}
      />
    </span>
  );
}

export function AgentDot({ agent, size = 6 }: { agent: AgentId; size?: number }) {
  return (
    <span
      className="inline-block rounded-full"
      style={{ width: size, height: size, background: AGENTS[agent].color }}
      title={AGENTS[agent].name}
    />
  );
}

export function Sheet({
  open,
  onClose,
  title,
  subtitle,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;
  if (typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-end justify-center">
      <button aria-label="닫기" onClick={onClose} className="absolute inset-0 bg-black/65 backdrop-blur-[2px]" />
      <div className="relative w-full max-w-[430px] animate-popIn rounded-t-[26px] border border-line border-b-0 bg-[#111825] pb-[calc(16px+env(safe-area-inset-bottom))] shadow-sheet">
        <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-white/15" />
        <div className="flex items-start justify-between px-5 pb-3 pt-3">
          <div>
            <h2 className="text-[16px] font-semibold">{title}</h2>
            {subtitle ? <p className="mt-0.5 text-[11.5px] text-muted">{subtitle}</p> : null}
          </div>
          <button
            onClick={onClose}
            aria-label="닫기"
            className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted active:scale-95"
          >
            <CloseIcon size={16} />
          </button>
        </div>
        <div className="max-h-[74vh] overflow-y-auto px-5 pb-2 no-scrollbar">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

export function Toggle({
  on,
  onChange,
  label,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={cn(
        "relative h-[26px] w-[46px] shrink-0 rounded-full border transition-colors",
        on ? "border-lamp/60 bg-lamp/80" : "border-line-strong bg-white/10",
      )}
    >
      <span
        className={cn(
          "absolute top-[2px] h-[20px] w-[20px] rounded-full bg-[#0A0E15] transition-all",
          on ? "left-[23px] bg-[#FFF6E2]" : "left-[3px] bg-white/70",
        )}
      />
    </button>
  );
}

export function Chip({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "lamp" | "good" | "muted";
  className?: string;
}) {
  const tones = {
    neutral: "border-line bg-white/[0.04] text-muted",
    lamp: "border-lamp/30 bg-lamp/10 text-lamp",
    good: "border-good/30 bg-good/10 text-good",
    muted: "border-transparent bg-white/[0.03] text-faint",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-[3px] text-[10.5px] font-medium leading-none",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function SectionHead({
  title,
  count,
  action,
}: {
  title: string;
  count?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-2 flex items-baseline justify-between">
      <div className="flex items-baseline gap-1.5">
        <h2 className="text-[13px] font-semibold tracking-tight text-cream">{title}</h2>
        {count ? <span className="text-[10.5px] text-faint">{count}</span> : null}
      </div>
      {action}
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { useApp } from "@/lib/store";
import type { RunResult } from "@/lib/types";
import { formatNumber, astraPromptPack, copyText, narrationPack } from "@/lib/utils";
import { CheckIcon, CopyIcon, CrownIcon, FilmIcon, MicIcon, SparkIcon } from "./icons";
import { useToast } from "./Toast";
import { Chip } from "./ui";

export default function AstraPanel({
  result,
  compact = false,
}: {
  result: RunResult;
  compact?: boolean;
}) {
  const { notify } = useToast();
  const { markCopied } = useApp();
  const [copied, setCopied] = useState<"pack" | "script" | null>(null);
  const [showAlt, setShowAlt] = useState(false);
  const isShorts = result.kind === "shorts";

  async function handleCopy(kind: "pack" | "script") {
    const text =
      kind === "pack"
        ? isShorts
          ? astraPromptPack(result)
          : [`[${result.topic}]`, "", "■ 핵심 진단", result.hook, "", "■ 바로 쓰는 스크립트", result.narration, "", "■ 실행 체크", ...result.checklist.map((c, i) => `${i + 1}. ${c}`)].join("\n")
        : narrationPack({ hook: result.hook, narration: result.narration });
    const ok = await copyText(text);
    if (!ok) {
      notify("복사가 막혔어요. 길게 눌러 직접 복사해 주세요.");
      return;
    }
    setCopied(kind);
    markCopied();
    setTimeout(() => setCopied(null), 1800);
    notify(kind === "pack" ? (isShorts ? "Astra 프롬프트 5장면을 복사했어요" : "실행 패키지를 복사했어요") : "대본을 복사했어요");
  }

  return (
    <section
      id="astra-panel"
      className="relative mt-5 overflow-hidden rounded-xl2 border border-lamp/30 bg-[linear-gradient(168deg,#211C13_0%,#141C29_46%,#101722_100%)] shadow-[0_20px_60px_-40px_rgba(245,198,100,0.5)]"
    >
      <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-lamp/10 blur-3xl" />

      <header className="relative flex items-center gap-2.5 border-b border-lamp/15 px-4 py-3.5">
        <span className="grid h-9 w-9 place-items-center rounded-[12px] border border-lamp/35 bg-lamp/15 text-lamp">
          <CrownIcon size={17} strokeWidth={1.8} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-[13px] font-semibold tracking-tight">
            {isShorts ? "융융이의 Astra 원스톱 패널" : "융융이의 정리 패널"}
          </h2>
          <p className="mt-0.5 text-[9.5px] text-faint">
            {isShorts ? `3초 훅 · 45초 대본 · 장면 ${result.scenes.length}개` : `진단 · 스크립트 · 체크 ${result.checklist.length}개`}
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-good/30 bg-good/10 px-2 py-[4px] text-[9.5px] font-semibold text-good">
          <CheckIcon size={10} strokeWidth={2.4} />
          검수 완료
        </span>
      </header>

      <div className="relative space-y-4 px-4 py-4">
        {/* hook */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.14em] text-lamp/90">
              <SparkIcon size={11} strokeWidth={2} />
              {isShorts ? "3초 훅" : "핵심 진단"}
            </span>
            {result.altHooks.length ? (
              <button
                onClick={() => setShowAlt((v) => !v)}
                className="text-[9.5px] text-faint underline underline-offset-2"
              >
                대안 {result.altHooks.length}개 {showAlt ? "닫기" : "보기"}
              </button>
            ) : null}
          </div>
          <p className="text-[16.5px] font-bold leading-[1.45] tracking-[-0.01em] text-cream">
            {result.hook}
          </p>
          {showAlt ? (
            <ul className="mt-2 space-y-1.5 rounded-xl border border-line bg-black/20 p-2.5">
              {result.altHooks.map((h) => (
                <li key={h} className="flex gap-1.5 text-[11px] leading-relaxed text-muted">
                  <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-lamp/60" />
                  {h}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {/* narration */}
        <div className="rounded-xl border border-line bg-black/20 p-3">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.12em] text-muted">
              <MicIcon size={11} />
              {isShorts ? "45초 나레이션" : "바로 쓰는 스크립트"}
            </span>
            <span className="flex items-center gap-2">
              <span className="text-[9.5px] text-faint">
                {result.narration.replace(/\s/g, "").length}자 · {isShorts ? "약 45초" : "약 40초"}
              </span>
              <button
                aria-label="대본 복사"
                onClick={() => handleCopy("script")}
                className="grid h-6 w-6 place-items-center rounded-md border border-line text-muted active:scale-95"
              >
                {copied === "script" ? <CheckIcon size={12} className="text-good" /> : <CopyIcon size={12} />}
              </button>
            </span>
          </div>
          <p className="whitespace-pre-line text-[12px] leading-[1.75] text-cream/85">{result.narration}</p>
        </div>

        {/* scenes / checklist */}
        {result.scenes.length ? (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.12em] text-muted">
                <FilmIcon size={11} />
                ASTRA 장면 프롬프트
              </span>
              <Chip tone="lamp">{result.scenes.length}컷 · EN</Chip>
            </div>
            <div className="space-y-2">
              {result.scenes.map((scene) => (
                <div key={scene.n} className="rounded-xl border border-line bg-[#0E1520]/80 p-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="grid h-[18px] w-[18px] place-items-center rounded-[6px] bg-lamp/15 text-[9.5px] font-bold text-lamp">
                      {scene.n}
                    </span>
                    <span className="text-[10px] font-semibold text-cream/90">SCENE {scene.n}</span>
                    <span className="text-[9px] text-faint">{scene.seconds}s</span>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-[1.6] text-cream/80">{scene.ko}</p>
                  <p className="mt-1.5 rounded-lg bg-black/35 px-2 py-1.5 font-mono text-[9px] leading-[1.6] text-[#A9B6C9]">
                    {scene.en}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-2 text-[10px] font-semibold tracking-[0.12em] text-muted">실행 체크리스트</div>
            <ul className="space-y-1.5">
              {result.checklist.map((item, i) => (
                <li key={item} className="flex items-start gap-2 rounded-lg border border-line bg-black/15 px-2.5 py-2">
                  <span className="mt-[1px] grid h-[15px] w-[15px] shrink-0 place-items-center rounded-full border border-good/40 text-[8.5px] text-good">
                    {i + 1}
                  </span>
                  <span className="text-[11px] leading-relaxed text-cream/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* fact notes */}
        <div className="rounded-xl border border-good/15 bg-good/[0.04] px-3 py-2.5">
          <div className="text-[9.5px] font-semibold tracking-[0.1em] text-good/90">팩트체크 메모</div>
          <ul className="mt-1.5 space-y-1">
            {result.factNotes.map((note) => (
              <li key={note} className="flex gap-1.5 text-[10px] leading-relaxed text-muted">
                <CheckIcon size={10} className="mt-[3px] shrink-0 text-good/80" strokeWidth={2.4} />
                {note}
              </li>
            ))}
          </ul>
        </div>

        {/* actions */}
        <div className="space-y-2 pt-0.5">
          <button
            onClick={() => handleCopy("pack")}
            className="lamp-btn flex w-full items-center justify-center gap-2 rounded-[14px] py-3 text-[13px] font-bold active:scale-[0.99]"
          >
            {copied === "pack" ? <CheckIcon size={15} strokeWidth={2.4} /> : <CopyIcon size={15} strokeWidth={2} />}
            {copied === "pack" ? "복사했어요" : isShorts ? "Astra 프롬프트 전체 복사" : "실행 패키지 복사"}
          </button>
          <button
            onClick={() => handleCopy("script")}
            className="flex w-full items-center justify-center gap-2 rounded-[14px] border border-lamp/30 bg-lamp/[0.06] py-2.5 text-[12px] font-semibold text-lamp active:scale-[0.99]"
          >
            {copied === "script" ? <CheckIcon size={14} strokeWidth={2.4} /> : <MicIcon size={14} />}
            {copied === "script" ? "복사했어요" : isShorts ? "숏폼 대본 복사" : "스크립트 복사"}
          </button>
          <div className="flex items-center justify-between px-1 text-[9.5px] text-faint">
            <span>
              이번 실행 {formatNumber(result.tokens.total)} 토큰 · {result.mode === "save" ? `${result.tokens.savedPct}% 절약` : "전체 호출"}
            </span>
            <span>{isShorts ? "Astra에 그대로 붙여넣기" : "그대로 복사해 쓰기"}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function formatNumber(n: number) {
  return Math.round(n).toLocaleString("ko-KR");
}

export function relativeTime(ts: number) {
  const now = new Date();
  const d = new Date(ts);
  const diff = now.getTime() - d.getTime();
  const day = 24 * 60 * 60 * 1000;
  const hm = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const dayDiff = Math.round((today - target) / day);
  if (dayDiff === 0) return `오늘 ${hm}`;
  if (dayDiff === 1) return `어제 ${hm}`;
  if (dayDiff < 7) return `${dayDiff}일 전 ${hm}`;
  return `${d.getMonth() + 1}월 ${d.getDate()}일 ${hm}`;
}

export function todayLabel() {
  const d = new Date();
  const week = ["일", "월", "화", "수", "목", "금", "토"][d.getDay()];
  return `${d.getMonth() + 1}월 ${d.getDate()}일 ${week}요일`;
}

export async function copyText(text: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function astraPromptPack(input: {
  hook: string;
  narration: string;
  scenes: { n: number; seconds: number; ko: string; en: string }[];
}) {
  const lines: string[] = [];
  lines.push(`[Astra 제작 프롬프트] ${input.hook}`);
  lines.push("");
  lines.push(`▶ 3초 훅 자막: ${input.hook}`);
  lines.push("");
  input.scenes.forEach((s) => {
    lines.push(`■ SCENE ${s.n} (${s.seconds}s)`);
    lines.push(`장면: ${s.ko}`);
    lines.push(`PROMPT: ${s.en}`);
    lines.push("");
  });
  lines.push("▶ 공통 설정: 9:16 세로, 1080×1920, 시네마틱 다큐 재현, 실사 톤, 자막 없음(자막은 편집에서)");
  lines.push("▶ 마무리: '이거 진짤까?' + 뒤적 로고 + 딸깍 사운드");
  return lines.join("\n");
}

export function narrationPack(input: { hook: string; narration: string }) {
  return [`[3초 훅]`, input.hook, "", `[45초 나레이션]`, input.narration].join("\n");
}

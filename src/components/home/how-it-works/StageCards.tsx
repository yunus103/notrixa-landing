import { CheckCheck, Phone } from "lucide-react";
import { StatusTag } from "@/components/site/StatusTag";
import { stageDemos } from "@/content/scenarios";
import type { TitleDescription } from "@/types";

const WAVE_BARS = [8, 16, 22, 12, 18, 10, 15];

const miniCard = "rounded-xl border border-line-strong bg-surface-2 shadow-float";

function CallVisual() {
  const { order, duration, rows } = stageDemos.call;
  return (
    <div className={`${miniCard} w-full max-w-[300px] p-3.5 text-[13px]`}>
      <div className="flex items-center justify-between gap-3">
        <span className="flex min-w-0 items-center gap-2.5">
          <span className="grid size-7 flex-none place-items-center rounded-full bg-accent-soft text-[#7fa2ff]">
            <Phone size={13} strokeWidth={2.25} />
          </span>
          <span className="truncate font-mono text-fg-muted">{order}</span>
        </span>
        <span className="flex flex-none items-center gap-2.5">
          <span className="flex h-[22px] items-center gap-[3px]">
            {WAVE_BARS.map((height, i) => (
              <span key={i} className="animate-wave w-[3px] rounded-full bg-accent" style={{ height, animationDelay: `${i * 0.1}s` }} />
            ))}
          </span>
          <span className="font-mono text-xs text-fg-faint">{duration}</span>
        </span>
      </div>
      {rows.map((row) => (
        <div key={row.label} className="mt-2.5 flex items-center justify-between gap-3 border-t border-line pt-2.5">
          <span className="text-fg">{row.label}</span>
          <StatusTag tone={row.tone} className="text-xs">
            {row.tag}
          </StatusTag>
        </div>
      ))}
    </div>
  );
}

function MessagesVisual() {
  return (
    <div className="flex w-full max-w-[280px] flex-col gap-2.5">
      {stageDemos.messages.map((message, i) => (
        <div
          key={message.time}
          className={`${miniCard} rounded-[14px_14px_14px_4px] px-3.5 py-3 text-[13.5px] leading-[1.45] text-fg ${i > 0 ? "ml-4" : ""}`}
        >
          {message.text}
          <span className="mt-1.5 flex items-center justify-end gap-1 font-mono text-xs text-fg-faint">
            {message.time}
            <CheckCheck size={14} className="text-[#7fa2ff]" />
          </span>
        </div>
      ))}
    </div>
  );
}

const RING_R = 62;
const RING_C = 2 * Math.PI * RING_R;

function BranchVisual() {
  const { days, label, note, progress } = stageDemos.branch;
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative grid size-[144px] place-items-center">
        <svg viewBox="0 0 144 144" className="absolute inset-0 size-full -rotate-90">
          <circle cx="72" cy="72" r={RING_R} fill="none" stroke="var(--surface-3)" strokeWidth="6" />
          <circle
            cx="72"
            cy="72"
            r={RING_R}
            fill="none"
            stroke="var(--warn)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={RING_C}
            strokeDashoffset={RING_C * (1 - progress)}
          />
        </svg>
        <div className="text-center">
          <p className="font-mono text-[44px] leading-none font-medium tracking-[-0.04em]">{days}</p>
          <p className="mt-1.5 text-xs text-fg-muted">{label}</p>
        </div>
      </div>
      <StatusTag tone="ok" dot className="text-xs">
        {note}
      </StatusTag>
    </div>
  );
}

const VISUALS = [CallVisual, MessagesVisual, BranchVisual];

export function StageCards({ stages }: { stages: TitleDescription[] }) {
  return (
    <ol className="grid gap-4 lg:grid-cols-3">
      {stages.map((stage, i) => {
        const Visual = VISUALS[i];
        return (
          <li
            key={stage._key}
            className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface-2 md:grid md:grid-cols-2 lg:flex"
          >
            {Visual && (
              <div
                aria-hidden
                className="relative grid h-[230px] place-items-center overflow-hidden border-b border-line bg-surface-1 p-5 md:h-auto md:min-h-[240px] md:border-r md:border-b-0 lg:h-[240px] lg:border-r-0 lg:border-b"
              >
                <Visual />
              </div>
            )}
            <div className="p-6 sm:p-7">
              <h3 className="flex items-center gap-3 text-[21px] leading-tight font-semibold tracking-[-0.02em] text-balance">
                <span className="grid size-7 flex-none place-items-center rounded-md border border-line-strong bg-surface-3 font-mono text-[13px] font-medium text-fg">{i + 1}</span>
                {stage.title}
              </h3>
              {stage.description && <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">{stage.description}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

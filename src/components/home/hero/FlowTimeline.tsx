import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { heroTimeline, type FlowPhase } from "@/content/hero";

const WHATSAPP_STEP = 3;

export function FlowTimeline({ phase }: { phase: FlowPhase }) {
  const current = heroTimeline.steps.findIndex((step) => phase < step.doneAt);

  return (
    <div className="@container rounded-xl border border-line bg-surface-2 p-3">
      <p className="mb-2 text-[12.5px]">{heroTimeline.title}</p>
      <ol>
        {heroTimeline.steps.map((step, i) => {
          const done = phase >= step.doneAt;
          const isCurrent = i === current;
          return (
            <li key={step.label} className="relative pl-6">
              {i < heroTimeline.steps.length - 1 && (
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-[19px] bottom-[-5px] left-[6.5px] w-px transition-colors duration-500",
                    done ? "bg-[color-mix(in_oklab,var(--ok)_45%,transparent)]" : "bg-line-strong"
                  )}
                />
              )}
              <span
                aria-hidden
                className={cn(
                  "absolute top-[6px] left-0 grid size-3.5 place-items-center rounded-full transition-[background-color,box-shadow] duration-500",
                  done
                    ? "bg-ok text-bg"
                    : isCurrent
                      ? "bg-surface-2 shadow-[inset_0_0_0_2px_var(--accent)]"
                      : "bg-surface-2 shadow-[inset_0_0_0_1.5px_var(--line-strong)]"
                )}
              >
                {done && <Check className="size-2.5" strokeWidth={3.5} />}
              </span>
              <div className="flex h-[26px] items-center justify-between gap-2 text-[12px]">
                <span className={cn("truncate transition-colors duration-500", done ? "text-fg" : "text-fg-faint")}>{step.label}</span>
                <span className={cn("hidden font-mono text-[10.5px] tabular-nums transition-opacity duration-500 @[240px]:block", done ? "text-fg-faint" : "opacity-0")}>
                  {step.time}
                </span>
              </div>
              {/* Below xl the WhatsApp message lives here instead of in a floating card. It stays visible, dimmed
                  as queued until sent, so the list never shows an empty gap. */}
              {i === WHATSAPP_STEP && (
                <p
                  className={cn(
                    "mb-1.5 truncate rounded-md px-2 py-1 text-[11px] transition-colors duration-500 xl:hidden",
                    done ? "bg-[#1fa855]/12 text-[#7fe0a6]" : "bg-surface-3 text-fg-faint"
                  )}
                >
                  {heroTimeline.whatsappMessage}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

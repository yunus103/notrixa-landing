import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { MonoLabel } from "@/components/site/MonoLabel";
import { SanityImage } from "@/components/ui/SanityImage";
import { cn } from "@/lib/utils";
import type { Integration, SetupSection as SetupSectionData } from "@/types";

export function SetupSection({ data }: { data: SetupSectionData }) {
  const steps = data.steps ?? [];
  const integrations = data.integrations ?? [];

  return (
    <Section id="entegrasyonlar">
      <SectionHeader title={data.title} lead={data.intro} />

      {steps.length > 0 && (
        <ol className="grid gap-8 md:grid-cols-3 md:gap-6">
          {steps.map((step, i) => (
            <li key={step._key} className="relative flex gap-5 md:flex-col md:gap-6">
              {/* Connector: vertical on mobile (left rail), horizontal on desktop (to the next node) */}
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-12 bottom-[-1.5rem] left-5 w-px bg-line-strong md:top-5 md:right-[-1rem] md:bottom-auto md:left-14 md:h-px md:w-auto md:bg-[linear-gradient(90deg,var(--line-strong),var(--line))]"
                />
              )}
              <span
                aria-hidden
                className={cn(
                  "relative grid size-10 shrink-0 place-items-center rounded-full border font-mono text-sm",
                  i === steps.length - 1 ? "border-accent/60 bg-accent-soft text-[#9db6ff]" : "border-line-strong bg-surface-2 text-fg-muted"
                )}
              >
                {i + 1}
              </span>
              <div className="min-w-0 pt-1.5 md:pt-0 md:pr-6">
                <h3 className="text-lg font-semibold tracking-[-0.015em] sm:text-xl">{step.title}</h3>
                {step.description && <p className="mt-2.5 max-w-[42ch] text-[15px] leading-relaxed text-fg-muted">{step.description}</p>}
              </div>
            </li>
          ))}
        </ol>
      )}

      {integrations.length > 0 && (
        <div className="mt-[clamp(48px,6vw,80px)] grid gap-6 rounded-3xl border border-line bg-surface-1 p-5 sm:p-8 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:items-center lg:gap-10 lg:p-10">
          {data.integrationsTitle && (
            <h3 className="text-[clamp(22px,2.2vw,28px)] leading-tight font-semibold tracking-[-0.025em]">{data.integrationsTitle}</h3>
          )}
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {integrations.map((item) => (
              <IntegrationTile key={item._key} item={item} soonLabel={data.soonLabel} />
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}

function IntegrationTile({ item, soonLabel }: { item: Integration; soonLabel?: string }) {
  const soon = item.status === "soon";

  return (
    <li
      className={cn(
        "relative flex h-24 items-center justify-center rounded-xl border px-4 sm:h-28",
        soon ? "border-dashed border-white/20 bg-surface-2/40" : "border-line bg-surface-2"
      )}
    >
      {item.logo?.asset ? (
        <SanityImage
          image={item.logo}
          alt={item.name}
          width={240}
          height={72}
          fit="max"
          className={cn("h-7 w-auto max-w-full object-contain", soon && "opacity-70")}
        />
      ) : (
        <span className={cn("text-[clamp(17px,1.6vw,21px)] font-semibold tracking-[-0.02em]", soon ? "text-fg-muted" : "text-fg")}>
          {item.name}
        </span>
      )}
      {soon && <MonoLabel className="absolute top-2.5 right-2.5 border-white/20 text-fg-muted">{soonLabel}</MonoLabel>}
    </li>
  );
}

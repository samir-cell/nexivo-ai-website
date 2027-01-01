import type { IconName } from "../../lib/icons";
import { Icon } from "../ui/Icon";

type Tone = "done" | "active" | "queued";

type Stage = {
  title: string;
  icon: IconName;
  status: string;
  tone: Tone;
};

/** The example workflow shown in the hero dashboard. */
const stages: Stage[] = [
  { title: "Customer Enquiry", icon: "Inbox", status: "Received", tone: "done" },
  { title: "AI Processing", icon: "Sparkles", status: "Running", tone: "active" },
  { title: "CRM Update", icon: "Database", status: "Updated", tone: "done" },
  { title: "Automated Follow-up", icon: "Send", status: "Scheduled", tone: "queued" },
  { title: "Team Notification", icon: "Bell", status: "Sent", tone: "done" },
];

const statusStyles: Record<Tone, string> = {
  done: "border-emerald-200 bg-emerald-50 text-emerald-700",
  active: "border-accent/30 bg-accent/10 text-accent",
  queued: "border-line bg-canvas text-muted",
};

const iconStyles: Record<Tone, string> = {
  done: "border-line bg-white text-ink",
  active: "border-accent bg-accent text-white shadow-[0_10px_24px_-12px_rgba(101,88,232,0.9)]",
  queued: "border-line bg-white text-muted",
};

/**
 * Decorative but readable automation workflow dashboard for the hero.
 * Pure CSS nodes and connectors — no extra libraries, no layout shift,
 * and the connector animation pauses under reduced-motion settings.
 */
export function HeroWorkflowDashboard() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Soft accent lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-[radial-gradient(60%_60%_at_70%_20%,rgba(101,88,232,0.22),transparent_70%),radial-gradient(50%_50%_at_20%_80%,rgba(71,121,245,0.18),transparent_70%)] blur-2xl"
      />

      <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-white/95 shadow-float backdrop-blur sm:rounded-[2rem]">
        {/* Dashboard top bar */}
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff6058]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </span>
            <span className="ml-1 text-xs font-semibold tracking-[0.01em] text-ink">
              Automation workflow
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 text-[11px] font-semibold text-accent">
            <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            Live example
          </span>
        </div>

        {/* Workflow nodes */}
        <div className="relative px-5 py-5 sm:px-6 sm:py-6">
          <div
            aria-hidden="true"
            className="flow-line-v pointer-events-none absolute left-[2.7rem] top-10 bottom-10 w-[2px] sm:left-[3.2rem]"
          />

          <ol className="relative space-y-3">
            {stages.map((stage, index) => (
              <li
                key={stage.title}
                className={`relative flex items-center gap-4 rounded-2xl border p-3 transition-colors sm:p-3.5 ${
                  stage.tone === "active"
                    ? "border-accent/30 bg-accent/[0.045]"
                    : "border-transparent bg-transparent"
                }`}
              >
                <span
                  className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border sm:h-12 sm:w-12 ${iconStyles[stage.tone]}`}
                >
                  <Icon name={stage.icon} className="h-5 w-5" strokeWidth={1.9} />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="flex items-baseline gap-2">
                    <span className="font-display text-[0.95rem] font-bold leading-tight tracking-[-0.01em] text-ink sm:text-base">
                      {stage.title}
                    </span>
                    <span className="text-[11px] font-semibold text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-muted">
                    {stage.tone === "active"
                      ? "Understanding the request and preparing the next step"
                      : stage.tone === "done"
                        ? "Completed automatically"
                        : "Waiting for the right moment"}
                  </p>
                </div>

                <span
                  className={`hidden shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold sm:inline-flex ${statusStyles[stage.tone]}`}
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
                  {stage.status}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Dashboard footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-canvas/60 px-5 py-3.5 text-xs text-muted sm:px-6">
          <span className="inline-flex items-center gap-2">
            <Icon name="ShieldCheck" className="h-4 w-4 text-accent" />
            Human review when it matters
          </span>
          <span className="inline-flex items-center gap-2">
            <Icon name="Clock3" className="h-4 w-4 text-accent" />
            Runs in the background
          </span>
        </div>
      </div>
    </div>
  );
}

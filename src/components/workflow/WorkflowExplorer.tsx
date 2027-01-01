import { useState } from "react";
import { homeWorkflow } from "../../content/home";
import { Icon } from "../ui/Icon";

/**
 * Interactive homepage workflow.
 * A visitor selects any step to see what happens for the customer
 * and the team. Works with keyboard, mouse and touch.
 */
export function WorkflowExplorer() {
  const [active, setActive] = useState(0);
  const steps = homeWorkflow.steps;
  const activeStep = steps[active];
  const progress = steps.length > 1 ? (active / (steps.length - 1)) * 80 : 0;

  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-white p-4 shadow-float sm:rounded-[2rem] sm:p-6">
        <div
          aria-hidden="true"
          className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-44 opacity-45 [mask-image:linear-gradient(to_bottom,black,transparent)]"
        />

        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.13em] text-muted">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {homeWorkflow.label}
            </p>
            <h2 className="mt-3 max-w-md font-display text-xl font-extrabold leading-[1.15] tracking-[-0.028em] text-ink sm:text-2xl">
              {homeWorkflow.title}
            </h2>
          </div>
          <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-line bg-canvas px-2.5 py-1.5 text-[11px] font-semibold text-muted sm:inline-flex">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            Example workflow
          </span>
        </div>

        <div className="relative mt-7 sm:mt-8">
          {/* Horizontal progress line on tablet and desktop */}
          <div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-[21px] hidden h-[2px] rounded-full bg-line sm:block"
          >
            <span
              className="block h-full rounded-full bg-accent transition-[width] duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <ol className="relative z-10 grid grid-cols-1 gap-2 sm:grid-cols-5 sm:gap-1">
            {steps.map((step, index) => {
              const isActive = index === active;
              const isDone = index < active;

              return (
                <li key={step.id} className="relative">
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-current={isActive ? "step" : undefined}
                    className="group flex w-full items-center gap-3 rounded-2xl p-2 text-left transition-colors hover:bg-canvas sm:flex-col sm:gap-2 sm:bg-transparent sm:p-0 sm:text-center"
                  >
                    <span className="sr-only">{`Step ${index + 1}: `}</span>
                    <span
                      className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? "border-ink bg-ink text-white ring-4 ring-accent/30"
                          : isDone
                            ? "border-accent bg-accent text-white"
                            : "border-line bg-white text-muted group-hover:border-accent/50 group-hover:text-ink"
                      }`}
                    >
                      <Icon name={step.icon} className="h-[1.15rem] w-[1.15rem]" />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                          isActive || isDone ? "text-ink" : "text-muted"
                        }`}
                      >
                        {step.label}
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold leading-snug text-ink sm:sr-only">
                        {step.title}
                      </span>
                    </span>
                  </button>

                  {/* Vertical connector on small screens */}
                  {index < steps.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className={`absolute left-[1.85rem] top-[3.25rem] h-[calc(100%-0.5rem)] w-px sm:hidden ${
                        isDone ? "bg-accent" : "bg-line"
                      }`}
                    />
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>

        <div
          className="relative mt-5 min-h-[15rem] rounded-2xl border border-line bg-canvas p-4 sm:mt-6 sm:min-h-[12.5rem] sm:p-5"
          aria-live="polite"
        >
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.13em] text-muted">
            <span>
              Step {active + 1} of {steps.length}
            </span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-muted/50" />
            <span className="text-ink">{activeStep.label}</span>
          </div>
          <h3 className="mt-2 font-display text-lg font-extrabold tracking-[-0.02em] text-ink sm:text-xl">
            {activeStep.title}
          </h3>
          <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-muted sm:text-[0.95rem]">
            {activeStep.detail}
          </p>
          <p className="mt-4 flex items-start gap-2.5 rounded-xl border border-accent/25 bg-accent/[0.06] px-3.5 py-2.5 text-sm leading-relaxed text-ink">
            <Icon name="Sparkles" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>
              <span className="font-semibold">The benefit: </span>
              {activeStep.benefit}
            </span>
          </p>
        </div>

        <p className="relative mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
          <Icon name="CheckCircle2" className="mt-px h-4 w-4 shrink-0 text-ink" />
          <span>{homeWorkflow.caption}</span>
        </p>
      </div>
    </div>
  );
}

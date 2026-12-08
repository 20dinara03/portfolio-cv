import { aiWorkflowSteps } from "@/data/aiWorkflow";
import { SectionHeading } from "./SectionHeading";

export function AIWorkflow() {
  return (
    <section
      id="ai-workflow"
      className="scroll-mt-20 border-t border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Engineering Workflow"
          title="How I build with coding assistants — without accepting them blindly"
          description="A practical engineering loop: specify, plan, implement with agents and MCP integrations, test, review, evaluate, and deliver. Generated output is validated against requirements."
        />

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {aiWorkflowSteps.map((step) => (
            <li
              key={step.step}
              className="rounded-xl border border-border bg-surface p-5"
            >
              <p className="font-mono text-xs text-accent">
                Step {String(step.step).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-base font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {step.tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-md bg-surface-elevated px-2 py-0.5 text-[11px] text-muted"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

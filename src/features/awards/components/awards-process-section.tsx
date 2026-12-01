"use client";

import { useId, useState } from "react";
import { HefIcon } from "@/components/icons";
import { UiText, TranslatedText } from "@/features/i18n/client";
import { cn } from "@/lib/utils";
import type { AwardProcessStep } from "../types/awards.types";

interface AwardsProcessSectionProps {
  title?: string;
  description?: string;
  steps: AwardProcessStep[];
}

export function AwardsProcessSection({ title, description, steps }: AwardsProcessSectionProps) {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const uid = useId();
  const orderedSteps = [...steps].sort((first, second) => first.step - second.step);
  const active = orderedSteps.find((step) => step.step === activeStep);
  const desktopPanelId = `${uid}-process-detail`;

  return (
    <section id="quy-trinh" className="scroll-mt-24 py-12 sm:py-16">
      <div className="container mx-auto max-w-7xl space-y-5 px-4 sm:px-8">
        <header className="space-y-2">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#132A24] sm:text-4xl">
            <TranslatedText>{title || "Quy trình xét chọn"}</TranslatedText>
          </h2>
          {description && (
            <details className="max-w-3xl text-sm text-[#5c554b]">
              <summary className="w-fit cursor-pointer font-semibold text-[#0D4838] hover:underline">
                <UiText>Giới thiệu quy trình</UiText>
              </summary>
              <p className="mt-2 leading-relaxed">
                <TranslatedText>{description}</TranslatedText>
              </p>
            </details>
          )}
        </header>

        <div className="space-y-4 rounded-2xl border border-[#dfd7c8] bg-[#FDFBF7] p-4 sm:p-6">
          <ol className="grid gap-3 lg:flex lg:gap-0">
            {orderedSteps.map((step) => {
              const isActive = step.step === activeStep;
              const mobilePanelId = `${uid}-step-${step.step}-detail`;

              return (
                <li key={step.step} className="group relative min-w-0 lg:flex-1">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-8 left-5 top-5 w-px bg-[#C29B57] group-last:hidden lg:-right-1/2 lg:bottom-auto lg:left-1/2 lg:h-px lg:w-auto"
                  >
                    <HefIcon
                      name="ChevronRight"
                      size="xs"
                      variant="gold"
                      className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 bg-[#FDFBF7] lg:block"
                    />
                  </span>
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={isActive ? `${mobilePanelId} ${desktopPanelId}` : undefined}
                    disabled={!step.description}
                    onClick={() => setActiveStep(isActive ? null : step.step)}
                    className="relative flex w-full cursor-pointer items-start gap-3 rounded-lg text-left focus-visible:ring-2 focus-visible:ring-[#0D4838] focus-visible:outline-none disabled:cursor-default lg:flex-col lg:items-center lg:gap-2 lg:px-1.5 lg:text-center"
                  >
                    <span
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition-colors",
                        isActive
                          ? "border-[#C29B57] bg-[#E4C788] text-[#132A24]"
                          : "border-[#0D4838] bg-[#0D4838] text-white"
                      )}
                    >
                      {step.step}
                    </span>
                    <span
                      className={cn(
                        "flex min-h-10 min-w-0 flex-1 items-center justify-between gap-2 rounded-lg border px-3 py-2 lg:min-h-0 lg:w-full lg:flex-col lg:justify-start lg:border-0 lg:px-1 lg:py-1",
                        isActive
                          ? "border-[#C29B57]/50 bg-[#F5EFE5]"
                          : "border-transparent hover:bg-[#F5EFE5]"
                      )}
                    >
                      <span className="min-w-0 space-y-1">
                        <span className="block text-sm leading-snug font-bold wrap-break-word text-[#132A24]">
                          <TranslatedText>{step.title}</TranslatedText>
                        </span>
                        {step.timeframe && (
                          <span className="block text-xs leading-snug wrap-break-word text-[#5c554b]">
                            <TranslatedText>{step.timeframe}</TranslatedText>
                          </span>
                        )}
                      </span>
                      {step.description && (
                        <HefIcon
                          name="ChevronDown"
                          size="xs"
                          variant="jade"
                          className={cn("shrink-0 transition-transform", isActive && "rotate-180")}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </button>
                  {isActive && (
                    <div
                      id={mobilePanelId}
                      className="relative mt-2 ml-[3.25rem] rounded-lg border border-[#dfd7c8] bg-white px-3 py-2.5 text-sm leading-relaxed text-[#5c554b] lg:hidden"
                    >
                      <TranslatedText>{step.description}</TranslatedText>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          {active && (
            <div
              id={desktopPanelId}
              className="mx-auto hidden max-w-3xl space-y-1 rounded-xl border border-[#dfd7c8] bg-white px-5 py-4 lg:block"
            >
              <h3 className="text-sm font-bold text-[#0D4838]">
                <TranslatedText>{active.title}</TranslatedText>
              </h3>
              <p className="text-sm leading-relaxed text-[#5c554b]">
                <TranslatedText>{active.description}</TranslatedText>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

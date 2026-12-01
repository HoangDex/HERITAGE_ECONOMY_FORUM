"use client";

import { useEffect, useId, useRef, useState } from "react";
import { HefIcon, type IconName } from "@/components/icons";
import { UiText, TranslatedText } from "@/features/i18n/client";
import { cn } from "@/lib/utils";
import type { AwardCategory } from "../types/awards.types";

interface AwardsCategoriesSectionProps {
  title?: string;
  description?: string;
  categories: AwardCategory[];
}

const categoryIcons = [
  "Sparkles",
  "Landmark",
  "Cpu",
  "Building2",
  "Users",
  "Shield",
  "Award",
  "HeartHandshake",
] satisfies IconName[];

export function AwardsCategoriesSection({
  title,
  description,
  categories,
}: AwardsCategoriesSectionProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeCategory = categories.find(({ id }) => id === activeId);
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const activeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (activeId && panel && panel.getBoundingClientRect().top >= window.innerHeight - 72) {
      panel.scrollIntoView({ block: "nearest" });
    }
  }, [activeId]);

  return (
    <section id="hang-muc" className="scroll-mt-24 py-12 sm:py-16">
      <div className="container mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-8">
        <header className="space-y-2">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#132A24] sm:text-4xl">
            <TranslatedText>{title || "Hạng mục đề cử"}</TranslatedText>
          </h2>
          {description && (
            <details className="max-w-3xl text-sm text-[#5c554b]">
              <summary className="w-fit cursor-pointer font-semibold text-[#0D4838] hover:underline">
                <UiText>Giới thiệu hạng mục</UiText>
              </summary>
              <p className="mt-2 leading-relaxed">
                <TranslatedText>{description}</TranslatedText>
              </p>
            </details>
          )}
        </header>

        <ul className="grid auto-rows-fr gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const isActive = activeId === category.id;

            return (
              <li key={category.id} className="min-w-0">
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  onClick={(event) => {
                    activeButton.current = event.currentTarget;
                    setActiveId(isActive ? null : category.id);
                  }}
                  className={cn(
                    "flex h-full min-h-20 w-full cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-3 text-left text-[#0D4838] transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0D4838] sm:px-4",
                    isActive
                      ? "border-[#C29B57] bg-[#F5EFE5]"
                      : "border-[#dfd7c8] bg-white hover:border-[#C29B57] hover:bg-[#F7F5EE]"
                  )}
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#0D4838]/10">
                    <HefIcon
                      name={categoryIcons.find((icon) => icon === category.iconName) ?? "Award"}
                      size="sm"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="min-w-0 flex-1 text-sm leading-snug font-bold wrap-break-word">
                    <TranslatedText>{category.title}</TranslatedText>
                  </span>
                  <HefIcon
                    name="ChevronDown"
                    size="xs"
                    className={cn("shrink-0 transition-transform", isActive && "rotate-180")}
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <div
          id={panelId}
          ref={panelRef}
          role="region"
          aria-labelledby={activeCategory ? `${panelId}-title` : undefined}
          hidden={!activeCategory}
          className="scroll-mt-24 rounded-2xl border border-[#C29B57]/50 bg-white p-4 sm:p-6"
        >
          {activeCategory && (
            <>
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3
                  id={`${panelId}-title`}
                  className="min-w-0 text-lg leading-snug font-bold wrap-break-word text-[#0D4838] sm:text-xl"
                >
                  <TranslatedText>{activeCategory.title}</TranslatedText>
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setActiveId(null);
                    activeButton.current?.focus();
                  }}
                  className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-semibold text-[#0D4838] hover:bg-[#F5EFE5] focus-visible:outline-2 focus-visible:outline-[#0D4838]"
                >
                  <HefIcon name="X" size="xs" aria-hidden="true" />
                  <UiText>Đóng</UiText>
                </button>
              </div>
              <div
                className={cn(
                  "grid gap-4 text-sm leading-relaxed text-[#5c554b]",
                  activeCategory.targetAudience && "md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
                )}
              >
                <div className="max-w-3xl space-y-2">
                  {activeCategory.subtitle && (
                    <p className="font-semibold text-[#0D4838]">
                      <TranslatedText>{activeCategory.subtitle}</TranslatedText>
                    </p>
                  )}
                  {activeCategory.description && (
                    <p>
                      <TranslatedText>{activeCategory.description}</TranslatedText>
                    </p>
                  )}
                </div>
                {activeCategory.targetAudience && (
                  <div className="rounded-xl bg-[#F7F5EE] px-4 py-3">
                    <p className="font-semibold text-[#0D4838]">
                      <UiText>Đối tượng trọng tâm:</UiText>
                    </p>
                    <p className="mt-1">
                      <TranslatedText>{activeCategory.targetAudience}</TranslatedText>
                    </p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

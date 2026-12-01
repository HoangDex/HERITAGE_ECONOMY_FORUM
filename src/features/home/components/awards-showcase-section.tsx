"use client";

import Link from "next/link";
import { HefIcon, type IconName } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn } from "@/components/animations";
import { cn } from "@/lib/utils";
import { TranslatedText, UiText } from "@/features/i18n/client";
import type { AwardCategory } from "@/features/awards";
import type { AwardShowcase } from "../types/home.types";

interface AwardsShowcaseSectionProps {
  award: AwardShowcase;
  categories: AwardCategory[];
}

export function AwardsShowcaseSection({ award, categories }: AwardsShowcaseSectionProps) {
  const regulationsUrl = award.regulationsUrl.startsWith("#")
    ? `/awards${award.regulationsUrl}`
    : award.regulationsUrl;

  return (
    <div className="grid gap-8 lg:grid-cols-2 xl:gap-10">
      <FadeIn
        direction="up"
        className="flex min-w-0 flex-col gap-5 rounded-2xl border border-[#C29B57] bg-linear-to-br from-[#0D4838] via-[#073327] to-[#041D16] p-6 text-white shadow-lg sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Badge className="bg-[#C29B57] px-3 py-1 text-xs font-bold tracking-wider text-[#292929] uppercase">
            <TranslatedText>{award.badge}</TranslatedText>
          </Badge>
          <span className="flex items-center gap-1 text-xs font-semibold text-[#E4C788]">
            <HefIcon name="Clock" size="xs" aria-hidden="true" />
            <UiText> Hạn đề cử: </UiText>
            <TranslatedText>{award.nominationDeadline}</TranslatedText>
          </span>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-serif text-2xl leading-snug font-bold text-[#F5EFE5] sm:text-3xl">
            <TranslatedText>{award.awardName}</TranslatedText>
          </h2>
          <p className="text-xs font-medium text-[#E4C788] italic sm:text-sm">
            &ldquo;<TranslatedText>{award.subtitle}</TranslatedText>&rdquo;
          </p>
        </div>

        <p className="text-sm leading-relaxed text-white/90">
          <TranslatedText>{award.description}</TranslatedText>
        </p>

        {award.criteria.length > 0 && (
          <div className="space-y-2 rounded-xl border border-white/15 bg-white/5 p-4">
            <p className="text-[11px] font-bold tracking-wider text-[#E4C788] uppercase">
              <UiText>Tiêu chí đánh giá</UiText>
            </p>
            <ul className="space-y-2 text-xs text-white/90">
              {award.criteria.map((criterion, index) => (
                <li key={index} className="flex items-start gap-2">
                  <HefIcon
                    name="CircleCheck"
                    variant="gold"
                    size="xs"
                    className="mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <TranslatedText>{criterion}</TranslatedText>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-auto flex flex-wrap gap-3 border-t border-white/15 pt-5">
          <Link
            href={award.nominationUrl}
            className={cn(
              buttonVariants({ size: "lg" }),
              "flex-1 gap-2 bg-[#C29B57] font-bold text-[#292929] hover:bg-[#E4C788]"
            )}
          >
            <HefIcon name="Send" size="xs" aria-hidden="true" />
            <UiText>Nộp hồ sơ đề cử</UiText>
          </Link>
          <Link
            href={regulationsUrl}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "flex-1 gap-2 border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            )}
          >
            <HefIcon name="FileText" variant="gold" size="xs" aria-hidden="true" />
            <UiText>Xem quy chế giải thưởng</UiText>
          </Link>
        </div>
      </FadeIn>

      <FadeIn direction="up" className="flex min-w-0 flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
          <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
            <UiText>Hạng mục đề cử</UiText>
          </h2>
          <Link
            href="/awards#hang-muc"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D4838] hover:underline dark:text-[#C29B57]"
          >
            <UiText>Xem tất cả hạng mục</UiText>
            <HefIcon name="ArrowRight" size="xs" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid flex-1 gap-3 sm:grid-cols-2">
          {categories.map((category) => (
            <li
              key={category.id}
              className="flex gap-3 rounded-xl border border-border bg-card p-4 sm:items-start"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#C29B57]/15">
                <HefIcon
                  name={category.iconName as IconName}
                  variant="jade"
                  size="sm"
                  aria-hidden="true"
                />
              </span>
              <div className="min-w-0 space-y-1">
                <h3 className="text-sm leading-snug font-semibold text-foreground">
                  <TranslatedText>{category.title}</TranslatedText>
                </h3>
                {category.subtitle && (
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    <TranslatedText>{category.subtitle}</TranslatedText>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </FadeIn>
    </div>
  );
}

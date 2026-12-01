"use client";

import Link from "next/link";
import { ArrowRight, Calendar, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { HefIcon } from "@/components/icons";
import { AnimatedCounter } from "@/components/animations";
import { PageHero } from "@/components/common/page-hero";
import { cn } from "@/lib/utils";
import type { HomeHero as HomeHeroType } from "../types/home.types";
import { TranslatedText, useLanguage, useTranslation } from "@/features/i18n/client";

interface HomeHeroProps {
  hero: HomeHeroType;
}

export function HomeHero({ hero }: HomeHeroProps) {
  const language = useLanguage();
  const title = useTranslation(hero.vietnameseTitle || "DIỄN ĐÀN KINH TẾ DI SẢN");
  const subtitle = useTranslation(hero.title || "HERITAGE ECONOMY FORUM");
  const showSubtitle = language?.locale !== "en" || title.toLowerCase() !== subtitle.toLowerCase();
  const metrics = hero.metrics?.length
    ? hero.metrics
    : [
        { value: 500, suffix: "+", label: "Đại biểu dự kiến" },
        { value: 4, prefix: "0", label: "Phiên chuyên đề" },
        { value: 30, suffix: "+", label: "Mô hình di sản" },
      ];
  const HERITAGE_DEFAULT_VIDEO =
    "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/be/Ha_Long_Bay%2C_Vietnam_-_Dec_2024.webm/Ha_Long_Bay%2C_Vietnam_-_Dec_2024.webm.1080p.vp9.webm";

  const primaryVideo =
    hero.videoUrl &&
    hero.videoUrl !== "/videos/heritage-bg.mp4" &&
    hero.videoUrl !== "/videos/test.mp4"
      ? hero.videoUrl
      : HERITAGE_DEFAULT_VIDEO;

  return (
    <PageHero
      video={primaryVideo}
      light
      className="-mt-16 min-h-svh bg-[#F7F5EE] py-20 text-[#132A24] sm:-mt-20 sm:min-h-svh sm:py-24"
      contentClassName="max-w-5xl"
    >
      <div className="space-y-5 rounded-3xl border border-white/60 bg-white/35 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.14)] backdrop-blur-xl sm:space-y-6 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0D4838]/20 bg-white/70 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0D4838] shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C29B57]" />
            <span>
              <TranslatedText>
                {hero.badgeText || "NỀN TẢNG ĐỐI THOẠI & KẾT NỐI QUỐC GIA"}
              </TranslatedText>
            </span>
          </div>
          {showSubtitle && (
            <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#C29B57]">
              {subtitle}
            </span>
          )}
        </div>

        <h1 className="text-balance font-serif text-3xl leading-[1.18] font-bold tracking-[0.02em] text-[#0D4838] sm:text-5xl 2xl:text-[66px]">
          {title}
        </h1>

        <div className="mx-auto max-w-3xl rounded-2xl border border-white/50 bg-white/45 px-4 py-3.5 sm:px-5">
          <p className="font-serif text-base leading-snug font-bold text-[#0D4838] sm:text-lg lg:text-xl">
            &ldquo;<TranslatedText>{hero.slogan}</TranslatedText>&rdquo;
          </p>
        </div>

        <p className="mx-auto max-w-3xl text-pretty font-sans text-sm leading-relaxed text-[#1A332C] sm:text-base lg:text-lg">
          <TranslatedText>{hero.description}</TranslatedText>
        </p>

        <div className="flex flex-col flex-wrap items-center justify-center gap-4 pt-2 sm:flex-row">
          <Link
            href={hero.primaryCta?.href || "/dien-dan"}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 w-full gap-2 border-[#C29B57]/40 bg-[#0D4838] px-7 text-sm font-bold text-white shadow-md hover:bg-[#073327] hover:shadow-lg sm:w-auto sm:px-8 sm:text-base"
            )}
          >
            <HefIcon name="Compass" size="sm" className="text-[#C29B57]" />
            <TranslatedText>{hero.primaryCta?.label || "Khám phá diễn đàn"}</TranslatedText>
          </Link>
          <Link
            href={hero.secondaryCta?.href || "/lien-he?loai=tham-du#contact-form"}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-12 w-full gap-2 border-2 border-[#0D4838]/25 bg-white/90 px-7 text-sm font-bold text-[#0D4838] shadow-xs hover:bg-white hover:text-[#073327] sm:w-auto sm:px-8 sm:text-base"
            )}
          >
            <Calendar className="h-4 w-4 text-[#C29B57]" />
            <TranslatedText>{hero.secondaryCta?.label || "Đăng ký tham dự"}</TranslatedText>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-4 border-t border-[#0D4838]/15 pt-5 sm:gap-8">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className={
                index < metrics.length - 1 ? "border-r border-[#0D4838]/10 pr-2 sm:pr-4" : ""
              }
            >
              <span className="block font-serif text-2xl font-bold text-[#0D4838] sm:text-3xl lg:text-4xl">
                <AnimatedCounter to={metric.value} prefix={metric.prefix} suffix={metric.suffix} />
              </span>
              <span className="mt-0.5 block text-[11px] font-semibold text-[#35534A] sm:text-xs">
                <TranslatedText>{metric.label}</TranslatedText>
              </span>
            </div>
          ))}
        </div>
      </div>
    </PageHero>
  );
}

/**
 * COMPONENT TỔNG HỢP GIAO DIỆN TRANG CHỦ (HOME PAGE VIEW)
 * Tích hợp toàn diện các khối: Hero 2 cột, 05 Trụ cột, Sự kiện nổi bật, Giải thưởng & Dự án, Tin tức, Đối tác, 3 Tuyến chuyển đổi
 */

"use client";

import React from "react";
import { HomeHero } from "./home-hero";
import { IntroPillarsSection } from "./intro-pillars-section";
import { EventHighlightSection } from "./event-highlight-section";
import { AwardsShowcaseSection } from "./awards-showcase-section";
import { FeaturedProjectsSection } from "./featured-projects-section";
import { NewsFeedSection } from "./news-feed-section";
import { PartnersSliderSection } from "./partners-slider-section";
import { ConversionCtaSection } from "./conversion-cta-section";
import type { AwardCategory } from "@/features/awards";
import type { HomePageData } from "../types/home.types";

interface HomePageViewProps {
  initialData: HomePageData;
  awardCategories: AwardCategory[];
}

export function HomePageView({ initialData, awardCategories }: HomePageViewProps) {
  return (
    <div className="w-full flex flex-col">
      {/* 1. HERO 2 CỘT (DESKTOP) / XẾP DỌC (MOBILE) */}
      <HomeHero hero={initialData.hero} />

      {/* 2. GIỚI THIỆU NHANH, VIDEO VÀ 05 TRỤ CỘT */}
      <IntroPillarsSection intro={initialData.quickIntro} pillars={initialData.pillars} />

      {/* 3. KỲ DIỄN ĐÀN NỔI BẬT (BANNER RỘNG + CÁC PHIÊN + CTA) */}
      <EventHighlightSection event={initialData.activeEvent} />

      <section
        id="giai-thuong-noi-bat"
        className="border-b border-border bg-muted/40 py-14 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1840px] px-4 sm:px-8 lg:px-12 xl:px-16 2xl:max-w-[1920px] 2xl:px-24">
          <AwardsShowcaseSection award={initialData.award} categories={awardCategories} />
        </div>
      </section>

      <section id="du-an-noi-bat" className="border-b border-border bg-background py-14 sm:py-20">
        <div className="mx-auto w-full max-w-[1840px] px-4 sm:px-8 lg:px-12 xl:px-16 2xl:max-w-[1920px] 2xl:px-24">
          <FeaturedProjectsSection projects={initialData.featuredProjects} />
        </div>
      </section>

      {/* 5. TIN TỨC & GÓC CHUYÊN GIA */}
      <NewsFeedSection
        featuredNews={initialData.featuredNews}
        latestNews={initialData.latestNews}
      />

      {/* 6. ĐỐI TÁC ĐỒNG HÀNH (DẢI LOGO PHÂN NHÓM) */}
      <PartnersSliderSection partners={initialData.partners} />

      {/* 7. KHỐI CUỐI: CÙNG KIẾN TẠO GIÁ TRỊ DI SẢN & 3 TUYẾN CHUYỂN ĐỔI */}
      <ConversionCtaSection />
    </div>
  );
}

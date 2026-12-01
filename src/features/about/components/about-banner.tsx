/**
 * COMPONENT: BANNER CHO TRANG GIỚI THIỆU
 * Đáp ứng Wireframe Desktop & Mobile với nhận diện thương hiệu HEF
 */

"use client";

import { PageHero, pageHeroDescription, pageHeroTitle } from "@/components/common/page-hero";
import { BrandLogo, HefIcon } from "@/components/icons";
import type { AboutTab } from "../hooks/use-about";
import { UiText, TranslatedText } from "@/features/i18n/client";

interface AboutBannerProps {
  activeTab?: AboutTab;
  onSelectTab?: (tab: AboutTab) => void;
  lastUpdated?: string;
}

export function AboutBanner({ lastUpdated }: AboutBannerProps) {
  return (
    <PageHero contentClassName="space-y-4">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C29B57]/20 border border-[#C29B57]/40 text-[#C29B57] text-xs font-semibold mb-4 backdrop-blur-xs">
        <HefIcon name="ShieldCheck" size="xs" variant="gold" />
        <span>
          <UiText>ĐỀ ÁN DIỄN ĐÀN KINH TẾ DI SẢN (HEF) • MỤC 06</UiText>
        </span>
      </div>

      <h1 className={pageHeroTitle}>
        <UiText>GIỚI THIỆU – VỀ DIỄN ĐÀN</UiText>
      </h1>

      <p className={pageHeroDescription}>
        <TranslatedText>
          Nền tảng kết nối liên ngành nhằm nghiên cứu, nhận diện và phát huy các giá trị di sản
          trong phát triển kinh tế, văn hóa và xã hội; lấy di sản làm nguồn lực sáng tạo và cộng
          đồng làm chủ thể phát triển.
        </TranslatedText>
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-white/70">
        <span className="flex items-center gap-1.5">
          <BrandLogo size="sm" showSubtitle={false} className="scale-75" />
          <span>
            <UiText>Cơ cấu tổ chức chính thức</UiText>
          </span>
        </span>
        <span>•</span>
        <span>
          <UiText>Áp dụng từ 03/11/2026</UiText>
        </span>
        {lastUpdated && (
          <>
            <span>•</span>
            <span>
              <UiText>Ngày cập nhật: </UiText>
              {lastUpdated}
            </span>
          </>
        )}
      </div>
    </PageHero>
  );
}

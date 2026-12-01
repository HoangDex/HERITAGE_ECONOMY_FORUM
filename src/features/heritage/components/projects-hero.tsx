import Link from "next/link";
import { PageHero, pageHeroDescription, pageHeroTitle } from "@/components/common/page-hero";
import { HefIcon } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UiText, TranslatedText } from "@/features/i18n/client";
import { cn } from "@/lib/utils";

export function ProjectsHero() {
  return (
    <PageHero contentClassName="space-y-5">
      <div className="flex flex-wrap justify-center gap-2">
        <Badge className="bg-[#0D4838] px-3 py-1 text-white">
          <UiText>Cơ Sở Dữ Liệu Thực Tiễn</UiText>
        </Badge>
        <Badge variant="outline" className="border-white/65 bg-white/10 text-white">
          <UiText>Mô Hình Điển Hình</UiText>
        </Badge>
      </div>

      <h1 className={pageHeroTitle}>
        <UiText>Danh Mục Dự Án & Sáng Kiến Kinh Tế Di Sản</UiText>
      </h1>

      <p className={pageHeroDescription}>
        <TranslatedText>
          Khám phá những dự án và mô hình góp phần bảo tồn, làm mới và phát huy nguồn lực di sản
          thông qua sáng tạo, công nghệ, kinh tế cộng đồng và hợp tác liên ngành.
        </TranslatedText>
      </p>

      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/contact?loai=du-an#contact-form"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-auto min-h-10 max-w-full gap-2 bg-[#F5EFE5] px-4 py-2 whitespace-normal text-[#0D4838] hover:bg-white"
          )}
        >
          <HefIcon name="PlusCircle" size="sm" aria-hidden="true" />
          <UiText>Gửi Đề Xuất Dự Án Mới</UiText>
          <HefIcon name="ArrowRight" size="sm" aria-hidden="true" />
        </Link>
        <a
          href="#danh-muc-du-an"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-auto min-h-10 max-w-full gap-2 border-white/70 bg-white/10 px-4 py-2 whitespace-normal text-white hover:bg-white/20 hover:text-white"
          )}
        >
          <HefIcon name="Compass" size="sm" aria-hidden="true" />
          <UiText>Khám Phá Các Nhóm Dự Án</UiText>
        </a>
      </div>

      <p className="mx-auto flex max-w-2xl items-center justify-center gap-2 text-xs text-white/90">
        <HefIcon name="ShieldCheck" size="sm" variant="gold" aria-hidden="true" />
        <span>
          <TranslatedText>
            100% dự án trong danh mục đều được Ban Thư ký thẩm định thực địa và kiểm chứng số liệu
            kinh tế.
          </TranslatedText>
        </span>
      </p>
    </PageHero>
  );
}

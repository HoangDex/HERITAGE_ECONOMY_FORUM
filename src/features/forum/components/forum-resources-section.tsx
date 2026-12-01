/**
 * COMPONENT: FORUM RESOURCES SECTION (THƯ VIỆN & TÀI LIỆU THEO ĐÚNG WIREFRAME PRD)
 * Hỗ trợ danh sách file tải có dung lượng & loại file.
 */

"use client";

import { useState } from "react";
import { FileText, Download, Sparkles, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FadeIn, StaggerContainer, StaggerItem, InteractiveCard } from "@/components/animations";
import type { ForumResource } from "../types/forum-edition.types";
import { UiText, TranslatedText } from "@/features/i18n/client";

interface ForumResourcesSectionProps {
  resources: ForumResource[];
}

type TabType = "all" | "ky-yeu" | "tham-luan";

export function ForumResourcesSection({ resources }: ForumResourcesSectionProps) {
  const [activeTab, setActiveTab] = useState<TabType>("all");

  const filteredResources = resources.filter((res) => {
    if (activeTab === "all") return true;
    if (activeTab === "ky-yeu") return res.category === "ky-yeu" || res.category === "bao-cao";
    return res.category === "tham-luan" || res.category === "chuong-trinh";
  });

  return (
    <section
      id="tai-lieu"
      className="py-12 sm:py-16 bg-[#FDFBF7] border-t border-[#dfd7c8] scroll-mt-28"
    >
      <div className="container mx-auto px-4 sm:px-8 max-w-6xl space-y-8">
        {/* Header mục tài liệu */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <FadeIn direction="up" className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#C29B57]/15 text-[#0D4838]">
              <Sparkles className="w-3.5 h-3.5 text-[#C29B57]" />
              <span>
                <UiText>Thư Viện & Tài Liệu</UiText>
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#132A24] tracking-tight">
              <UiText>Kỷ Yếu, Tham Luận & Tư Liệu</UiText>
            </h2>
            <p className="text-sm text-[#5c554b] max-w-xl">
              <TranslatedText>
                Tài liệu chính thức được phép công bố và kỷ yếu nghiên cứu có chỉ số ISBN.
              </TranslatedText>
            </p>
          </FadeIn>

          {/* Bộ lọc tab tinh gọn */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar shrink-0 text-xs">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={`px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
                activeTab === "all"
                  ? "bg-[#0D4838] text-white shadow-2xs"
                  : "bg-white text-[#5c554b] border border-[#dfd7c8] hover:border-[#0D4838]"
              }`}
            >
              <UiText>Tất cả</UiText>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("ky-yeu")}
              className={`px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
                activeTab === "ky-yeu"
                  ? "bg-[#0D4838] text-white shadow-2xs"
                  : "bg-white text-[#5c554b] border border-[#dfd7c8] hover:border-[#0D4838]"
              }`}
            >
              <UiText>Kỷ yếu & Báo cáo</UiText>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("tham-luan")}
              className={`px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
                activeTab === "tham-luan"
                  ? "bg-[#0D4838] text-white shadow-2xs"
                  : "bg-white text-[#5c554b] border border-[#dfd7c8] hover:border-[#0D4838]"
              }`}
            >
              <UiText>Tham luận</UiText>
            </button>
          </div>
        </div>

        {/* Danh sách File Tải (Wireframe Mobile & Desktop) */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {filteredResources.map((res) => (
            <StaggerItem key={res.id}>
              <InteractiveCard className="flex items-center justify-between p-4 bg-white rounded-xl border border-[#dfd7c8] shadow-2xs hover:border-[#0D4838] transition-colors gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2.5 bg-[#0D4838]/10 rounded-lg text-[#0D4838] shrink-0">
                    {res.category === "ky-yeu" ? (
                      <BookOpen className="w-5 h-5 text-[#C29B57]" />
                    ) : (
                      <FileText className="w-5 h-5 text-[#C29B57]" />
                    )}
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className="text-[9px] font-bold uppercase border-[#C29B57] text-[#0D4838] px-1.5 py-0"
                      >
                        {res.type.toUpperCase()}
                      </Badge>
                      <span className="text-[11px] text-[#5c554b]">{res.fileSize}</span>
                      {res.category === "ky-yeu" && (
                        <span className="text-[10px] font-mono text-[#C29B57] font-semibold">
                          ISBN
                        </span>
                      )}
                    </div>
                    <h3 className="text-xs sm:text-sm font-serif font-bold text-[#132A24] truncate">
                      <TranslatedText>{res.title}</TranslatedText>
                    </h3>
                  </div>
                </div>

                <div className="shrink-0">
                  <a
                    href={res.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-[#0D4838] text-[#0D4838] hover:bg-[#0D4838] hover:text-white transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">
                      <UiText>Tải về</UiText>
                    </span>
                  </a>
                </div>
              </InteractiveCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

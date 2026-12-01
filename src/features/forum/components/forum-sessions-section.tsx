"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { HefIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { UiText, TranslatedText, PersonName } from "@/features/i18n/client";
import { cn } from "@/lib/utils";
import type { ForumSession } from "../types/forum-edition.types";
import { forumSessionAnchor, forumSessionHref, forumSessionTitle } from "./forum-session-link";

export function ForumSessionsSection({ sessions }: { sessions: ForumSession[] }) {
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(
    sessions[0]?.id ?? null
  );

  useEffect(() => {
    const revealSession = () => {
      const session = sessions.find(({ id }) => forumSessionHref(id) === window.location.hash);
      if (!session) return;

      flushSync(() => setExpandedSessionId(session.id));
      const target = document.getElementById(forumSessionAnchor(session.id));
      target?.querySelector("button")?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: "start" });
    };

    const frame = window.requestAnimationFrame(revealSession);
    window.addEventListener("hashchange", revealSession);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", revealSession);
    };
  }, [sessions]);

  return (
    <section id="cac-phien" className="scroll-mt-28 py-12 sm:py-16">
      <div className="container mx-auto max-w-6xl space-y-8 px-4 sm:px-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#0D4838]/10 px-3 py-1 text-xs font-semibold tracking-wider text-[#0D4838] uppercase">
            <HefIcon name="Sparkles" size="xs" variant="gold" aria-hidden="true" />
            <UiText>Chương Trình Trọng Tâm</UiText>
          </div>
          <h2 className="font-serif text-2xl font-bold tracking-tight text-[#132A24] sm:text-4xl">
            <UiText>04 Phiên Nghị Sự Chuyên Đề</UiText>
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#5c554b]">
            <TranslatedText>
              Chương trình nghị sự đa chủ thể: từ định hướng chiến lược quốc gia, kinh nghiệm thực
              tiễn đến thảo luận mở và tổng kết các cam kết hành động bền vững.
            </TranslatedText>
          </p>
        </div>

        <div className="space-y-4">
          {sessions.map((session) => {
            const isExpanded = expandedSessionId === session.id;
            const hasSpeakers = session.speakers.length > 0;
            const anchor = forumSessionAnchor(session.id);
            const number = String(session.order).padStart(2, "0");

            return (
              <article
                key={session.id}
                id={anchor}
                className={cn(
                  "scroll-mt-28 overflow-hidden rounded-2xl border bg-white shadow-2xs",
                  isExpanded ? "border-[#C29B57] ring-1 ring-[#C29B57]/30" : "border-[#dfd7c8]"
                )}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`${anchor}-details`}
                    onClick={() => setExpandedSessionId(isExpanded ? null : session.id)}
                    className="flex w-full cursor-pointer flex-wrap items-center justify-between gap-3 p-4 text-left transition-colors hover:bg-[#FDFBF7] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0D4838] sm:p-5"
                  >
                    <span className="flex min-w-0 items-start gap-3 sm:items-center">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#0D4838] font-serif text-sm font-bold text-[#E4C788]">
                        {number}
                      </span>
                      <span className="min-w-0 space-y-1">
                        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#5c554b]">
                          <span className="inline-flex items-center gap-1">
                            <HefIcon name="Clock" size="xs" variant="gold" aria-hidden="true" />
                            {session.timeRange}
                          </span>
                          <span className="hidden items-center gap-1 sm:inline-flex">
                            <HefIcon name="MapPin" size="xs" variant="gold" aria-hidden="true" />
                            <TranslatedText>{session.room}</TranslatedText>
                          </span>
                          {!hasSpeakers && !isExpanded && (
                            <span className="rounded-full bg-[#F5EFE5] px-2 py-0.5">
                              <UiText>Chưa có diễn giả</UiText>
                            </span>
                          )}
                        </span>
                        <span className="block font-serif text-base leading-snug font-bold text-[#132A24] sm:text-xl">
                          <TranslatedText>{forumSessionTitle(session.title)}</TranslatedText>
                        </span>
                      </span>
                    </span>
                    <span className="ml-auto flex items-center gap-2 text-xs font-semibold text-[#0D4838]">
                      <UiText>{isExpanded ? "Thu gọn chi tiết" : "Xem chi tiết phiên"}</UiText>
                      <span
                        className={cn("rounded-full bg-[#F7F5EE] p-1", isExpanded && "rotate-180")}
                      >
                        <HefIcon name="ChevronDown" size="xs" aria-hidden="true" />
                      </span>
                    </span>
                  </button>
                </h3>

                <div
                  id={`${anchor}-details`}
                  hidden={!isExpanded}
                  className="space-y-4 border-t border-[#dfd7c8]/60 bg-[#FDFBF7]/40 p-4 sm:p-5"
                >
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-bold tracking-wider text-[#736a5c] uppercase">
                      <UiText>Mục Tiêu & Định Hướng Nội Dung</UiText>
                    </h4>
                    <p className="text-sm leading-relaxed text-[#132A24]">
                      <TranslatedText>{session.description || session.subTitle}</TranslatedText>
                    </p>
                  </div>

                  <div className="space-y-2 border-t border-[#dfd7c8]/50 pt-3">
                    <h4 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#736a5c] uppercase">
                      <HefIcon name="Users" size="xs" variant="gold" aria-hidden="true" />
                      <UiText>Diễn Giả Tham Luận & Tọa Đàm</UiText>
                    </h4>
                    {hasSpeakers ? (
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {session.speakers.map((speaker) => (
                          <li
                            key={speaker.id}
                            className="space-y-1 rounded-xl border border-[#dfd7c8] bg-white p-3"
                          >
                            <div className="flex flex-wrap items-center gap-1.5">
                              <h5 className="text-sm font-semibold text-[#132A24]">
                                <PersonName>{speaker.name}</PersonName>
                              </h5>
                              {speaker.degree && (
                                <Badge className="bg-[#0D4838] px-1.5 py-0 text-white">
                                  <TranslatedText>{speaker.degree}</TranslatedText>
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-[#4A5E57]">
                              <TranslatedText>{speaker.title}</TranslatedText>
                            </p>
                            {speaker.topicSummary && (
                              <p className="text-xs text-[#0D4838] italic">
                                <TranslatedText>{speaker.topicSummary}</TranslatedText>
                              </p>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="rounded-xl bg-[#F5EFE5] px-3 py-2 text-sm text-[#5c554b]">
                        <UiText>Phiên này chưa có diễn giả. Danh sách sẽ được cập nhật sau.</UiText>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5c554b]">
                    <span className="flex items-center gap-1.5">
                      <HefIcon name="MapPin" size="xs" variant="gold" aria-hidden="true" />
                      <span>
                        <UiText>Địa điểm: </UiText>
                        <TranslatedText>{session.room}</TranslatedText>
                      </span>
                    </span>
                    <a
                      href="#tai-lieu"
                      className="flex items-center gap-1 font-semibold text-[#0D4838] hover:underline"
                    >
                      <UiText>Tài liệu tham luận phiên này</UiText>
                      <HefIcon name="ArrowRight" size="xs" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

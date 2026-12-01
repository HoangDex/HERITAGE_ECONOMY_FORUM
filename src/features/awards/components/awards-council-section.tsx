"use client";

import Image from "next/image";
import { Dialog } from "@base-ui/react/dialog";
import { HefIcon } from "@/components/icons";
import { FadeIn, StaggerContainer, StaggerItem, InteractiveCard } from "@/components/animations";
import type { AwardJudge } from "../types/awards.types";
import { TranslatedText, UiText, usePersonNames } from "@/features/i18n/client";
import { AwardsProfileDialog, AwardsProfileTrigger } from "./awards-profile-dialog";

interface AwardsCouncilSectionProps {
  title?: string;
  description?: string;
  judges: AwardJudge[];
}

export function AwardsCouncilSection({ title, description, judges }: AwardsCouncilSectionProps) {
  const { personName, portraitAlt } = usePersonNames();
  return (
    <Dialog.Root<AwardJudge>>
      {({ payload: judge }) => (
        <>
          <section
            id="hoi-dong-tham-dinh"
            className="py-16 bg-gradient-to-b from-[#F7F5EE]/40 via-white to-[#F7F5EE]/40 border-t border-[#dfd7c8]"
          >
            <div className="container mx-auto px-4 sm:px-8 max-w-7xl space-y-12">
              <FadeIn direction="up" className="space-y-3">
                <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#0D4838] tracking-tight">
                  <TranslatedText>{title || ""}</TranslatedText>
                </h2>
                <p className="text-[#4A5E57] max-w-3xl text-sm sm:text-base leading-relaxed">
                  <TranslatedText>{description || ""}</TranslatedText>
                </p>
              </FadeIn>

              <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {judges.map((jd) => (
                  <StaggerItem key={jd.id}>
                    <InteractiveCard className="h-full">
                      <div className="relative rounded-2xl border border-[#dfd7c8] bg-white overflow-hidden shadow-xs hover:shadow-lg transition-all group flex flex-col justify-between h-full hover:border-[#C29B57]">
                        <div>
                          {/* Portrait container flush with top - No white border */}
                          <div className="relative aspect-[4/5] w-full bg-[#dfd7c8]/30 overflow-hidden">
                            <Image
                              src={jd.avatarUrl}
                              alt={portraitAlt(jd.name)}
                              fill
                              className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#041D16]/70 via-transparent to-transparent" />

                            {/* Role Badge */}
                            <div className="absolute top-3 right-3 z-10">
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D4838]/90 text-[#F7F5EE] text-[11px] font-semibold tracking-wide border border-[#C29B57]/60 shadow-md backdrop-blur-md">
                                <HefIcon
                                  name="Sparkles"
                                  size={12}
                                  variant="gold"
                                  className="shrink-0"
                                  aria-hidden="true"
                                />
                                <span>
                                  <TranslatedText>{jd.role}</TranslatedText>
                                </span>
                              </span>
                            </div>
                          </div>

                          <div className="p-5 space-y-1.5">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-lg font-serif font-bold text-[#0D4838] group-hover:text-[#073327] transition-colors leading-snug">
                                {personName(jd.name)}
                              </h3>
                              <HefIcon
                                name="ArrowUpRight"
                                size="sm"
                                variant="jade"
                                className="mt-0.5 shrink-0"
                                aria-hidden="true"
                              />
                            </div>
                            <p className="text-xs font-semibold text-[#132A24]">
                              <TranslatedText>{jd.title}</TranslatedText>
                            </p>
                          </div>
                        </div>

                        <div className="p-5 pt-0">
                          <div className="pt-3 border-t border-[#dfd7c8]/60 flex items-start gap-2 text-xs text-[#4A5E57]">
                            <HefIcon
                              name="Building2"
                              size="xs"
                              variant="gold"
                              className="shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span className="leading-snug">
                              <TranslatedText>{jd.organization}</TranslatedText>
                            </span>
                          </div>
                        </div>
                        <AwardsProfileTrigger payload={jd} name={personName(jd.name)} />
                      </div>
                    </InteractiveCard>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </section>
          {judge && (
            <AwardsProfileDialog
              title={personName(judge.name)}
              badge={<TranslatedText>{judge.role}</TranslatedText>}
              imageUrl={judge.avatarUrl}
              imageAlt={portraitAlt(judge.name)}
              portrait
            >
              {judge.title && (
                <Dialog.Description className="text-sm leading-relaxed font-semibold">
                  <TranslatedText>{judge.title}</TranslatedText>
                </Dialog.Description>
              )}
              {judge.organization && (
                <div className="rounded-xl border border-[#dfd7c8] bg-white px-4 py-3 text-sm">
                  <p className="text-xs text-[#5c554b]">
                    <UiText>Đơn vị công tác:</UiText>
                  </p>
                  <p className="mt-1 leading-relaxed font-semibold text-[#0D4838]">
                    <TranslatedText>{judge.organization}</TranslatedText>
                  </p>
                </div>
              )}
              {judge.bio && (
                <p className="text-sm leading-relaxed text-[#5c554b]">
                  <TranslatedText>{judge.bio}</TranslatedText>
                </p>
              )}
            </AwardsProfileDialog>
          )}
        </>
      )}
    </Dialog.Root>
  );
}

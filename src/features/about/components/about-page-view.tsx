/**
 * COMPONENT TỔNG HỢP GIAO DIỆN TRANG GIỚI THIỆU (ABOUT PAGE VIEW)
 * Tích hợp Banner, Tabs Anchor, Tầm nhìn Sứ mệnh, Hội đồng, Ban Điều hành, Đối tác & Modal chi tiết
 */

"use client";

import {
  PublicPageSections,
  type PublicSectionLayout,
} from "@/features/pages/components/public-page-sections";
import React from "react";
import { AboutBanner } from "./about-banner";
import { VisionMissionSection } from "./vision-mission-section";
import { CouncilSection } from "./council-section";
import { ExecutiveSection } from "./executive-section";
import { PartnersSection } from "./partners-section";
import { PersonDetailDialog } from "./person-detail-dialog";
import { useAbout } from "../hooks/use-about";
import type { AboutPageData } from "../types/about.types";
import type { HomePartner } from "@/features/home";

interface AboutPageViewProps {
  sections?: PublicSectionLayout;
  previewSection?: string;
  banner?: { badge?: string; title?: string; description?: string };
  initialData: AboutPageData;
  homePartners: HomePartner[];
}

export function AboutPageView({ initialData, homePartners, sections, banner, previewSection }: AboutPageViewProps) {
  const { selectedPerson, isModalOpen, openPersonModal, closePersonModal } = useAbout();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <PublicPageSections
        sections={sections}
        previewSection={previewSection}
        blocks={{
          banner: <AboutBanner lastUpdated={initialData.lastUpdated} content={banner} />,
          vision: <VisionMissionSection data={initialData.visionMission} />,
          council: (
            <CouncilSection
              president={initialData.president}
              vicePresidents={initialData.vicePresidents}
              councilMembers={initialData.councilMembers}
              scientificAdvisors={initialData.scientificAdvisors}
              onOpenPersonModal={openPersonModal}
              showFullViewLink={true}
            />
          ),
          executive: (
            <ExecutiveSection
              head={initialData.executiveHead}
              advisor={initialData.executiveAdvisor}
              deputies={initialData.executiveDeputies}
              departments={initialData.executiveDepartments}
              onOpenPersonModal={openPersonModal}
              showFullViewLink={true}
            />
          ),
          partners: <PartnersSection partners={homePartners} />,
        }}
      />
      <PersonDetailDialog person={selectedPerson} isOpen={isModalOpen} onClose={closePersonModal} />
    </div>
  );
}

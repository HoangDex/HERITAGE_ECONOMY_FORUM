import Link from "next/link";
import { AboutPageView } from "@/features/about/components/about-page-view";
import { aboutService } from "@/features/about/services/about.service";
import { AwardsPageView } from "@/features/awards/components/awards-page-view";
import { awardsService } from "@/features/awards/services/awards.service";
import { ContactPageView } from "@/features/contact/components/contact-page-view";
import { contactService } from "@/features/contact/services/contact.service";
import { ForumPageView } from "@/features/forum/components/forum-page-view";
import { forumService } from "@/features/forum/services/forum.service";
import type { ForumEdition } from "@/features/forum/types/forum-edition.types";
import { ProjectsHero } from "@/features/heritage/components/projects-hero";
import { ProjectsDirectoryView } from "@/features/heritage/components/projects-directory-view";
import { heritageService } from "@/features/heritage/services/heritage.service";
import { HomePageView } from "@/features/home/components/home-page-view";
import { homeService } from "@/features/home/services/home.service";
import { TranslatedText } from "@/features/i18n/client";
import { NewsPageView } from "@/features/news/components/news-page-view";
import { newsService } from "@/features/news/services/news.service";
import { publicLinkSchema } from "@/features/site-settings/schemas/site-settings.schema";
import { selectVisibleItems } from "../data/visible-items";
import type { PageEntity } from "../types/page.types";
import { PublicPageSections } from "./public-page-sections";

type CmsPageContentProps = { page: PageEntity; previewSection?: string; forumEdition?: ForumEdition };

export async function CmsPageContent({ page, previewSection, forumEdition }: CmsPageContentProps) {
  const sectionProps = { sections: page.sections, previewSection };

  switch (page.slug) {
    case "home": {
      const awardVisibleIds = page.props.showcase?.awardVisibleIds;
      const [initialData, awards] = await Promise.all([
        homeService.getHomePageData(page),
        awardsService.getAwardsPageData(awardVisibleIds == null ? undefined : { categories: { visibleIds: awardVisibleIds } }),
      ]);
      return <HomePageView {...sectionProps} initialData={initialData} awardCategories={awards.categories} />;
    }
    case "about": {
      const [initialData, homePartners] = await Promise.all([
        aboutService.getAboutPageData(page.props),
        homeService.getPartners(page.props.partners),
      ]);
      return <AboutPageView {...sectionProps} banner={page.props.banner} initialData={initialData} homePartners={homePartners} />;
    }
    case "forum": {
      const [edition, partners] = await Promise.all([
        forumEdition ?? forumService.getActiveEdition(page.props),
        homeService.getPartners(page.props.partners),
      ]);
      const sponsors = partners.filter(({ category }) => category === "STRATEGIC" || category === "MEDIA");
      return <ForumPageView {...sectionProps} edition={edition} sponsors={sponsors} content={page.props} />;
    }
    case "awards":
      return <AwardsPageView {...sectionProps} data={await awardsService.getAwardsPageData(page.props)} />;
    case "news":
      return <NewsPageView {...sectionProps} data={await newsService.getNewsPageData(page.props)} />;
    case "contact":
      return <ContactPageView {...sectionProps} data={await contactService.getContactPageData(page.props)} />;
    case "projects": {
      const projects = await heritageService.getProjects();
      const visibleIds = page.props.directory?.visibleIds;
      const cta = page.props.cta;
      const proposal = !cta || cta.isVisible === false
        ? null : Array.isArray(cta.actions) ? cta.actions[0] ?? null : undefined;
      const hero = <ProjectsHero content={page.props.hero} proposal={proposal} />;
      return (
        <div className="space-y-0 pb-16">
          <PublicPageSections
            {...sectionProps}
            blocks={{
              hero,
              ...(previewSection === "cta" ? { cta: hero } : {}),
              directory: <ProjectsDirectoryView initialProjects={selectVisibleItems(projects, visibleIds, ({ id, slug }) => [id, slug])} curated={visibleIds != null} />,
            }}
          />
        </div>
      );
    }
    default:
      return <CustomPageContent page={page} previewSection={previewSection} />;
  }
}

function CustomPageContent({ page, previewSection }: CmsPageContentProps) {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-8">
      {!previewSection && (
        <header className="space-y-3">
          <h1 className="font-serif text-3xl font-bold text-brand-primary-text sm:text-5xl">
            <TranslatedText>{page.title}</TranslatedText>
          </h1>
          {page.description && (
            <p className="leading-relaxed">
              <TranslatedText>{page.description}</TranslatedText>
            </p>
          )}
        </header>
      )}
      {page.sections
        .filter(({ id, isVisible }) => previewSection ? id === previewSection : isVisible)
        .map(({ id, title, subtitle, props }) => (
          <section key={id} data-cms-preview-block={previewSection ? "" : undefined} className="space-y-3 rounded-2xl border border-border bg-card p-6">
            {title && (
              <h2 className="font-serif text-2xl font-bold text-brand-primary-text">
                <TranslatedText>{title}</TranslatedText>
              </h2>
            )}
            {subtitle && (
              <p className="font-medium">
                <TranslatedText>{subtitle}</TranslatedText>
              </p>
            )}
            {props.description && (
              <p className="whitespace-pre-wrap">
                <TranslatedText>{props.description}</TranslatedText>
              </p>
            )}
            {props.cards?.map((card, index) => (
              <div key={index} className="space-y-1 border-t border-border pt-3">
                <h3 className="font-semibold">
                  <TranslatedText>{card.title}</TranslatedText>
                </h3>
                <p>
                  <TranslatedText>{card.description}</TranslatedText>
                </p>
              </div>
            ))}
            {props.actions?.map((action, index) => {
              const link = publicLinkSchema.safeParse(action.href);
              return (
                link.success && (
                  <Link
                    key={index}
                    className="mr-3 inline-block font-semibold text-brand-primary-text underline"
                    href={link.data}
                  >
                    <TranslatedText>{action.label}</TranslatedText>
                  </Link>
                )
              );
            })}
          </section>
        ))}
    </div>
  );
}

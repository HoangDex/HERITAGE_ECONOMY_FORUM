"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { UiText, TranslatedText, usePersonNames } from "@/features/i18n/client";
import { cn } from "@/lib/utils";
import type { Person } from "../types/about.types";

interface PeopleSectionProps {
  id: string;
  title: string;
  lead: Person;
  leadTitle: string;
  groups: { title: string; people: Person[] }[];
  onOpenPersonModal: (person: Person) => void;
  fullView?: { href: string; label: string };
  className: string;
}

function PersonCard({
  person,
  onOpen,
  featured = false,
}: {
  person: Person;
  onOpen: (person: Person) => void;
  featured?: boolean;
}) {
  const { personName, portraitAlt } = usePersonNames();

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => onOpen(person)}
      className={cn(
        "flex h-full w-full min-w-0 cursor-pointer items-center gap-3 rounded-xl border p-3 text-left transition-colors hover:border-[#C29B57] hover:bg-[#FDFBF7] focus-visible:ring-2 focus-visible:ring-[#0D4838] focus-visible:ring-offset-2 focus-visible:outline-none",
        featured ? "border-[#C29B57]/65 bg-[#FDFBF7]" : "border-[#dfd7c8] bg-white"
      )}
    >
      <span className="relative aspect-[4/5] w-12 shrink-0 overflow-hidden rounded-lg bg-[#F7F5EE]">
        <Image
          src={person.avatarUrl}
          alt={portraitAlt(person.fullName, person.altText || person.fullName)}
          fill
          sizes="48px"
          className="object-cover"
        />
      </span>
      <span className="min-w-0 space-y-0.5">
        <span className="block text-sm leading-snug font-bold wrap-break-word text-[#0D4838]">
          {personName(person.fullName)}
        </span>
        <span className="block text-xs leading-snug wrap-break-word text-[#4A5E57]">
          <TranslatedText>{person.positionTitle}</TranslatedText>
        </span>
      </span>
    </button>
  );
}

export function PeopleSection({
  id,
  title,
  lead,
  leadTitle,
  groups,
  onOpenPersonModal,
  fullView,
  className,
}: PeopleSectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-28 border-[#dfd7c8] py-10 sm:py-14", className)}>
      <div className="mx-auto w-full max-w-[1840px] space-y-6 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:max-w-[1920px] 2xl:px-24">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dfd7c8] pb-4">
          <h2 className="font-serif text-2xl font-bold text-[#0D4838] sm:text-4xl">
            <UiText>{title}</UiText>
          </h2>
          {fullView && (
            <Link
              href={fullView.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "gap-2 border-[#0D4838] text-[#0D4838] hover:bg-[#0D4838]/10"
              )}
            >
              <UiText>{fullView.label}</UiText>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="mx-auto max-w-7xl space-y-6">
          <div className="mx-auto w-full max-w-72 space-y-3">
            <h3 className="text-center text-sm font-semibold text-[#0D4838]">
              <UiText>{leadTitle}</UiText>
            </h3>
            <PersonCard person={lead} onOpen={onOpenPersonModal} featured />
          </div>
          {groups
            .filter(({ people }) => people.length > 0)
            .map(({ title, people }) => (
              <div key={title} className="space-y-3">
                <h3 className="text-center text-sm font-semibold text-[#0D4838]">
                  <UiText>{title}</UiText>
                </h3>
                <ul className="flex flex-wrap justify-center gap-3">
                  {people.map((person) => (
                    <li key={person.id} className="w-full min-w-0 max-w-72 sm:w-64 xl:w-68">
                      <PersonCard person={person} onOpen={onOpenPersonModal} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}

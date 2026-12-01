import { z } from "zod";
import { forumSessionItemSchema } from "@/features/pages/schemas/sections/forum-sections.schema";
import type { MasterDataSpeaker } from "@/features/pages/types/master-data.types";
import type { UniversalSectionProps } from "@/features/pages/types/page.types";
import type { Speaker } from "../types/forum-edition.types";
import { HEF_2026_EDITION } from "./forum-fallback.data";

const legacySessionsSchema = z.array(forumSessionItemSchema);

export function toForumSpeaker(speaker: MasterDataSpeaker): Speaker {
  return {
    id: speaker.id,
    name: speaker.name,
    degree: speaker.degree || undefined,
    title: speaker.title,
    organization: speaker.organization,
    avatarUrl: speaker.avatarUrl,
    bio: speaker.bio || "",
    sessionTitle: "",
    topicSummary: "",
    slug: speaker.slug,
  };
}

export function getForumSessionAssignments(section?: UniversalSectionProps) {
  const legacy = legacySessionsSchema.safeParse(section?.sessions);
  const sessions =
    legacy.success && legacy.data.length
      ? legacy.data
      : HEF_2026_EDITION.sessions.map((session) => ({ ...session, speakers: [] }));

  return sessions.map((session) => {
    const ids =
      section?.speakerIdsBySession?.[session.id] ?? section?.cards?.[session.order - 1]?.ids;
    return {
      session,
      speakerIds: Array.isArray(ids) ? ids : session.speakers.map((speaker) => speaker.id),
    };
  });
}

export function buildForumProgram(
  section: UniversalSectionProps | undefined,
  catalog: Speaker[],
  featuredIds: Array<string | number>
) {
  const assignments = getForumSessionAssignments(section);
  const profiles = [
    ...catalog,
    ...assignments.flatMap(({ session }) => session.speakers),
    ...HEF_2026_EDITION.speakers,
  ];
  const byId = new Map<string, Speaker>();
  const bySlug = new Map<string, Speaker>();

  for (const speaker of profiles) {
    const slug = speaker.slug.trim().toLowerCase();
    const canonical = bySlug.get(slug) ?? byId.get(speaker.id) ?? speaker;
    if (!byId.has(speaker.id)) byId.set(speaker.id, canonical);
    if (slug && !bySlug.has(slug)) bySlug.set(slug, canonical);
  }

  const resolveSpeaker = (id: string | number) => {
    const key = String(id).trim();
    return (
      byId.get(key) ?? bySlug.get(key.toLowerCase()) ?? byId.get(key.replace(/^spk_(\d+)$/, "$1"))
    );
  };
  const resolveSpeakers = (ids: Array<string | number>) =>
    Array.from(new Set(ids.map(resolveSpeaker).filter((speaker) => speaker !== undefined)));

  const sessionTitles = new Map<string, string[]>();
  const sessions = assignments.map(({ session, speakerIds }) => {
    const topics = new Map(
      session.speakers.map((speaker) => [resolveSpeaker(speaker.id)?.id, speaker.topicSummary])
    );
    const speakers = resolveSpeakers(speakerIds).map((speaker) => {
      const titles = sessionTitles.get(speaker.id) ?? [];
      sessionTitles.set(speaker.id, [...titles, session.title]);
      return {
        ...speaker,
        sessionTitle: session.title,
        topicSummary: topics.get(speaker.id) || speaker.topicSummary,
      };
    });

    return { ...session, speakers };
  });
  const selected = resolveSpeakers(featuredIds);
  const speakers = resolveSpeakers([
    ...(selected.length ? selected : catalog).map(({ id }) => id),
    ...sessions.flatMap((session) => session.speakers.map(({ id }) => id)),
    ...HEF_2026_EDITION.speakers.map(({ id }) => id),
  ]).map((speaker) => ({
    ...speaker,
    sessionTitle: sessionTitles.get(speaker.id)?.join(" · ") ?? "",
  }));

  return { sessions, speakers };
}

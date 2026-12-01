/**
 * LAYER 3: DATA ACCESS / REPOSITORY CHO KỲ DIỄN ĐÀN (FORUM EDITIONS)
 * Cung cấp dữ liệu chuẩn mực theo Đề án Mục 07. DIỄN ĐÀN – FORUM
 */

import type { ForumEdition, IForumRepository } from "../types/forum-edition.types";
import { pageRepository } from "@/features/pages/repositories/page.repository";
import { masterDataRepository } from "@/features/pages/repositories/master-data.repository";

import { HEF_2026_EDITION } from "../data/forum-fallback.data";
import { buildForumProgram, toForumSpeaker } from "../data/forum-program";

export class ForumEditionRepository implements IForumRepository {
  async getEditionByYear(year: number): Promise<ForumEdition | null> {
    if (year === 2026) {
      try {
        const page = await pageRepository.findBySlug("forum");
        const props = page?.props || {};
        const heroSec = props.hero || {};
        const speakerIds = Array.isArray(props.speakers?.ids) ? props.speakers.ids : [];

        const catalog = (await masterDataRepository.getSpeakers()).map(toForumSpeaker);

        const program = buildForumProgram(
          props.sessions ?? props.FORUM_SESSIONS,
          catalog,
          speakerIds
        );

        const heroStats = Array.isArray(heroSec.stats) ? heroSec.stats : [];

        return {
          ...HEF_2026_EDITION,
          title: heroSec.title || HEF_2026_EDITION.title,
          theme: heroSec.quote || heroSec.subtitle || HEF_2026_EDITION.theme,
          datesText: heroStats[0]?.value || HEF_2026_EDITION.datesText,
          venueName: heroStats[1]?.value || HEF_2026_EDITION.venueName,
          venueAddress: heroStats[2]?.value || HEF_2026_EDITION.venueAddress,
          scaleDescription: heroStats[3]?.value || HEF_2026_EDITION.scaleDescription,
          ...program,
        };
      } catch {
        // Fallback
      }
      return { ...HEF_2026_EDITION, ...buildForumProgram(undefined, [], []) };
    }
    return null;
  }

  async getAllEditions(): Promise<ForumEdition[]> {
    const edition = await this.getEditionByYear(2026);
    return edition ? [edition] : [];
  }
}

export const forumEditionRepository = new ForumEditionRepository();

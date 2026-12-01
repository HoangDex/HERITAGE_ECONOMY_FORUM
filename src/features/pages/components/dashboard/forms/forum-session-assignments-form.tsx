import { getForumSessionAssignments } from "@/features/forum/data/forum-program";
import { HEF_2026_EDITION } from "@/features/forum/data/forum-fallback.data";
import type { MasterDataSpeaker } from "../../../types/master-data.types";
import type { UniversalSectionProps } from "../../../types/page.types";

interface ForumSessionAssignmentsFormProps {
  section: UniversalSectionProps;
  catalog: MasterDataSpeaker[];
  onChange: (key: string, value: unknown) => void;
}

export function ForumSessionAssignmentsForm({
  section,
  catalog,
  onChange,
}: ForumSessionAssignmentsFormProps) {
  const sessions = getForumSessionAssignments(section);
  const options = new Map<string, string>();
  for (const speaker of [
    ...catalog,
    ...sessions.flatMap(({ session }) => session.speakers),
    ...HEF_2026_EDITION.speakers,
  ]) {
    if (!options.has(speaker.id)) options.set(speaker.id, speaker.name);
  }

  return (
    <div className="space-y-3 rounded-xl border border-[#DFD8C8] bg-[#FDFBF7] p-4">
      <h3 className="text-sm font-bold text-[#0D4838]">Phân công diễn giả theo phiên</h3>
      {sessions.map(({ session, speakerIds }) => {
        const selected = speakerIds.map((id) => {
          const key = String(id);
          if (options.has(key)) return key;
          return (
            catalog.find(
              (speaker) => speaker.id === key.replace(/^spk_(\d+)$/, "$1") || speaker.slug === key
            )?.id ?? key
          );
        });
        const choices = new Map(options);
        for (const id of selected) {
          if (!choices.has(id)) choices.set(id, `Diễn giả #${id}`);
        }

        return (
          <details key={session.id} className="rounded-lg border border-[#DFD8C8] bg-white p-3">
            <summary className="cursor-pointer text-xs font-semibold text-[#0D4838]">
              Phiên {session.order} · {session.title} ({new Set(selected).size} diễn giả)
            </summary>
            <ul className="mt-2 max-h-44 space-y-1 overflow-y-auto">
              {Array.from(choices, ([id, name]) => (
                <li key={id}>
                  <label className="flex cursor-pointer items-center gap-2 rounded px-1 py-1 text-xs text-[#132A24] hover:bg-[#F7F5EE]">
                    <input
                      type="checkbox"
                      checked={selected.includes(id)}
                      className="size-4 accent-[#0D4838]"
                      onChange={(event) => {
                        const ids = selected.filter((value) => value !== id);
                        if (event.target.checked) ids.push(id);
                        onChange("speakerIdsBySession", {
                          ...section.speakerIdsBySession,
                          [session.id]: Array.from(new Set(ids)),
                        });
                      }}
                    />
                    {name}
                  </label>
                </li>
              ))}
            </ul>
          </details>
        );
      })}
    </div>
  );
}

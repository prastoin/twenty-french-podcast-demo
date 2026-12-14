import { type AppearanceDetails } from 'src/types/appearance-details';
import { type CoSpeaker } from 'src/types/co-speaker';
import { formatPersonName } from 'src/utils/format-person-name.util';

export const summarizeCoSpeakers = (
  appearances: AppearanceDetails[],
  excludedPersonIds: string[],
): CoSpeaker[] => {
  const excluded = new Set(excludedPersonIds);
  const coSpeakers = new Map<string, CoSpeaker>();

  for (const appearance of appearances) {
    for (const speaker of appearance.episode?.speakers ?? []) {
      const person = speaker.person;

      if (person === null || excluded.has(person.id)) {
        continue;
      }

      const coSpeaker = coSpeakers.get(person.id) ?? {
        personId: person.id,
        name: formatPersonName(person.name),
        avatarUrl: person.avatarUrl,
        sharedEpisodesCount: 0,
      };

      coSpeaker.sharedEpisodesCount++;
      coSpeakers.set(person.id, coSpeaker);
    }
  }

  return [...coSpeakers.values()].sort(
    (a, b) => b.sharedEpisodesCount - a.sharedEpisodesCount,
  );
};

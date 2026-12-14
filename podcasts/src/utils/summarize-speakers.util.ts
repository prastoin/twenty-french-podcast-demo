import { type AppearanceDetails } from 'src/types/appearance-details';
import { type CoSpeaker } from 'src/types/co-speaker';
import { formatPersonName } from 'src/utils/format-person-name.util';

export const summarizeSpeakers = (
  appearances: AppearanceDetails[],
): CoSpeaker[] => {
  const speakers = new Map<string, CoSpeaker>();

  for (const { person } of appearances) {
    if (person === null) {
      continue;
    }

    const speaker = speakers.get(person.id) ?? {
      personId: person.id,
      name: formatPersonName(person.name),
      avatarUrl: person.avatarUrl,
      sharedEpisodesCount: 0,
    };

    speaker.sharedEpisodesCount++;
    speakers.set(person.id, speaker);
  }

  return [...speakers.values()].sort(
    (a, b) => b.sharedEpisodesCount - a.sharedEpisodesCount,
  );
};

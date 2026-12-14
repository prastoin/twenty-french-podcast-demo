import { type AppearanceDetails } from 'src/types/appearance-details';
import { type OtherShowsByPerson } from 'src/types/other-shows-by-person';
import { summarizeShows } from 'src/utils/summarize-shows.util';

export const groupOtherShowsByPerson = ({
  appearances,
  currentEpisodeId,
}: {
  appearances: AppearanceDetails[];
  currentEpisodeId: string;
}): OtherShowsByPerson => {
  const appearancesByPerson = new Map<string, AppearanceDetails[]>();

  for (const appearance of appearances) {
    if (
      appearance.person === null ||
      appearance.episode?.id === currentEpisodeId
    ) {
      continue;
    }

    appearancesByPerson.set(appearance.person.id, [
      ...(appearancesByPerson.get(appearance.person.id) ?? []),
      appearance,
    ]);
  }

  return Object.fromEntries(
    [...appearancesByPerson.entries()].map(([personId, personAppearances]) => [
      personId,
      summarizeShows(personAppearances),
    ]),
  );
};

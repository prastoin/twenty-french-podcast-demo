import { type AppearanceDetails } from 'src/types/appearance-details';
import { type ShowSummary } from 'src/types/show-summary';

export const summarizeShows = (
  appearances: AppearanceDetails[],
): ShowSummary[] => {
  const shows = new Map<string, ShowSummary>();

  for (const appearance of appearances) {
    const podcast = appearance.episode?.podcast;

    if (podcast === null || podcast === undefined) {
      continue;
    }

    const show = shows.get(podcast.id) ?? {
      podcastId: podcast.id,
      name: podcast.name ?? 'Untitled podcast',
      coverImageUrl: podcast.coverImageUrl,
      appearancesCount: 0,
    };

    show.appearancesCount++;
    shows.set(podcast.id, show);
  }

  return [...shows.values()].sort(
    (a, b) => b.appearancesCount - a.appearancesCount,
  );
};

export const buildSpeakerDetectionPrompt = ({
  podcastName,
  podcastAuthor,
  episodeTitle,
  showNotes,
}: {
  podcastName: string;
  podcastAuthor: string;
  episodeTitle: string;
  showNotes: string;
}): string =>
  [
    `Podcast: ${podcastName}`,
    `Podcast author / usual hosts: ${podcastAuthor || 'unknown'}`,
    `Episode title: ${episodeTitle}`,
    '',
    'Show notes:',
    showNotes.slice(0, 3500),
  ].join('\n');

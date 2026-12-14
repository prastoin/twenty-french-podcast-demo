export const buildAppearanceName = ({
  personName,
  podcastName,
}: {
  personName: string;
  podcastName: string;
}): string => `${personName} on ${podcastName}`;

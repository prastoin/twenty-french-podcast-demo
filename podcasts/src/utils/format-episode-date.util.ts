export const formatEpisodeDate = (isoDate: string | null): string =>
  isoDate === null
    ? ''
    : new Date(isoDate).toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });

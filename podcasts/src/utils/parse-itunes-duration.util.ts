// itunes:duration is either raw seconds ("3725") or a clock ("1:02:05" / "62:05").
export const parseItunesDurationToMinutes = (
  duration: string | null,
): number | null => {
  if (duration === null || duration.trim() === '') {
    return null;
  }

  const parts = duration.trim().split(':').map(Number);

  if (parts.some((part) => Number.isNaN(part))) {
    return null;
  }

  const seconds = parts.reduce((total, part) => total * 60 + part, 0);

  return Math.round(seconds / 60);
};

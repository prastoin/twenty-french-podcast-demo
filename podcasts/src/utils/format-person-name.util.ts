export const formatPersonName = (
  name:
    | { firstName?: string | null; lastName?: string | null }
    | null
    | undefined,
): string =>
  [name?.firstName, name?.lastName].filter(Boolean).join(' ') || 'Unknown';

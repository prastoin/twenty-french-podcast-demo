type AppearanceSearchFilter = {
  and?: AppearanceSearchFilter[];
  or?: AppearanceSearchFilter[];
  person?: {
    name: {
      firstName?: { ilike: string };
      lastName?: { ilike: string };
    };
  };
  company?: { name: { ilike: string } };
  podcastId?: { in: string[] };
};

const toTokens = (value: string) =>
  value
    .split(/\s+/)
    .map((token) => token.trim())
    .filter((token) => token.length > 1);

export const buildAppearanceSearchFilter = ({
  personName,
  companyName,
  podcastIds,
}: {
  personName: string | null;
  companyName: string | null;
  podcastIds: string[] | null;
}): AppearanceSearchFilter => {
  const conditions: AppearanceSearchFilter[] = [];

  for (const token of toTokens(personName ?? '')) {
    conditions.push({
      or: [
        { person: { name: { firstName: { ilike: `%${token}%` } } } },
        { person: { name: { lastName: { ilike: `%${token}%` } } } },
      ],
    });
  }

  if (companyName !== null && companyName.trim() !== '') {
    conditions.push({
      company: { name: { ilike: `%${companyName.trim()}%` } },
    });
  }

  if (podcastIds !== null) {
    conditions.push({ podcastId: { in: podcastIds } });
  }

  return { and: conditions };
};

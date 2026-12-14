import { type CoreSchema } from 'twenty-client-sdk/core';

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
}): CoreSchema.AppearanceFilterInput => {
  const conditions: CoreSchema.AppearanceFilterInput[] = [];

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

import { type DetectedSpeaker } from 'src/types/detected-speaker';

const MAX_SPEAKERS_PER_EPISODE = 8;

const toNullableString = (value: unknown): string | null =>
  typeof value === 'string' && value.trim() !== '' ? value.trim() : null;

const extractJsonArray = (text: string): unknown => {
  const start = text.indexOf('[');
  const end = text.lastIndexOf(']');

  if (start === -1 || end <= start) {
    return [];
  }

  try {
    return JSON.parse(text.slice(start, end + 1));
  } catch {
    return [];
  }
};

const toDomain = (value: unknown): string | null => {
  const domain = toNullableString(value)
    ?.replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/.*$/, '')
    .toLowerCase();

  return domain !== undefined && /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(domain)
    ? domain
    : null;
};

// Agent output is untrusted: keep only well-formed, two-word-or-more names.
export const parseDetectedSpeakers = (agentText: string): DetectedSpeaker[] => {
  const parsed = extractJsonArray(agentText);

  if (!Array.isArray(parsed)) {
    return [];
  }

  const seenNames = new Set<string>();

  return parsed
    .map((item): DetectedSpeaker | null => {
      if (typeof item !== 'object' || item === null) {
        return null;
      }

      const record = item as Record<string, unknown>;
      const name = toNullableString(record.name)?.replace(/\s+/g, ' ');

      if (
        name === undefined ||
        name.split(' ').length < 2 ||
        name.length > 80
      ) {
        return null;
      }

      return {
        name,
        role: record.role === 'HOST' ? 'HOST' : 'GUEST',
        jobTitle: toNullableString(record.jobTitle),
        company: toNullableString(record.company),
        companyDomain: toDomain(record.companyDomain),
        topic: toNullableString(record.topic),
      };
    })
    .filter((speaker): speaker is DetectedSpeaker => {
      if (speaker === null || seenNames.has(speaker.name.toLowerCase())) {
        return false;
      }

      seenNames.add(speaker.name.toLowerCase());

      return true;
    })
    .slice(0, MAX_SPEAKERS_PER_EPISODE);
};

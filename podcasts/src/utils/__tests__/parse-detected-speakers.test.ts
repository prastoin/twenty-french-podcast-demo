import { describe, expect, it } from 'vitest';

import { parseDetectedSpeakers } from 'src/utils/parse-detected-speakers.util';

describe('parseDetectedSpeakers', () => {
  it('parses a fenced JSON array and normalizes fields', () => {
    const speakers = parseDetectedSpeakers(
      'Here you go:\n```json\n[{"name":" Quentin  Adam ","role":"GUEST","jobTitle":"CEO","company":"Clever Cloud","companyDomain":"https://www.clever-cloud.com/","topic":"Cloud souverain"}]\n```',
    );

    expect(speakers).toEqual([
      {
        name: 'Quentin Adam',
        role: 'GUEST',
        jobTitle: 'CEO',
        company: 'Clever Cloud',
        companyDomain: 'clever-cloud.com',
        topic: 'Cloud souverain',
      },
    ]);
  });

  it('drops single-word names, duplicates and invalid domains', () => {
    const speakers = parseDetectedSpeakers(
      JSON.stringify([
        { name: 'Micode', role: 'HOST' },
        { name: 'Bruno Soulez', role: 'HOST', companyDomain: 'not a domain' },
        { name: 'bruno soulez', role: 'GUEST' },
      ]),
    );

    expect(speakers).toEqual([
      {
        name: 'Bruno Soulez',
        role: 'HOST',
        jobTitle: null,
        company: null,
        companyDomain: null,
        topic: null,
      },
    ]);
  });

  it('returns an empty list for unparsable output', () => {
    expect(parseDetectedSpeakers('no speakers here')).toEqual([]);
    expect(parseDetectedSpeakers('[not json]')).toEqual([]);
  });
});

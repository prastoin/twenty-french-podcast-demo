import { describe, expect, it } from 'vitest';

import { splitFullName } from 'src/utils/split-full-name.util';

describe('splitFullName', () => {
  it('keeps compound first names and multi-word last names', () => {
    expect(splitFullName('Jean-Baptiste Kempf')).toEqual({
      firstName: 'Jean-Baptiste',
      lastName: 'Kempf',
    });
    expect(splitFullName('Michaël  de Marliave')).toEqual({
      firstName: 'Michaël',
      lastName: 'de Marliave',
    });
  });
});

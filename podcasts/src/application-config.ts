import { defineApplication, FieldType } from 'twenty-sdk/define';

import {
  APP_DESCRIPTION,
  APP_DISPLAY_NAME,
  APPLICATION_UNIVERSAL_IDENTIFIER,
  MAX_RECENT_EPISODES_VARIABLE_UNIVERSAL_IDENTIFIER,
  TRACKED_KEYWORDS_VARIABLE_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineApplication({
  universalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
  displayName: APP_DISPLAY_NAME,
  description: APP_DESCRIPTION,
  logo: 'public/logo.svg',
  category: 'Data',
  applicationVariables: {
    MAX_RECENT_EPISODES: {
      universalIdentifier: MAX_RECENT_EPISODES_VARIABLE_UNIVERSAL_IDENTIFIER,
      label: 'Recent episodes per import',
      description: 'How many of the latest episodes to import from each feed.',
      type: FieldType.NUMBER,
      value: 8,
    },
    TRACKED_KEYWORDS: {
      universalIdentifier: TRACKED_KEYWORDS_VARIABLE_UNIVERSAL_IDENTIFIER,
      label: 'Tracked people & companies',
      description:
        'Comma-separated names. Older episodes mentioning any of them are imported too.',
      value:
        'Quentin Adam, Octave Klaba, Jean-Baptiste Kempf, Renaud Heitz, Benjamin Netter, Luc Julia',
    },
  },
});

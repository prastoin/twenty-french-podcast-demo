import { defineCommandMenuItem } from 'twenty-sdk/define';

import {
  DETECT_SPEAKERS_COMMAND_MENU_ITEM_UNIVERSAL_IDENTIFIER,
  DETECT_SPEAKERS_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
  EPISODE_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineCommandMenuItem({
  universalIdentifier: DETECT_SPEAKERS_COMMAND_MENU_ITEM_UNIVERSAL_IDENTIFIER,
  label: 'Detect speakers with AI',
  shortLabel: 'Detect speakers',
  isPinned: true,
  availabilityType: 'RECORD_SELECTION',
  availabilityObjectUniversalIdentifier: EPISODE_OBJECT_UNIVERSAL_IDENTIFIER,
  frontComponentUniversalIdentifier:
    DETECT_SPEAKERS_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
});

import {
  definePageLayoutTab,
  getSystemRecordPageLayoutUniversalIdentifier,
  PageLayoutTabLayoutMode,
  PageLayoutWidgetVerticalListHeightBehavior,
} from 'twenty-sdk/define';

import {
  APPLICATION_UNIVERSAL_IDENTIFIER,
  EPISODE_OBJECT_UNIVERSAL_IDENTIFIER,
  EPISODE_RECORD_PAGE_SPEAKERS_TAB_UNIVERSAL_IDENTIFIER,
  EPISODE_RECORD_PAGE_SPEAKERS_WIDGET_UNIVERSAL_IDENTIFIER,
  EPISODE_SPEAKERS_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default definePageLayoutTab({
  universalIdentifier: EPISODE_RECORD_PAGE_SPEAKERS_TAB_UNIVERSAL_IDENTIFIER,
  pageLayoutUniversalIdentifier: getSystemRecordPageLayoutUniversalIdentifier({
    objectMetadataApplicationUniversalIdentifier:
      APPLICATION_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier: EPISODE_OBJECT_UNIVERSAL_IDENTIFIER,
  }),
  title: 'Speakers',
  position: 15,
  icon: 'IconMicrophone',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier:
        EPISODE_RECORD_PAGE_SPEAKERS_WIDGET_UNIVERSAL_IDENTIFIER,
      title: 'Speakers',
      type: 'FRONT_COMPONENT',
      heightBehavior: PageLayoutWidgetVerticalListHeightBehavior.FIT_CONTENT,
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier:
          EPISODE_SPEAKERS_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
      },
    },
  ],
});

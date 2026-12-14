import {
  definePageLayoutTab,
  getSystemRecordPageLayoutUniversalIdentifier,
  PageLayoutTabLayoutMode,
  PageLayoutWidgetVerticalListHeightBehavior,
} from 'twenty-sdk/define';

import {
  APPLICATION_UNIVERSAL_IDENTIFIER,
  PODCAST_FOOTPRINT_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
  PODCAST_GUESTS_TAB_UNIVERSAL_IDENTIFIER,
  PODCAST_GUESTS_WIDGET_UNIVERSAL_IDENTIFIER,
  PODCAST_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default definePageLayoutTab({
  universalIdentifier: PODCAST_GUESTS_TAB_UNIVERSAL_IDENTIFIER,
  pageLayoutUniversalIdentifier: getSystemRecordPageLayoutUniversalIdentifier({
    objectMetadataApplicationUniversalIdentifier:
      APPLICATION_UNIVERSAL_IDENTIFIER,
    objectUniversalIdentifier: PODCAST_OBJECT_UNIVERSAL_IDENTIFIER,
  }),
  title: 'Guests',
  position: 15,
  icon: 'IconUsers',
  layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
  widgets: [
    {
      universalIdentifier: PODCAST_GUESTS_WIDGET_UNIVERSAL_IDENTIFIER,
      title: 'Guests',
      type: 'FRONT_COMPONENT',
      heightBehavior: PageLayoutWidgetVerticalListHeightBehavior.FIT_CONTENT,
      configuration: {
        configurationType: 'FRONT_COMPONENT',
        frontComponentUniversalIdentifier:
          PODCAST_FOOTPRINT_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
      },
    },
  ],
});

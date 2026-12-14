import {
  definePageLayout,
  PageLayoutTabLayoutMode,
  PageLayoutWidgetVerticalListHeightBehavior,
} from 'twenty-sdk/define';

import {
  GUEST_NETWORK_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
  GUEST_NETWORK_PAGE_LAYOUT_TAB_UNIVERSAL_IDENTIFIER,
  GUEST_NETWORK_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  GUEST_NETWORK_WIDGET_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default definePageLayout({
  universalIdentifier: GUEST_NETWORK_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  name: 'Guest network',
  type: 'STANDALONE_PAGE',
  tabs: [
    {
      universalIdentifier: GUEST_NETWORK_PAGE_LAYOUT_TAB_UNIVERSAL_IDENTIFIER,
      title: 'Network',
      position: 0,
      icon: 'IconAffiliate',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: GUEST_NETWORK_WIDGET_UNIVERSAL_IDENTIFIER,
          title: ' ',
          type: 'FRONT_COMPONENT',
          heightBehavior:
            PageLayoutWidgetVerticalListHeightBehavior.TAB_VIEWPORT,
          configuration: {
            configurationType: 'FRONT_COMPONENT',
            frontComponentUniversalIdentifier:
              GUEST_NETWORK_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
          },
        },
      ],
    },
  ],
});

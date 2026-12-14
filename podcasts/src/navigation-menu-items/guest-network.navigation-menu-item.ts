import {
  defineNavigationMenuItem,
  NavigationMenuItemType,
} from 'twenty-sdk/define';

import {
  GUEST_NETWORK_NAVIGATION_MENU_ITEM_UNIVERSAL_IDENTIFIER,
  PODCASTS_FOLDER_NAVIGATION_MENU_ITEM_UNIVERSAL_IDENTIFIER,
  GUEST_NETWORK_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineNavigationMenuItem({
  universalIdentifier: GUEST_NETWORK_NAVIGATION_MENU_ITEM_UNIVERSAL_IDENTIFIER,
  name: 'Guest network',
  icon: 'IconAffiliate',
  position: 0,
  parentUniversalIdentifier:
    PODCASTS_FOLDER_NAVIGATION_MENU_ITEM_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.PAGE_LAYOUT,
  pageLayoutUniversalIdentifier: GUEST_NETWORK_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
});

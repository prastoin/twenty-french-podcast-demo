import {
  defineNavigationMenuItem,
  NavigationMenuItemType,
} from 'twenty-sdk/define';

import {
  APPEARANCES_NAVIGATION_MENU_ITEM_UNIVERSAL_IDENTIFIER,
  PODCASTS_FOLDER_NAVIGATION_MENU_ITEM_UNIVERSAL_IDENTIFIER,
  ALL_APPEARANCES_VIEW_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineNavigationMenuItem({
  universalIdentifier: APPEARANCES_NAVIGATION_MENU_ITEM_UNIVERSAL_IDENTIFIER,
  position: 3,
  parentUniversalIdentifier:
    PODCASTS_FOLDER_NAVIGATION_MENU_ITEM_UNIVERSAL_IDENTIFIER,
  type: NavigationMenuItemType.VIEW,
  viewUniversalIdentifier: ALL_APPEARANCES_VIEW_UNIVERSAL_IDENTIFIER,
});

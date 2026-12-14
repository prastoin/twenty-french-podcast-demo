import { defineView, ViewSortDirection, ViewType } from 'twenty-sdk/define';

import {
  ALL_EPISODES_VIEW_UNIVERSAL_IDENTIFIER,
  APPEARANCES_ON_EPISODE_FIELD_UNIVERSAL_IDENTIFIER,
  EPISODE_DURATION_MINUTES_FIELD_UNIVERSAL_IDENTIFIER,
  EPISODE_LINK_FIELD_UNIVERSAL_IDENTIFIER,
  EPISODE_OBJECT_UNIVERSAL_IDENTIFIER,
  EPISODE_PUBLISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  EPISODE_SPEAKER_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  EPISODE_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
  PODCAST_ON_EPISODE_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: ALL_EPISODES_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Latest episodes',
  objectUniversalIdentifier: EPISODE_OBJECT_UNIVERSAL_IDENTIFIER,
  type: ViewType.TABLE,
  icon: 'IconPlayerPlay',
  position: 0,
  fields: [
    {
      universalIdentifier: 'b8355d2d-f334-42ac-abef-8a70b69262d2',
      fieldMetadataUniversalIdentifier:
        EPISODE_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 360,
    },
    {
      universalIdentifier: 'b6f4a262-aea7-42dc-b130-ee744838beab',
      fieldMetadataUniversalIdentifier:
        PODCAST_ON_EPISODE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '93febd2d-8dd7-4a61-bb22-37d56802ce45',
      fieldMetadataUniversalIdentifier:
        APPEARANCES_ON_EPISODE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 280,
    },
    {
      universalIdentifier: 'a93886d8-7787-4a0a-9d8c-555a9a39fb6b',
      fieldMetadataUniversalIdentifier:
        EPISODE_PUBLISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: '2d2e54d0-e7b2-45fd-8e6e-85c726c8f9c3',
      fieldMetadataUniversalIdentifier:
        EPISODE_SPEAKER_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 130,
    },
    {
      universalIdentifier: '5ae67a25-9ff8-41ec-9aff-346e90122355',
      fieldMetadataUniversalIdentifier:
        EPISODE_DURATION_MINUTES_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: 'fd43d2ec-7831-486e-ac0b-266ad57a06d4',
      fieldMetadataUniversalIdentifier: EPISODE_LINK_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 180,
    },
  ],
  sorts: [
    {
      universalIdentifier: '2d4baa86-c57a-42f6-b262-2b441c790e3d',
      fieldMetadataUniversalIdentifier:
        EPISODE_PUBLISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      direction: ViewSortDirection.DESC,
    },
  ],
});

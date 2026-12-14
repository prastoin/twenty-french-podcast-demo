import { defineView, ViewSortDirection, ViewType } from 'twenty-sdk/define';

import {
  ALL_APPEARANCES_VIEW_UNIVERSAL_IDENTIFIER,
  APPEARANCE_JOB_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
  APPEARANCE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  APPEARANCE_OBJECT_UNIVERSAL_IDENTIFIER,
  APPEARANCE_PUBLISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  APPEARANCE_ROLE_FIELD_UNIVERSAL_IDENTIFIER,
  APPEARANCE_TOPIC_FIELD_UNIVERSAL_IDENTIFIER,
  COMPANY_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
  EPISODE_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
  PERSON_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: ALL_APPEARANCES_VIEW_UNIVERSAL_IDENTIFIER,
  name: 'Latest appearances',
  objectUniversalIdentifier: APPEARANCE_OBJECT_UNIVERSAL_IDENTIFIER,
  type: ViewType.TABLE,
  icon: 'IconMicrophone2',
  position: 0,
  fields: [
    {
      universalIdentifier: 'b599c575-d75a-4c65-859a-5791812088ca',
      fieldMetadataUniversalIdentifier:
        APPEARANCE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      position: 0,
      isVisible: true,
      size: 260,
    },
    {
      universalIdentifier: 'bd1e8ae2-8e45-44eb-ac4b-b815b54a9833',
      fieldMetadataUniversalIdentifier:
        PERSON_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 1,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: 'fc2ed08e-cca1-4169-83b4-1be19a08c7c2',
      fieldMetadataUniversalIdentifier:
        APPEARANCE_ROLE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 2,
      isVisible: true,
      size: 100,
    },
    {
      universalIdentifier: '5b21bf95-2193-4a45-bf98-0686df239ce1',
      fieldMetadataUniversalIdentifier:
        COMPANY_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 3,
      isVisible: true,
      size: 180,
    },
    {
      universalIdentifier: '3b81e575-7744-4bb2-8e01-a40e7f432bed',
      fieldMetadataUniversalIdentifier:
        APPEARANCE_JOB_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 4,
      isVisible: true,
      size: 200,
    },
    {
      universalIdentifier: '43af3a11-d185-47b6-8d44-69292bdeb0e4',
      fieldMetadataUniversalIdentifier:
        EPISODE_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
      position: 5,
      isVisible: true,
      size: 260,
    },
    {
      universalIdentifier: '0e280d98-06ec-4b65-998f-675eb79b66a5',
      fieldMetadataUniversalIdentifier:
        APPEARANCE_TOPIC_FIELD_UNIVERSAL_IDENTIFIER,
      position: 6,
      isVisible: true,
      size: 320,
    },
    {
      universalIdentifier: 'c7e77269-72c5-4f55-8f2d-a71130416d81',
      fieldMetadataUniversalIdentifier:
        APPEARANCE_PUBLISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      position: 7,
      isVisible: true,
      size: 140,
    },
  ],
  sorts: [
    {
      universalIdentifier: '862f6289-48ef-4e8b-99e4-5f22b1cf6449',
      fieldMetadataUniversalIdentifier:
        APPEARANCE_PUBLISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      direction: ViewSortDirection.DESC,
    },
  ],
});

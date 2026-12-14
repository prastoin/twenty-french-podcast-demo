import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import {
  APPEARANCES_ON_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  COMPANY_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
  APPEARANCE_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: APPEARANCES_ON_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.RELATION,
  name: 'podcastAppearances',
  label: 'Podcast appearances',
  icon: 'IconMicrophone2',
  relationTargetObjectMetadataUniversalIdentifier:
    APPEARANCE_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    COMPANY_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});

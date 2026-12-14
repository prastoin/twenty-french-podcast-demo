import { defineObject, FieldType } from 'twenty-sdk/define';

import {
  APPEARANCE_JOB_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
  APPEARANCE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  APPEARANCE_OBJECT_UNIVERSAL_IDENTIFIER,
  APPEARANCE_PUBLISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  APPEARANCE_ROLE_FIELD_UNIVERSAL_IDENTIFIER,
  APPEARANCE_TOPIC_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

// Person <-> Episode junction; job title and company are captured as of the recording.
export default defineObject({
  universalIdentifier: APPEARANCE_OBJECT_UNIVERSAL_IDENTIFIER,
  nameSingular: 'appearance',
  namePlural: 'appearances',
  labelSingular: 'Appearance',
  labelPlural: 'Appearances',
  description: 'A person speaking on a podcast episode',
  icon: 'IconMicrophone2',
  labelIdentifierFieldMetadataUniversalIdentifier:
    APPEARANCE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: APPEARANCE_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Name',
      icon: 'IconAbc',
    },
    {
      universalIdentifier: APPEARANCE_ROLE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'speakerRole',
      label: 'Role',
      icon: 'IconMicrophone',
      defaultValue: "'GUEST'",
      options: [
        { position: 0, label: 'Guest', value: 'GUEST', color: 'purple' },
        { position: 1, label: 'Host', value: 'HOST', color: 'blue' },
      ],
    },
    {
      universalIdentifier: APPEARANCE_JOB_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'jobTitle',
      label: 'Job title at the time',
      icon: 'IconBriefcase',
    },
    {
      universalIdentifier: APPEARANCE_TOPIC_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'topic',
      label: 'Talked about',
      icon: 'IconMessageCircle',
    },
    {
      universalIdentifier: APPEARANCE_PUBLISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE_TIME,
      name: 'publishedAt',
      label: 'Aired',
      icon: 'IconCalendar',
    },
  ],
});

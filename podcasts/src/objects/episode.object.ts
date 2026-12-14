import { defineObject, FieldType } from 'twenty-sdk/define';

import {
  EPISODE_AUDIO_URL_FIELD_UNIVERSAL_IDENTIFIER,
  EPISODE_DURATION_MINUTES_FIELD_UNIVERSAL_IDENTIFIER,
  EPISODE_GUID_FIELD_UNIVERSAL_IDENTIFIER,
  EPISODE_LINK_FIELD_UNIVERSAL_IDENTIFIER,
  EPISODE_OBJECT_UNIVERSAL_IDENTIFIER,
  EPISODE_PUBLISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  EPISODE_SHOW_NOTES_FIELD_UNIVERSAL_IDENTIFIER,
  EPISODE_SPEAKER_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  EPISODE_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineObject({
  universalIdentifier: EPISODE_OBJECT_UNIVERSAL_IDENTIFIER,
  nameSingular: 'episode',
  namePlural: 'episodes',
  labelSingular: 'Episode',
  labelPlural: 'Episodes',
  description: 'A podcast episode',
  icon: 'IconPlayerPlay',
  labelIdentifierFieldMetadataUniversalIdentifier:
    EPISODE_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: EPISODE_TITLE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'title',
      label: 'Title',
      icon: 'IconAbc',
    },
    {
      universalIdentifier: EPISODE_PUBLISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE_TIME,
      name: 'publishedAt',
      label: 'Published',
      icon: 'IconCalendar',
    },
    {
      universalIdentifier: EPISODE_DURATION_MINUTES_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.NUMBER,
      name: 'durationMinutes',
      label: 'Duration (min)',
      icon: 'IconClock',
    },
    {
      universalIdentifier: EPISODE_SPEAKER_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'speakerStatus',
      label: 'Speakers',
      icon: 'IconUsers',
      defaultValue: "'PENDING'",
      options: [
        { position: 0, label: 'Pending', value: 'PENDING', color: 'gray' },
        { position: 1, label: 'Detecting', value: 'DETECTING', color: 'sky' },
        { position: 2, label: 'Detected', value: 'DETECTED', color: 'green' },
        {
          position: 3,
          label: 'None found',
          value: 'NONE_FOUND',
          color: 'yellow',
        },
        { position: 4, label: 'Failed', value: 'FAILED', color: 'red' },
      ],
    },
    {
      universalIdentifier: EPISODE_LINK_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.LINKS,
      name: 'episodePage',
      label: 'Episode page',
      icon: 'IconLink',
    },
    {
      universalIdentifier: EPISODE_AUDIO_URL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'audioUrl',
      label: 'Audio',
      icon: 'IconHeadphones',
    },
    {
      universalIdentifier: EPISODE_SHOW_NOTES_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'showNotes',
      label: 'Show notes',
      icon: 'IconNotes',
    },
    {
      universalIdentifier: EPISODE_GUID_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'guid',
      label: 'Feed GUID',
      icon: 'IconFingerprint',
    },
  ],
});

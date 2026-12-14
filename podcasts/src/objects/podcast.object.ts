import { defineObject, FieldType } from 'twenty-sdk/define';

import {
  PODCAST_AUTHOR_FIELD_UNIVERSAL_IDENTIFIER,
  PODCAST_COVER_IMAGE_URL_FIELD_UNIVERSAL_IDENTIFIER,
  PODCAST_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
  PODCAST_FEED_URL_FIELD_UNIVERSAL_IDENTIFIER,
  PODCAST_IMPORT_MESSAGE_FIELD_UNIVERSAL_IDENTIFIER,
  PODCAST_IMPORT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
  PODCAST_LAST_IMPORTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  PODCAST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  PODCAST_OBJECT_UNIVERSAL_IDENTIFIER,
  PODCAST_WEBSITE_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineObject({
  universalIdentifier: PODCAST_OBJECT_UNIVERSAL_IDENTIFIER,
  nameSingular: 'podcast',
  namePlural: 'podcasts',
  labelSingular: 'Podcast',
  labelPlural: 'Podcasts',
  description: 'A podcast show, imported from its RSS feed',
  icon: 'IconMicrophone',
  labelIdentifierFieldMetadataUniversalIdentifier:
    PODCAST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: PODCAST_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Name',
      icon: 'IconAbc',
    },
    {
      universalIdentifier: PODCAST_FEED_URL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'feedUrl',
      label: 'RSS feed',
      description: 'Paste an RSS feed URL: episodes are imported automatically',
      icon: 'IconRss',
    },
    {
      universalIdentifier: PODCAST_AUTHOR_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'author',
      label: 'Author',
      icon: 'IconUserCircle',
    },
    {
      universalIdentifier: PODCAST_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'description',
      label: 'Description',
      icon: 'IconFileDescription',
    },
    {
      universalIdentifier: PODCAST_COVER_IMAGE_URL_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'coverImageUrl',
      label: 'Cover image',
      icon: 'IconPhoto',
    },
    {
      universalIdentifier: PODCAST_WEBSITE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.LINKS,
      name: 'website',
      label: 'Website',
      icon: 'IconWorld',
    },
    {
      universalIdentifier: PODCAST_IMPORT_STATUS_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.SELECT,
      name: 'importStatus',
      label: 'Import status',
      icon: 'IconCloudDownload',
      defaultValue: "'NOT_IMPORTED'",
      options: [
        {
          position: 0,
          label: 'Not imported',
          value: 'NOT_IMPORTED',
          color: 'gray',
        },
        { position: 1, label: 'Importing', value: 'IMPORTING', color: 'sky' },
        { position: 2, label: 'Imported', value: 'IMPORTED', color: 'green' },
        { position: 3, label: 'Failed', value: 'FAILED', color: 'red' },
      ],
    },
    {
      universalIdentifier: PODCAST_LAST_IMPORTED_AT_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.DATE_TIME,
      name: 'lastImportedAt',
      label: 'Last imported',
      icon: 'IconClock',
    },
    {
      universalIdentifier: PODCAST_IMPORT_MESSAGE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'importMessage',
      label: 'Import message',
      icon: 'IconInfoCircle',
    },
  ],
});

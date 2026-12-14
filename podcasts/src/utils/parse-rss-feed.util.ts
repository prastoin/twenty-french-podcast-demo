import { type RssEpisode } from 'src/types/rss-episode';
import { type RssFeed } from 'src/types/rss-feed';
import { parseItunesDurationToMinutes } from 'src/utils/parse-itunes-duration.util';
import { readXmlAttribute } from 'src/utils/read-xml-attribute.util';
import { readXmlTag } from 'src/utils/read-xml-tag.util';
import { stripHtml } from 'src/utils/strip-html.util';

const MAX_SHOW_NOTES_LENGTH = 4000;

const toIsoDate = (value: string | null): string | null => {
  if (value === null) {
    return null;
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : date.toISOString();
};

const parseItem = (itemXml: string): RssEpisode | null => {
  const title = readXmlTag(itemXml, 'title');

  if (title === null || title === '') {
    return null;
  }

  const audioUrl = readXmlAttribute(itemXml, 'enclosure', 'url');
  const description =
    readXmlTag(itemXml, 'content:encoded') ??
    readXmlTag(itemXml, 'description') ??
    readXmlTag(itemXml, 'itunes:summary') ??
    '';

  return {
    guid: readXmlTag(itemXml, 'guid') ?? audioUrl ?? title,
    title: stripHtml(title),
    publishedAt: toIsoDate(readXmlTag(itemXml, 'pubDate')),
    durationMinutes: parseItunesDurationToMinutes(
      readXmlTag(itemXml, 'itunes:duration'),
    ),
    audioUrl,
    pageUrl: readXmlTag(itemXml, 'link'),
    showNotes: stripHtml(description).slice(0, MAX_SHOW_NOTES_LENGTH),
  };
};

export const parseRssFeed = (xml: string): RssFeed => {
  const firstItemIndex = xml.indexOf('<item');
  const channelHeader =
    firstItemIndex === -1 ? xml : xml.slice(0, firstItemIndex);

  const episodes = [...xml.matchAll(/<item[\s>][\s\S]*?<\/item>/g)]
    .map((match) => parseItem(match[0]))
    .filter((episode): episode is RssEpisode => episode !== null);

  return {
    title: stripHtml(readXmlTag(channelHeader, 'title') ?? ''),
    description: stripHtml(
      readXmlTag(channelHeader, 'description') ??
        readXmlTag(channelHeader, 'itunes:summary') ??
        '',
    ),
    author: stripHtml(readXmlTag(channelHeader, 'itunes:author') ?? ''),
    imageUrl:
      readXmlAttribute(channelHeader, 'itunes:image', 'href') ??
      readXmlTag(readXmlTag(channelHeader, 'image') ?? '', 'url'),
    websiteUrl: readXmlTag(channelHeader, 'link'),
    episodes,
  };
};

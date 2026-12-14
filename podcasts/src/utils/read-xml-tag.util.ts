import { decodeXmlEntities } from 'src/utils/decode-xml-entities.util';

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const readXmlTag = (xml: string, tagName: string): string | null => {
  const match = xml.match(
    new RegExp(
      `<${escapeRegExp(tagName)}(?:\\s[^>]*)?>([\\s\\S]*?)</${escapeRegExp(tagName)}>`,
    ),
  );

  if (match === null) {
    return null;
  }

  const content = match[1].trim();
  const cdata = content.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);

  return cdata !== null ? cdata[1].trim() : decodeXmlEntities(content);
};

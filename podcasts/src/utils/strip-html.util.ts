import { decodeXmlEntities } from 'src/utils/decode-xml-entities.util';

export const stripHtml = (html: string): string =>
  decodeXmlEntities(
    html.replace(/<(br|\/p|\/li|\/h\d)\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ''),
  )
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n\n')
    .trim();

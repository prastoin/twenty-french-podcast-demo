import { decodeXmlEntities } from 'src/utils/decode-xml-entities.util';

export const readXmlAttribute = (
  xml: string,
  tagName: string,
  attributeName: string,
): string | null => {
  const tag = xml.match(new RegExp(`<${tagName}\\s[^>]*>`));

  if (tag === null) {
    return null;
  }

  const attribute = tag[0].match(
    new RegExp(`\\s${attributeName}\\s*=\\s*("([^"]*)"|'([^']*)')`),
  );

  if (attribute === null) {
    return null;
  }

  return decodeXmlEntities(attribute[2] ?? attribute[3] ?? '');
};

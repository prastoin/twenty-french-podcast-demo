import { describe, expect, it } from 'vitest';

import { parseRssFeed } from 'src/utils/parse-rss-feed.util';

const FEED = `<?xml version="1.0"?>
<rss xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd">
<channel>
  <title>IFTTD - If This Then Dev</title>
  <link>https://ifttd.io/</link>
  <description><![CDATA[<p>Le podcast <b>D.E.V</b></p>]]></description>
  <itunes:author>Bruno Soulez | Orso Media</itunes:author>
  <itunes:image href="https://example.com/cover.jpg"/>
  <item>
    <title>#354.exe - Self Hosting par Alexandre Bouchard</title>
    <guid isPermaLink="false">ep-354</guid>
    <pubDate>Fri, 09 Oct 2026 03:00:13 +0000</pubDate>
    <itunes:duration>00:16:12</itunes:duration>
    <enclosure url="https://example.com/354.mp3?a=1&amp;b=2" type="audio/mpeg"/>
    <link>https://ifttd.io/354</link>
    <description><![CDATA[<p>Je recevais <b>Loïc Tosser</b>.</p><p>Merci&nbsp;!</p>]]></description>
  </item>
  <item>
    <title>L&#39;intégrale &amp; co</title>
    <itunes:duration>3725</itunes:duration>
  </item>
</channel>
</rss>`;

describe('parseRssFeed', () => {
  it('reads channel metadata', () => {
    const feed = parseRssFeed(FEED);

    expect(feed).toMatchObject({
      title: 'IFTTD - If This Then Dev',
      description: 'Le podcast D.E.V',
      author: 'Bruno Soulez | Orso Media',
      imageUrl: 'https://example.com/cover.jpg',
      websiteUrl: 'https://ifttd.io/',
    });
  });

  it('reads items with CDATA, entities and enclosure', () => {
    const [episode] = parseRssFeed(FEED).episodes;

    expect(episode).toEqual({
      guid: 'ep-354',
      title: '#354.exe - Self Hosting par Alexandre Bouchard',
      publishedAt: '2026-10-09T03:00:13.000Z',
      durationMinutes: 16,
      audioUrl: 'https://example.com/354.mp3?a=1&b=2',
      pageUrl: 'https://ifttd.io/354',
      showNotes: 'Je recevais Loïc Tosser.\nMerci !',
    });
  });

  it('falls back to the title as guid and decodes numeric entities', () => {
    const [, episode] = parseRssFeed(FEED).episodes;

    expect(episode.title).toBe("L'intégrale & co");
    expect(episode.guid).toBe("L'intégrale & co");
    expect(episode.durationMinutes).toBe(62);
    expect(episode.audioUrl).toBeNull();
  });
});

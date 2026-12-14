const FEED_FETCH_TIMEOUT_MS = 60_000;

export const fetchFeedXml = async (feedUrl: string): Promise<string> => {
  const response = await fetch(feedUrl, {
    headers: {
      'User-Agent': 'TwentyPodcastsApp/0.1 (+https://twenty.com)',
      Accept: 'application/rss+xml, application/xml, text/xml, */*',
    },
    signal: AbortSignal.timeout(FEED_FETCH_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Feed responded with HTTP ${response.status}`);
  }

  return response.text();
};

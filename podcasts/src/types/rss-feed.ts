import { type RssEpisode } from 'src/types/rss-episode';

export type RssFeed = {
  title: string;
  description: string;
  author: string;
  imageUrl: string | null;
  websiteUrl: string | null;
  episodes: RssEpisode[];
};

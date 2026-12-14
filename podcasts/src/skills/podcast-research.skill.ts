import { defineSkill } from 'twenty-sdk/define';

import { PODCAST_RESEARCH_SKILL_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';

export default defineSkill({
  universalIdentifier: PODCAST_RESEARCH_SKILL_UNIVERSAL_IDENTIFIER,
  name: 'podcast-research',
  label: 'Podcast research',
  icon: 'IconMicrophone',
  description:
    'Answer questions about who spoke on which podcast, and what they said',
  content: [
    'The workspace tracks podcasts (object podcast), their episodes (episode) and',
    'who spoke in each episode (appearance, linking an episode to a person and the',
    'company they worked for at the time).',
    '',
    'For any question about podcast appearances, guests, hosts, "what has X said on',
    'podcasts", or "who from company Y went on air", call the app_find_podcast_appearances',
    'tool with personName, companyName and/or podcastName. Its result is shown to',
    'the user as a card, so answer with a short synthesis (shows, recurring topics,',
    'evolution of job titles over time) rather than repeating every row.',
    'If nothing is found, say so and suggest adding the show by pasting its RSS feed',
    'in a new Podcast record.',
  ].join('\n'),
});

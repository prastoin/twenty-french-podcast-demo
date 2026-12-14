import { defineFrontComponent } from 'twenty-sdk/define';
import { AppPath, navigate, useToolCall } from 'twenty-sdk/front-component';
import { IconMicrophone } from 'twenty-ui/icon';
import { Tag } from 'twenty-ui/primitives/data-display';
import { Loader } from 'twenty-ui/primitives/feedback';
import { themeCssVariables } from 'twenty-ui/theme';
import 'twenty-ui/style.css';

import { APPEARANCES_TOOL_CARD_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { PodcastCover } from 'src/front-components/components/podcast-cover';
import { type PodcastAppearanceSearchResult } from 'src/types/podcast-appearance-search-result';
import { formatEpisodeDate } from 'src/utils/format-episode-date.util';

const MAX_ROWS = 8;

const describeQuery = ({
  personName,
  companyName,
  podcastName,
}: PodcastAppearanceSearchResult['query']) =>
  [
    personName,
    companyName && `@ ${companyName}`,
    podcastName && `on ${podcastName}`,
  ]
    .filter(Boolean)
    .join(' ');

const PodcastAppearancesToolCard = () => {
  const toolCall = useToolCall();

  if (toolCall === null) {
    return null;
  }

  if (toolCall.status !== 'output-available') {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: themeCssVariables.spacing[2],
          padding: themeCssVariables.spacing[3],
        }}
      >
        {toolCall.status === 'output-error' ? (
          <span style={{ color: themeCssVariables.font.color.danger }}>
            {toolCall.errorText ?? 'Search failed'}
          </span>
        ) : (
          <>
            <Loader />
            <span style={{ color: themeCssVariables.font.color.tertiary }}>
              Searching podcast appearances…
            </span>
          </>
        )}
      </div>
    );
  }

  // The tool executor wraps the handler return value under `result`.
  const result = toolCall.output?.result as
    | PodcastAppearanceSearchResult
    | undefined;

  if (result === undefined) {
    return null;
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: themeCssVariables.spacing[2],
        padding: themeCssVariables.spacing[3],
        fontSize: themeCssVariables.font.size.md,
        color: themeCssVariables.font.color.primary,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: themeCssVariables.spacing[2],
        }}
      >
        <IconMicrophone size={16} />
        <span style={{ fontWeight: themeCssVariables.font.weight.medium }}>
          {describeQuery(result.query)}
        </span>
        <span
          style={{
            color: themeCssVariables.font.color.tertiary,
            fontSize: themeCssVariables.font.size.sm,
          }}
        >
          {result.totalCount} appearance{result.totalCount === 1 ? '' : 's'} ·{' '}
          {result.showsCount} show
          {result.showsCount === 1 ? '' : 's'}
        </span>
      </div>
      {result.appearances.slice(0, MAX_ROWS).map((appearance) => (
        <div
          key={appearance.appearanceId}
          role="link"
          onClick={() =>
            appearance.episodeId !== null &&
            navigate(AppPath.RecordShowPage, {
              objectNameSingular: 'episode',
              objectRecordId: appearance.episodeId,
            })
          }
          style={{
            display: 'flex',
            gap: themeCssVariables.spacing[2],
            cursor: 'pointer',
          }}
        >
          <PodcastCover
            name={appearance.podcastName ?? 'Podcast'}
            coverImageUrl={appearance.podcastCoverImageUrl}
            size={36}
          />
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              minWidth: 0,
              flex: 1,
            }}
          >
            <span
              style={{
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {appearance.episodeTitle}
            </span>
            <span
              style={{
                fontSize: themeCssVariables.font.size.sm,
                color: themeCssVariables.font.color.tertiary,
              }}
            >
              {[
                appearance.personName,
                appearance.podcastName,
                formatEpisodeDate(appearance.publishedAt),
                [appearance.jobTitle, appearance.companyName]
                  .filter(Boolean)
                  .join(' @ '),
              ]
                .filter(Boolean)
                .join(' · ')}
            </span>
          </div>
          <Tag
            color={appearance.role === 'HOST' ? 'blue' : 'purple'}
            variant="soft"
          >
            {appearance.role === 'HOST' ? 'Host' : 'Guest'}
          </Tag>
        </div>
      ))}
      {result.appearances.length > MAX_ROWS && (
        <span
          style={{
            fontSize: themeCssVariables.font.size.sm,
            color: themeCssVariables.font.color.tertiary,
          }}
        >
          +{result.appearances.length - MAX_ROWS} more
        </span>
      )}
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier:
    APPEARANCES_TOOL_CARD_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'Podcast appearances card',
  description: 'Renders podcast appearance search results in the AI chat',
  component: PodcastAppearancesToolCard,
});

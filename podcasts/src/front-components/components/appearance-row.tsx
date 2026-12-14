import { useState } from 'react';
import { AppPath, navigate } from 'twenty-sdk/front-component';
import { IconExternalLink, IconPlayerPlay } from 'twenty-ui/icon';
import { Tag } from 'twenty-ui/primitives/data-display';
import { Button } from 'twenty-ui/primitives/input';
import { themeCssVariables } from 'twenty-ui/theme';

import { PodcastCover } from 'src/front-components/components/podcast-cover';
import { type AppearanceDetails } from 'src/types/appearance-details';
import { formatEpisodeDate } from 'src/utils/format-episode-date.util';
import { formatPersonName } from 'src/utils/format-person-name.util';

export const AppearanceRow = ({
  appearance,
  showPersonName,
  compact = false,
}: {
  appearance: AppearanceDetails;
  showPersonName: boolean;
  compact?: boolean;
}) => {
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const { episode } = appearance;

  if (episode === null) {
    return null;
  }

  const podcastName = episode.podcast?.name ?? 'Podcast';
  const pageUrl = episode.episodePage?.primaryLinkUrl || null;
  const roleAtTheTime = [appearance.jobTitle, appearance.company?.name]
    .filter(Boolean)
    .join(' @ ');

  const metadata = [
    podcastName,
    formatEpisodeDate(episode.publishedAt),
    episode.durationMinutes !== null ? `${episode.durationMinutes} min` : null,
  ].filter(Boolean);

  const openEpisode = () =>
    navigate(AppPath.RecordShowPage, {
      objectNameSingular: 'episode',
      objectRecordId: episode.id,
    });

  const openPerson = () =>
    appearance.person !== null &&
    navigate(AppPath.RecordShowPage, {
      objectNameSingular: 'person',
      objectRecordId: appearance.person.id,
    });

  const actions = (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: themeCssVariables.spacing[1],
      }}
    >
      {episode.audioUrl !== null && (
        <Button
          size="sm"
          variant="ghost"
          startIcon={<IconPlayerPlay size={14} />}
          onClick={() => setIsPlayerOpen((isOpen) => !isOpen)}
        >
          {isPlayerOpen ? 'Hide' : 'Listen'}
        </Button>
      )}
      {pageUrl !== null && (
        <Button
          size="sm"
          variant="ghost"
          href={pageUrl}
          target="_blank"
          rel="noopener noreferrer"
          startIcon={<IconExternalLink size={14} />}
        >
          Open
        </Button>
      )}
    </div>
  );

  return (
    <div
      style={{
        display: 'flex',
        gap: themeCssVariables.spacing[3],
        padding: `${themeCssVariables.spacing[3]} 0`,
        borderBottom: `1px solid ${themeCssVariables.border.color.light}`,
      }}
    >
      <PodcastCover
        name={podcastName}
        coverImageUrl={episode.podcast?.coverImageUrl ?? null}
        size={48}
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: themeCssVariables.spacing[1],
          minWidth: 0,
          flex: 1,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: themeCssVariables.spacing[2],
          }}
        >
          {showPersonName && appearance.person !== null && (
            <span
              role="link"
              onClick={openPerson}
              style={{
                cursor: 'pointer',
                fontWeight: themeCssVariables.font.weight.medium,
                color: themeCssVariables.font.color.primary,
                whiteSpace: 'nowrap',
              }}
            >
              {formatPersonName(appearance.person.name)}
            </span>
          )}
          <span
            role="link"
            onClick={openEpisode}
            title={episode.title ?? ''}
            style={{
              cursor: 'pointer',
              fontWeight: themeCssVariables.font.weight.medium,
              color: showPersonName
                ? themeCssVariables.font.color.secondary
                : themeCssVariables.font.color.primary,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: compact ? 'normal' : 'nowrap',
            }}
          >
            {episode.title}
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: themeCssVariables.spacing[2],
            fontSize: themeCssVariables.font.size.sm,
            color: themeCssVariables.font.color.tertiary,
          }}
        >
          <Tag
            color={appearance.speakerRole === 'HOST' ? 'blue' : 'purple'}
            variant="soft"
          >
            {appearance.speakerRole === 'HOST' ? 'Host' : 'Guest'}
          </Tag>
          <span>{metadata.join(' · ')}</span>
          {roleAtTheTime !== '' && <span>· {roleAtTheTime}</span>}
        </div>
        {appearance.topic !== null && (
          <span
            style={{
              fontSize: themeCssVariables.font.size.sm,
              color: themeCssVariables.font.color.secondary,
              lineHeight: themeCssVariables.text.lineHeight.md,
            }}
          >
            “{appearance.topic}”
          </span>
        )}
        {isPlayerOpen && episode.audioUrl !== null && (
          <audio
            controls
            autoPlay
            preload="none"
            src={episode.audioUrl}
            style={{ width: '100%', marginTop: themeCssVariables.spacing[1] }}
          />
        )}
        {compact && actions}
      </div>
      {!compact && actions}
    </div>
  );
};

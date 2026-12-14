import { useCallback, useEffect, useState } from 'react';
import { defineFrontComponent } from 'twenty-sdk/define';
import { enqueueSnackbar, useRecordId } from 'twenty-sdk/front-component';
import { Callout } from 'twenty-ui/components';
import { IconMicrophone, IconSparkles } from 'twenty-ui/icon';
import { Loader } from 'twenty-ui/primitives/feedback';
import { Button } from 'twenty-ui/primitives/input';
import { themeCssVariables } from 'twenty-ui/theme';
import 'twenty-ui/style.css';

import { EPISODE_SPEAKERS_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { PodcastCover } from 'src/front-components/components/podcast-cover';
import { SpeakerCard } from 'src/front-components/components/speaker-card';
import { enqueueSpeakerDetection } from 'src/front-components/utils/enqueue-speaker-detection.util';
import { fetchAppearances } from 'src/front-components/utils/fetch-appearances.util';
import { fetchEpisodeOverview } from 'src/front-components/utils/fetch-episode-overview.util';
import { type AppearanceDetails } from 'src/types/appearance-details';
import { type EpisodeOverview } from 'src/types/episode-overview';
import { type OtherShowsByPerson } from 'src/types/other-shows-by-person';
import { formatEpisodeDate } from 'src/utils/format-episode-date.util';
import { groupOtherShowsByPerson } from 'src/utils/group-other-shows-by-person.util';

const POLL_INTERVAL_MS = 4000;
const IN_PROGRESS_STATUSES = ['PENDING', 'DETECTING'];

type EpisodeData = {
  episode: EpisodeOverview;
  speakers: AppearanceDetails[];
  otherShowsByPerson: OtherShowsByPerson;
};

const loadEpisodeData = async (
  episodeId: string,
): Promise<EpisodeData | null> => {
  const [episode, speakers] = await Promise.all([
    fetchEpisodeOverview(episodeId),
    fetchAppearances({ episodeId }, 20),
  ]);

  if (episode === null) {
    return null;
  }

  const personIds = speakers
    .map((speaker) => speaker.person?.id)
    .filter((id): id is string => id !== undefined);

  const otherAppearances =
    personIds.length > 0 ? await fetchAppearances({ personIds }, 200) : [];

  return {
    episode,
    speakers,
    otherShowsByPerson: groupOtherShowsByPerson({
      appearances: otherAppearances,
      currentEpisodeId: episodeId,
    }),
  };
};

const EpisodeSpeakers = () => {
  const recordId = useRecordId();
  const [data, setData] = useState<EpisodeData | null>(null);
  const [isRetrying, setIsRetrying] = useState(false);

  const refresh = useCallback(async () => {
    if (recordId !== null) {
      setData(await loadEpisodeData(recordId));
    }
  }, [recordId]);

  useEffect(() => {
    refresh().catch(() => setData(null));
  }, [refresh]);

  const isDetecting = IN_PROGRESS_STATUSES.includes(
    data?.episode.speakerStatus ?? '',
  );

  useEffect(() => {
    if (!isDetecting) {
      return;
    }

    const interval = setInterval(() => {
      refresh().catch(() => undefined);
    }, POLL_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [isDetecting, refresh]);

  const redetect = async () => {
    if (recordId === null) {
      return;
    }

    setIsRetrying(true);

    try {
      await enqueueSpeakerDetection([recordId]);
      await refresh();
    } catch (error) {
      enqueueSnackbar({
        message:
          error instanceof Error ? error.message : 'Could not start detection',
        variant: 'error',
      });
    } finally {
      setIsRetrying(false);
    }
  };

  if (data === null) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          padding: themeCssVariables.spacing[6],
        }}
      >
        <Loader />
      </div>
    );
  }

  const { episode, speakers, otherShowsByPerson } = data;
  const podcastName = episode.podcast?.name ?? 'Podcast';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: themeCssVariables.spacing[3],
        padding: themeCssVariables.spacing[2],
        fontSize: themeCssVariables.font.size.md,
        color: themeCssVariables.font.color.primary,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: themeCssVariables.spacing[3],
        }}
      >
        <PodcastCover
          name={podcastName}
          coverImageUrl={episode.podcast?.coverImageUrl ?? null}
          size={56}
        />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: themeCssVariables.spacing[1],
            flex: 1,
          }}
        >
          <span style={{ fontWeight: themeCssVariables.font.weight.medium }}>
            {podcastName}
          </span>
          <span
            style={{
              fontSize: themeCssVariables.font.size.sm,
              color: themeCssVariables.font.color.tertiary,
            }}
          >
            {[
              formatEpisodeDate(episode.publishedAt),
              episode.durationMinutes !== null
                ? `${episode.durationMinutes} min`
                : null,
              `${speakers.length} speaker${speakers.length === 1 ? '' : 's'}`,
            ]
              .filter(Boolean)
              .join(' · ')}
          </span>
        </div>
        <Button
          size="sm"
          variant="outline"
          startIcon={<IconSparkles size={14} />}
          loading={isRetrying}
          disabled={isRetrying || isDetecting}
          onClick={redetect}
        >
          Re-detect speakers
        </Button>
      </div>

      {episode.audioUrl !== null && (
        <audio
          controls
          preload="none"
          src={episode.audioUrl}
          style={{ width: '100%' }}
        />
      )}

      {isDetecting && (
        <Callout
          status="info"
          icon={<IconSparkles />}
          title="Detecting speakers…"
          description="The AI agent is reading the show notes. Speakers appear here as soon as they are linked."
        />
      )}

      {episode.speakerStatus === 'FAILED' && (
        <Callout
          status="error"
          title="Speaker detection failed"
          description="Try again with Re-detect speakers."
        />
      )}

      {!isDetecting &&
        speakers.length === 0 &&
        episode.speakerStatus !== 'FAILED' && (
          <Callout
            status="neutral"
            icon={<IconMicrophone />}
            title="No speaker identified"
            description="The show notes don't name who speaks. Link people manually from the Speakers field."
          />
        )}

      {speakers.map((speaker) => (
        <SpeakerCard
          key={speaker.id}
          appearance={speaker}
          otherShows={
            speaker.person !== null
              ? (otherShowsByPerson[speaker.person.id] ?? [])
              : []
          }
        />
      ))}
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: EPISODE_SPEAKERS_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'Episode speakers',
  description:
    'Who speaks in this episode, and where else they have been heard',
  component: EpisodeSpeakers,
});

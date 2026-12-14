import { useEffect, useMemo, useState } from 'react';
import { defineFrontComponent } from 'twenty-sdk/define';
import {
  useRecordId,
  useSelectedObjectMetadata,
} from 'twenty-sdk/front-component';
import { Callout } from 'twenty-ui/components';
import { IconMicrophone } from 'twenty-ui/icon';
import { Loader } from 'twenty-ui/primitives/feedback';
import { themeCssVariables } from 'twenty-ui/theme';
import 'twenty-ui/style.css';

import { PODCAST_FOOTPRINT_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { AppearanceRow } from 'src/front-components/components/appearance-row';
import { CoSpeakerChips } from 'src/front-components/components/co-speaker-chips';
import { SectionTitle } from 'src/front-components/components/section-title';
import { ShowFilterChips } from 'src/front-components/components/show-filter-chips';
import { StatTile } from 'src/front-components/components/stat-tile';
import { fetchAppearances } from 'src/front-components/utils/fetch-appearances.util';
import { type AppearanceDetails } from 'src/types/appearance-details';
import { summarizeCoSpeakers } from 'src/utils/summarize-co-speakers.util';
import { summarizeShows } from 'src/utils/summarize-shows.util';
import { summarizeSpeakers } from 'src/utils/summarize-speakers.util';

type LoadState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'loaded'; appearances: AppearanceDetails[] };

const PodcastFootprint = () => {
  const recordId = useRecordId();
  const objectMetadata = useSelectedObjectMetadata();
  const objectNameSingular = objectMetadata?.nameSingular ?? 'person';
  const isPerson = objectNameSingular === 'person';

  const [loadState, setLoadState] = useState<LoadState>({ status: 'loading' });
  const [selectedPodcastId, setSelectedPodcastId] = useState<string | null>(
    null,
  );

  useEffect(() => {
    if (recordId === null) {
      return;
    }

    setLoadState({ status: 'loading' });

    fetchAppearances(
      objectNameSingular === 'company'
        ? { companyId: recordId }
        : objectNameSingular === 'podcast'
          ? { podcastId: recordId }
          : { personId: recordId },
    )
      .then((appearances) => setLoadState({ status: 'loaded', appearances }))
      .catch((error: unknown) =>
        setLoadState({
          status: 'error',
          message:
            error instanceof Error
              ? error.message
              : 'Could not load appearances',
        }),
      );
  }, [recordId, objectNameSingular]);

  const appearances =
    loadState.status === 'loaded' ? loadState.appearances : [];
  const shows = useMemo(() => summarizeShows(appearances), [appearances]);
  const people = useMemo(
    () =>
      isPerson
        ? summarizeCoSpeakers(
            appearances,
            recordId !== null ? [recordId] : [],
          ).slice(0, 16)
        : summarizeSpeakers(appearances),
    [appearances, isPerson, recordId],
  );

  if (loadState.status === 'loading') {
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

  if (loadState.status === 'error') {
    return (
      <Callout
        status="error"
        title="Could not load podcasts"
        description={loadState.message}
      />
    );
  }

  if (appearances.length === 0) {
    return (
      <Callout
        status="neutral"
        icon={<IconMicrophone />}
        title={
          objectNameSingular === 'company'
            ? 'Nobody from this company on air yet'
            : objectNameSingular === 'podcast'
              ? 'No speaker detected yet'
              : 'No podcast appearance yet'
        }
        description="Speakers are detected automatically each time a podcast episode is imported."
      />
    );
  }

  const visibleAppearances =
    selectedPodcastId === null
      ? appearances
      : appearances.filter(
          (appearance) => appearance.episode?.podcast?.id === selectedPodcastId,
        );

  const airDates = appearances
    .map((appearance) => appearance.publishedAt)
    .filter((date): date is string => date !== null)
    .sort();

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        padding: themeCssVariables.spacing[2],
        fontSize: themeCssVariables.font.size.md,
        color: themeCssVariables.font.color.primary,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: themeCssVariables.spacing[2],
        }}
      >
        <StatTile label="Appearances" value={String(appearances.length)} />
        {shows.length > 1 && (
          <StatTile label="Shows" value={String(shows.length)} />
        )}
        {isPerson ? (
          <StatTile label="On air with" value={`${people.length} people`} />
        ) : (
          <StatTile label="Speakers" value={String(people.length)} />
        )}
        {airDates.length > 0 && (
          <StatTile label="On air since" value={airDates[0].slice(0, 4)} />
        )}
      </div>

      {shows.length > 1 && (
        <>
          <SectionTitle title="Shows" hint="Click to filter" />
          <ShowFilterChips
            shows={shows}
            selectedPodcastId={selectedPodcastId}
            onSelect={setSelectedPodcastId}
          />
        </>
      )}

      {people.length > 0 && (
        <>
          <SectionTitle
            title={isPerson ? 'On air with' : 'Who spoke'}
            hint={
              isPerson
                ? 'People they shared an episode with'
                : objectNameSingular === 'company'
                  ? 'People from this company on podcasts'
                  : 'Most frequent voices on this show'
            }
          />
          <CoSpeakerChips coSpeakers={people} />
        </>
      )}

      <SectionTitle
        title="Episodes"
        hint={`${visibleAppearances.length} shown`}
      />
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {visibleAppearances.map((appearance) => (
          <AppearanceRow
            key={appearance.id}
            appearance={appearance}
            showPersonName={!isPerson}
          />
        ))}
      </div>
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: PODCAST_FOOTPRINT_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'Podcast footprint',
  description:
    'Podcast appearances of a person, a company or a show, and who spoke with whom',
  component: PodcastFootprint,
});

import { AppPath, navigate } from 'twenty-sdk/front-component';
import { Avatar, Tag } from 'twenty-ui/primitives/data-display';
import { themeCssVariables } from 'twenty-ui/theme';

import { PodcastCover } from 'src/front-components/components/podcast-cover';
import { type AppearanceDetails } from 'src/types/appearance-details';
import { type ShowSummary } from 'src/types/show-summary';
import { formatPersonName } from 'src/utils/format-person-name.util';

export const SpeakerCard = ({
  appearance,
  otherShows,
}: {
  appearance: AppearanceDetails;
  otherShows: ShowSummary[];
}) => {
  const { person } = appearance;

  if (person === null) {
    return null;
  }

  const name = formatPersonName(person.name);
  const roleAtTheTime = [appearance.jobTitle, appearance.company?.name]
    .filter(Boolean)
    .join(' @ ');
  const otherAppearancesCount = otherShows.reduce(
    (total, show) => total + show.appearancesCount,
    0,
  );

  return (
    <div
      role="link"
      onClick={() =>
        navigate(AppPath.RecordShowPage, {
          objectNameSingular: 'person',
          objectRecordId: person.id,
        })
      }
      style={{
        display: 'flex',
        gap: themeCssVariables.spacing[3],
        padding: themeCssVariables.spacing[3],
        borderRadius: themeCssVariables.border.radius.md,
        border: `1px solid ${themeCssVariables.border.color.light}`,
        background: themeCssVariables.background.primary,
        cursor: 'pointer',
      }}
    >
      <Avatar
        name={name}
        colorSeed={person.id}
        src={person.avatarUrl}
        size="lg"
        shape="circle"
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: themeCssVariables.spacing[1],
          flex: 1,
          minWidth: 0,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: themeCssVariables.spacing[2],
          }}
        >
          <span style={{ fontWeight: themeCssVariables.font.weight.medium }}>
            {name}
          </span>
          <Tag
            color={appearance.speakerRole === 'HOST' ? 'blue' : 'purple'}
            variant="soft"
          >
            {appearance.speakerRole === 'HOST' ? 'Host' : 'Guest'}
          </Tag>
        </div>
        {roleAtTheTime !== '' && (
          <span
            style={{
              fontSize: themeCssVariables.font.size.sm,
              color: themeCssVariables.font.color.tertiary,
            }}
          >
            {roleAtTheTime}
          </span>
        )}
        {appearance.topic !== null && (
          <span
            style={{
              fontSize: themeCssVariables.font.size.sm,
              color: themeCssVariables.font.color.secondary,
            }}
          >
            “{appearance.topic}”
          </span>
        )}
        {otherShows.length > 0 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: themeCssVariables.spacing[1],
              marginTop: themeCssVariables.spacing[1],
              fontSize: themeCssVariables.font.size.sm,
              color: themeCssVariables.font.color.tertiary,
            }}
          >
            <span>Also heard {otherAppearancesCount}× on</span>
            {otherShows.map((show) => (
              <span
                key={show.podcastId}
                title={`${show.name} (${show.appearancesCount})`}
                style={{ display: 'inline-flex' }}
              >
                <PodcastCover
                  name={show.name}
                  coverImageUrl={show.coverImageUrl}
                  size={20}
                />
              </span>
            ))}
            <span>{otherShows.map((show) => show.name).join(', ')}</span>
          </div>
        )}
      </div>
    </div>
  );
};

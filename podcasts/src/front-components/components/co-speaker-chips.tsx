import { AppPath, navigate } from 'twenty-sdk/front-component';
import { Avatar, Chip } from 'twenty-ui/primitives/data-display';
import { themeCssVariables } from 'twenty-ui/theme';

import { type CoSpeaker } from 'src/types/co-speaker';

export const CoSpeakerChips = ({ coSpeakers }: { coSpeakers: CoSpeaker[] }) => (
  <div
    style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: themeCssVariables.spacing[1],
    }}
  >
    {coSpeakers.map((coSpeaker) => (
      <Chip
        key={coSpeaker.personId}
        clickable
        variant="soft"
        startElement={
          <Avatar
            name={coSpeaker.name}
            colorSeed={coSpeaker.personId}
            src={coSpeaker.avatarUrl}
            size="xs"
            shape="circle"
          />
        }
        endElement={
          coSpeaker.sharedEpisodesCount > 1 ? (
            <span style={{ color: themeCssVariables.font.color.tertiary }}>
              ×{coSpeaker.sharedEpisodesCount}
            </span>
          ) : undefined
        }
        onClick={() =>
          navigate(AppPath.RecordShowPage, {
            objectNameSingular: 'person',
            objectRecordId: coSpeaker.personId,
          })
        }
      >
        {coSpeaker.name}
      </Chip>
    ))}
  </div>
);

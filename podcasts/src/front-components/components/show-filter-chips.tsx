import { Chip } from 'twenty-ui/primitives/data-display';
import { themeCssVariables } from 'twenty-ui/theme';

import { type ShowSummary } from 'src/types/show-summary';

export const ShowFilterChips = ({
  shows,
  selectedPodcastId,
  onSelect,
}: {
  shows: ShowSummary[];
  selectedPodcastId: string | null;
  onSelect: (podcastId: string | null) => void;
}) => (
  <div
    style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: themeCssVariables.spacing[1],
    }}
  >
    {shows.map((show) => {
      const isSelected = show.podcastId === selectedPodcastId;

      return (
        <Chip
          key={show.podcastId}
          clickable
          variant={isSelected ? 'solid' : 'soft'}
          startElement={
            show.coverImageUrl ? (
              <img
                src={show.coverImageUrl}
                alt=""
                width={16}
                height={16}
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: 3,
                  objectFit: 'cover',
                }}
              />
            ) : undefined
          }
          endElement={
            <span style={{ color: themeCssVariables.font.color.tertiary }}>
              {show.appearancesCount}
            </span>
          }
          onClick={() => onSelect(isSelected ? null : show.podcastId)}
        >
          {show.name}
        </Chip>
      );
    })}
  </div>
);

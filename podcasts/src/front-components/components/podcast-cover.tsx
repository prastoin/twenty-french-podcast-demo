import { Avatar } from 'twenty-ui/primitives/data-display';
import { themeCssVariables } from 'twenty-ui/theme';

export const PodcastCover = ({
  name,
  coverImageUrl,
  size,
}: {
  name: string;
  coverImageUrl: string | null;
  size: number;
}) => {
  if (!coverImageUrl) {
    return (
      <Avatar name={name} colorSeed={name} shape="rounded-square" size="lg" />
    );
  }

  return (
    <img
      src={coverImageUrl}
      alt={name}
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        objectFit: 'cover',
        borderRadius: themeCssVariables.border.radius.sm,
        border: `1px solid ${themeCssVariables.border.color.light}`,
      }}
    />
  );
};

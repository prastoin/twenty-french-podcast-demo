import { themeCssVariables } from 'twenty-ui/theme';

export const StatTile = ({
  label,
  value,
}: {
  label: string;
  value: string;
}) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: themeCssVariables.spacing[1],
      padding: themeCssVariables.spacing[3],
      flex: 1,
      minWidth: 120,
      borderRadius: themeCssVariables.border.radius.md,
      border: `1px solid ${themeCssVariables.border.color.light}`,
      background: themeCssVariables.background.secondary,
    }}
  >
    <span
      style={{
        fontSize: themeCssVariables.font.size.sm,
        color: themeCssVariables.font.color.tertiary,
      }}
    >
      {label}
    </span>
    <span
      style={{
        fontSize: themeCssVariables.font.size.xl,
        fontWeight: themeCssVariables.font.weight.semiBold,
        color: themeCssVariables.font.color.primary,
      }}
    >
      {value}
    </span>
  </div>
);

import { themeCssVariables } from 'twenty-ui/theme';

export const SectionTitle = ({
  title,
  hint,
}: {
  title: string;
  hint?: string;
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'baseline',
      gap: themeCssVariables.spacing[2],
      marginTop: themeCssVariables.spacing[4],
      marginBottom: themeCssVariables.spacing[2],
    }}
  >
    <span
      style={{
        fontWeight: themeCssVariables.font.weight.medium,
        color: themeCssVariables.font.color.primary,
      }}
    >
      {title}
    </span>
    {hint !== undefined && (
      <span
        style={{
          fontSize: themeCssVariables.font.size.sm,
          color: themeCssVariables.font.color.tertiary,
        }}
      >
        {hint}
      </span>
    )}
  </div>
);

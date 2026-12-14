import { useEffect, useState } from 'react';
import { CoreApiClient } from 'twenty-client-sdk/core';
import { defineFrontComponent } from 'twenty-sdk/define';
import { useTimelineActivityId } from 'twenty-sdk/front-component';
import { themeCssVariables } from 'twenty-ui/theme';
import 'twenty-ui/style.css';

import { APPEARANCE_TIMELINE_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { AppearanceRow } from 'src/front-components/components/appearance-row';
import { fetchAppearances } from 'src/front-components/utils/fetch-appearances.util';
import { type AppearanceDetails } from 'src/types/appearance-details';

const fetchLinkedAppearance = async (
  timelineActivityId: string,
): Promise<AppearanceDetails | null> => {
  const { timelineActivity } = await new CoreApiClient().query({
    timelineActivity: {
      __args: { filter: { id: { eq: timelineActivityId } } },
      linkedRecordId: true,
    },
  });

  const appearanceId = timelineActivity?.linkedRecordId;

  if (!appearanceId) {
    return null;
  }

  const [appearance] = await fetchAppearances({ appearanceId }, 1);

  return appearance ?? null;
};

const AppearanceTimelineCard = () => {
  const timelineActivityId = useTimelineActivityId();
  const [appearance, setAppearance] = useState<AppearanceDetails | null>(null);

  useEffect(() => {
    if (timelineActivityId === null) {
      return;
    }

    fetchLinkedAppearance(timelineActivityId)
      .then(setAppearance)
      .catch(() => setAppearance(null));
  }, [timelineActivityId]);

  if (appearance === null) {
    return null;
  }

  return (
    <div style={{ width: '100%', fontSize: themeCssVariables.font.size.md }}>
      <AppearanceRow appearance={appearance} showPersonName={false} compact />
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: APPEARANCE_TIMELINE_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'Appearance timeline card',
  description: 'Shows the episode behind a "spoke on a podcast" timeline event',
  component: AppearanceTimelineCard,
});

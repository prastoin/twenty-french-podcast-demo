import { defineFrontComponent } from 'twenty-sdk/define';
import {
  Command,
  enqueueSnackbar,
  useSelectedRecordIds,
} from 'twenty-sdk/front-component';

import { DETECT_SPEAKERS_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { enqueueSpeakerDetection } from 'src/front-components/utils/enqueue-speaker-detection.util';

const DetectSpeakersCommand = () => {
  const selectedRecordIds = useSelectedRecordIds();

  const execute = async () => {
    if (selectedRecordIds.length === 0) {
      await enqueueSnackbar({
        message: 'Select at least one episode',
        variant: 'warning',
      });

      return;
    }

    try {
      await enqueueSpeakerDetection(selectedRecordIds);
      await enqueueSnackbar({
        message: `Detecting speakers on ${selectedRecordIds.length} episode${selectedRecordIds.length === 1 ? '' : 's'}…`,
        variant: 'success',
      });
    } catch (error) {
      await enqueueSnackbar({
        message:
          error instanceof Error ? error.message : 'Could not start detection',
        variant: 'error',
      });
    }
  };

  return <Command execute={execute} />;
};

export default defineFrontComponent({
  universalIdentifier: DETECT_SPEAKERS_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'Detect speakers',
  description: 'Runs AI speaker detection on the selected episodes',
  isHeadless: true,
  component: DetectSpeakersCommand,
});

import { describe, expect, it } from 'vitest';

import { type NetworkAppearance } from 'src/types/network-appearance';
import {
  buildGuestNetwork,
  NETWORK_HEIGHT,
  NETWORK_WIDTH,
} from 'src/utils/build-guest-network.util';

const appearance = (
  personId: string,
  podcastId: string,
): NetworkAppearance => ({
  personId,
  personName: personId,
  avatarUrl: null,
  companyName: null,
  podcastId,
  podcastName: podcastId,
  podcastCoverImageUrl: null,
});

const APPEARANCES = [
  appearance('quentin', 'ifttd'),
  appearance('quentin', 'ifttd'),
  appearance('quentin', 'underscore'),
  appearance('host', 'ifttd'),
];

describe('buildGuestNetwork', () => {
  it('keeps only cross-show speakers when asked', () => {
    const network = buildGuestNetwork({
      appearances: APPEARANCES,
      crossShowOnly: true,
    });

    expect(
      network.nodes
        .filter((node) => node.kind === 'person')
        .map((node) => node.id),
    ).toEqual(['quentin']);
    expect(network.edges).toEqual([
      { personId: 'quentin', podcastId: 'ifttd', appearancesCount: 2 },
      { personId: 'quentin', podcastId: 'underscore', appearancesCount: 1 },
    ]);
  });

  it('keeps every node inside the canvas', () => {
    const network = buildGuestNetwork({
      appearances: APPEARANCES,
      crossShowOnly: false,
    });

    expect(network.nodes).toHaveLength(4);

    for (const node of network.nodes) {
      expect(node.x).toBeGreaterThan(0);
      expect(node.x).toBeLessThan(NETWORK_WIDTH);
      expect(node.y).toBeGreaterThan(0);
      expect(node.y).toBeLessThan(NETWORK_HEIGHT);
    }
  });
});

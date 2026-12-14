import {
  type GuestNetwork,
  type GuestNetworkNode,
} from 'src/types/guest-network';
import { type NetworkAppearance } from 'src/types/network-appearance';

export const NETWORK_WIDTH = 1000;
export const NETWORK_HEIGHT = 640;

const HUB_RING_RATIO = 0.36;
const SATELLITE_DISTANCE = 58;
const SATELLITES_PER_RING = 14;
const COLLISION_DISTANCE = 30;
const LABELED_COLLISION_DISTANCE = 70;
const COLLISION_PASSES = 40;

// Deterministic layout: shows on an outer ring, cross-show guests at the centroid of
// their shows (so bridges sit between hubs), single-show guests ringed around their hub.
export const buildGuestNetwork = ({
  appearances,
  crossShowOnly,
}: {
  appearances: NetworkAppearance[];
  crossShowOnly: boolean;
}): GuestNetwork => {
  const edgeCounts = new Map<string, number>();
  const people = new Map<string, NetworkAppearance>();
  const podcasts = new Map<string, NetworkAppearance>();
  const showsByPerson = new Map<string, Set<string>>();

  for (const appearance of appearances) {
    const key = `${appearance.personId}|${appearance.podcastId}`;

    edgeCounts.set(key, (edgeCounts.get(key) ?? 0) + 1);
    people.set(appearance.personId, appearance);
    podcasts.set(appearance.podcastId, appearance);
    showsByPerson.set(
      appearance.personId,
      (showsByPerson.get(appearance.personId) ?? new Set()).add(
        appearance.podcastId,
      ),
    );
  }

  const keptPersonIds = [...people.keys()].filter(
    (personId) =>
      !crossShowOnly || (showsByPerson.get(personId)?.size ?? 0) >= 2,
  );

  const center = { x: NETWORK_WIDTH / 2, y: NETWORK_HEIGHT / 2 };
  const ring = Math.min(NETWORK_WIDTH, NETWORK_HEIGHT) * HUB_RING_RATIO;
  const podcastIds = [...podcasts.keys()].sort();
  const hubPositions = new Map(
    podcastIds.map((podcastId, index) => {
      const angle = (2 * Math.PI * index) / podcastIds.length - Math.PI / 2;

      return [
        podcastId,
        {
          x: center.x + ring * 1.35 * Math.cos(angle),
          y: center.y + ring * Math.sin(angle),
        },
      ];
    }),
  );

  const satellitesPerHub = new Map<string, number>();
  const personNodes: GuestNetworkNode[] = keptPersonIds.map((personId) => {
    const person = people.get(personId) as NetworkAppearance;
    const shows = [...(showsByPerson.get(personId) ?? [])];
    const appearancesCount = shows.reduce(
      (total, podcastId) =>
        total + (edgeCounts.get(`${personId}|${podcastId}`) ?? 0),
      0,
    );

    let position: { x: number; y: number };

    if (shows.length >= 2) {
      const sum = shows.reduce(
        (acc, podcastId) => {
          const hub = hubPositions.get(podcastId) as { x: number; y: number };

          return { x: acc.x + hub.x, y: acc.y + hub.y };
        },
        { x: 0, y: 0 },
      );

      position = {
        x: center.x + (sum.x / shows.length - center.x) * 0.75,
        y: center.y + (sum.y / shows.length - center.y) * 0.75,
      };
    } else {
      const hub = hubPositions.get(shows[0]) as { x: number; y: number };
      const index = satellitesPerHub.get(shows[0]) ?? 0;
      const orbit = Math.floor(index / SATELLITES_PER_RING);
      const angle = (2 * Math.PI * index) / SATELLITES_PER_RING + orbit * 0.22;
      const distance = SATELLITE_DISTANCE + orbit * 24;

      satellitesPerHub.set(shows[0], index + 1);
      position = {
        x: hub.x + distance * Math.cos(angle),
        y: hub.y + distance * Math.sin(angle),
      };
    }

    return {
      id: personId,
      kind: 'person',
      label: person.personName,
      sublabel: person.companyName,
      imageUrl: person.avatarUrl,
      appearancesCount,
      showsCount: shows.length,
      ...position,
    };
  });

  for (let pass = 0; pass < COLLISION_PASSES; pass++) {
    for (let i = 0; i < personNodes.length; i++) {
      for (let j = i + 1; j < personNodes.length; j++) {
        const a = personNodes[i];
        const b = personNodes[j];
        const dx = b.x - a.x || 0.01;
        const dy = b.y - a.y || 0.01;
        const distance = Math.hypot(dx, dy);
        const minDistance =
          a.showsCount >= 2 && b.showsCount >= 2
            ? LABELED_COLLISION_DISTANCE
            : COLLISION_DISTANCE;

        if (distance < minDistance) {
          const push = (minDistance - distance) / 2;

          a.x -= (dx / distance) * push;
          a.y -= (dy / distance) * push;
          b.x += (dx / distance) * push;
          b.y += (dy / distance) * push;
        }
      }
    }
  }

  const clamp = (value: number, max: number) =>
    Math.min(Math.max(value, 24), max - 24);
  const keptPersonIdSet = new Set(keptPersonIds);

  const podcastNodes: GuestNetworkNode[] = podcastIds.map((podcastId) => {
    const podcast = podcasts.get(podcastId) as NetworkAppearance;
    const hub = hubPositions.get(podcastId) as { x: number; y: number };

    return {
      id: podcastId,
      kind: 'podcast',
      label: podcast.podcastName,
      sublabel: null,
      imageUrl: podcast.podcastCoverImageUrl,
      appearancesCount: appearances.filter(
        (appearance) => appearance.podcastId === podcastId,
      ).length,
      showsCount: 1,
      x: hub.x,
      y: hub.y,
    };
  });

  return {
    nodes: [...podcastNodes, ...personNodes].map((node) => ({
      ...node,
      x: clamp(node.x, NETWORK_WIDTH),
      y: clamp(node.y, NETWORK_HEIGHT),
    })),
    edges: [...edgeCounts.entries()]
      .map(([key, appearancesCount]) => {
        const [personId, podcastId] = key.split('|');

        return { personId, podcastId, appearancesCount };
      })
      .filter((edge) => keptPersonIdSet.has(edge.personId)),
  };
};

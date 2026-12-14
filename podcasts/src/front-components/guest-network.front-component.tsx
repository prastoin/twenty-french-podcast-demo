import { useEffect, useMemo, useState } from 'react';
import { defineFrontComponent } from 'twenty-sdk/define';
import { AppPath, navigate } from 'twenty-sdk/front-component';
import { Callout } from 'twenty-ui/components';
import { IconMicrophone } from 'twenty-ui/icon';
import { Avatar, Tag } from 'twenty-ui/primitives/data-display';
import { Loader } from 'twenty-ui/primitives/feedback';
import { Button } from 'twenty-ui/primitives/input';
import { themeCssVariables } from 'twenty-ui/theme';
import 'twenty-ui/style.css';

import { GUEST_NETWORK_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { PodcastCover } from 'src/front-components/components/podcast-cover';
import { fetchNetworkAppearances } from 'src/front-components/utils/fetch-network-appearances.util';
import { type GuestNetworkNode } from 'src/types/guest-network';
import { type NetworkAppearance } from 'src/types/network-appearance';
import {
  buildGuestNetwork,
  NETWORK_HEIGHT,
  NETWORK_WIDTH,
} from 'src/utils/build-guest-network.util';

const toPercent = (value: number, max: number) => `${(value / max) * 100}%`;

const openNode = (node: GuestNetworkNode) =>
  navigate(AppPath.RecordShowPage, {
    objectNameSingular: node.kind === 'podcast' ? 'podcast' : 'person',
    objectRecordId: node.id,
  });

const GuestNetwork = () => {
  const [appearances, setAppearances] = useState<NetworkAppearance[] | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const [crossShowOnly, setCrossShowOnly] = useState(true);
  const [focusedId, setFocusedId] = useState<string | null>(null);

  useEffect(() => {
    fetchNetworkAppearances()
      .then(setAppearances)
      .catch((loadError: unknown) =>
        setError(
          loadError instanceof Error
            ? loadError.message
            : 'Could not load the network',
        ),
      );
  }, []);

  const network = useMemo(
    () => buildGuestNetwork({ appearances: appearances ?? [], crossShowOnly }),
    [appearances, crossShowOnly],
  );

  if (error !== null) {
    return (
      <Callout
        status="error"
        title="Could not load the guest network"
        description={error}
      />
    );
  }

  if (appearances === null) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100%',
        }}
      >
        <Loader />
      </div>
    );
  }

  if (appearances.length === 0) {
    return (
      <Callout
        status="neutral"
        icon={<IconMicrophone />}
        title="No speakers yet"
        description="Add a podcast with an RSS feed: episodes are imported and speakers detected automatically."
      />
    );
  }

  const nodesById = new Map(network.nodes.map((node) => [node.id, node]));
  const isEdgeFocused = (personId: string, podcastId: string) =>
    focusedId === personId || focusedId === podcastId;
  const connectedIds = new Set(
    network.edges
      .filter((edge) => isEdgeFocused(edge.personId, edge.podcastId))
      .flatMap((edge) => [edge.personId, edge.podcastId]),
  );
  const isDimmed = (nodeId: string) =>
    focusedId !== null && !connectedIds.has(nodeId);

  const people = network.nodes.filter((node) => node.kind === 'person');
  const rankedPeople = [...people].sort(
    (a, b) =>
      b.showsCount - a.showsCount || b.appearancesCount - a.appearancesCount,
  );
  const totalSpeakersCount = new Set(
    appearances.map((appearance) => appearance.personId),
  ).size;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        gap: themeCssVariables.spacing[2],
        padding: themeCssVariables.spacing[2],
        fontSize: themeCssVariables.font.size.md,
        color: themeCssVariables.font.color.primary,
        boxSizing: 'border-box',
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
          Who has been on air where
        </span>
        <span
          style={{
            color: themeCssVariables.font.color.tertiary,
            fontSize: themeCssVariables.font.size.sm,
          }}
        >
          {network.nodes.length - people.length} shows · {people.length} of{' '}
          {totalSpeakersCount} speakers shown
        </span>
        <div style={{ flex: 1 }} />
        <Button
          size="sm"
          variant={crossShowOnly ? 'solid' : 'outline'}
          onClick={() => setCrossShowOnly(true)}
        >
          Cross-show guests
        </Button>
        <Button
          size="sm"
          variant={crossShowOnly ? 'outline' : 'solid'}
          onClick={() => setCrossShowOnly(false)}
        >
          Everyone
        </Button>
      </div>

      <div
        style={{
          display: 'flex',
          flex: 1,
          minHeight: 0,
          gap: themeCssVariables.spacing[3],
        }}
      >
        <div
          style={{
            position: 'relative',
            flex: 1,
            minHeight: 420,
            borderRadius: themeCssVariables.border.radius.md,
            border: `1px solid ${themeCssVariables.border.color.light}`,
            background: themeCssVariables.background.secondary,
            overflow: 'hidden',
          }}
          onClick={() => setFocusedId(null)}
        >
          <svg
            viewBox={`0 0 ${NETWORK_WIDTH} ${NETWORK_HEIGHT}`}
            preserveAspectRatio="none"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
            }}
          >
            {network.edges.map((edge) => {
              const person = nodesById.get(edge.personId);
              const podcast = nodesById.get(edge.podcastId);

              if (person === undefined || podcast === undefined) {
                return null;
              }

              const focused = isEdgeFocused(edge.personId, edge.podcastId);

              return (
                <line
                  key={`${edge.personId}-${edge.podcastId}`}
                  x1={person.x}
                  y1={person.y}
                  x2={podcast.x}
                  y2={podcast.y}
                  stroke={
                    focused
                      ? themeCssVariables.color.blue
                      : themeCssVariables.border.color.strong
                  }
                  strokeOpacity={
                    focusedId === null ? 0.5 : focused ? 0.95 : 0.12
                  }
                  strokeWidth={Math.min(1 + edge.appearancesCount * 0.6, 5)}
                />
              );
            })}
          </svg>

          {network.nodes.map((node) => {
            const isPodcast = node.kind === 'podcast';

            return (
              <div
                key={node.id}
                title={`${node.label}${node.sublabel ? ` — ${node.sublabel}` : ''} · ${node.appearancesCount} appearance${node.appearancesCount === 1 ? '' : 's'}`}
                onMouseEnter={() => setFocusedId(node.id)}
                onClick={(event) => {
                  event.stopPropagation();
                  openNode(node);
                }}
                style={{
                  position: 'absolute',
                  left: toPercent(node.x, NETWORK_WIDTH),
                  top: toPercent(node.y, NETWORK_HEIGHT),
                  transform: 'translate(-50%, -50%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 2,
                  cursor: 'pointer',
                  opacity: isDimmed(node.id) ? 0.25 : 1,
                  transition: 'opacity 120ms ease',
                  zIndex: isPodcast ? 2 : focusedId === node.id ? 3 : 1,
                }}
              >
                {isPodcast ? (
                  <PodcastCover
                    name={node.label}
                    coverImageUrl={node.imageUrl}
                    size={52}
                  />
                ) : (
                  <Avatar
                    name={node.label}
                    colorSeed={node.id}
                    src={node.imageUrl}
                    size={
                      node.showsCount >= 3
                        ? 'lg'
                        : node.showsCount === 2
                          ? 'md'
                          : 'sm'
                    }
                    shape="circle"
                    ring={node.showsCount >= 3}
                  />
                )}
                {(isPodcast ||
                  node.showsCount >= 2 ||
                  focusedId === node.id) && (
                  <span
                    style={{
                      fontSize: themeCssVariables.font.size.xs,
                      fontWeight: isPodcast
                        ? themeCssVariables.font.weight.semiBold
                        : themeCssVariables.font.weight.medium,
                      color: themeCssVariables.font.color.secondary,
                      background: themeCssVariables.background.primary,
                      padding: '0 4px',
                      borderRadius: themeCssVariables.border.radius.sm,
                      whiteSpace: 'nowrap',
                      maxWidth: 140,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {node.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div
          style={{
            width: 280,
            display: 'flex',
            flexDirection: 'column',
            gap: themeCssVariables.spacing[1],
            overflowY: 'auto',
          }}
        >
          <span
            style={{
              fontWeight: themeCssVariables.font.weight.medium,
              marginBottom: themeCssVariables.spacing[1],
            }}
          >
            Most travelled speakers
          </span>
          {rankedPeople.slice(0, 40).map((person) => (
            <div
              key={person.id}
              role="link"
              onMouseEnter={() => setFocusedId(person.id)}
              onClick={() => openNode(person)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: themeCssVariables.spacing[2],
                padding: themeCssVariables.spacing[1],
                borderRadius: themeCssVariables.border.radius.sm,
                cursor: 'pointer',
                background:
                  focusedId === person.id
                    ? themeCssVariables.background.transparent.light
                    : 'transparent',
              }}
            >
              <Avatar
                name={person.label}
                colorSeed={person.id}
                src={person.imageUrl}
                size="sm"
                shape="circle"
              />
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  minWidth: 0,
                }}
              >
                <span
                  style={{
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {person.label}
                </span>
                {person.sublabel !== null && (
                  <span
                    style={{
                      fontSize: themeCssVariables.font.size.xs,
                      color: themeCssVariables.font.color.tertiary,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {person.sublabel}
                  </span>
                )}
              </div>
              <Tag
                color={
                  person.showsCount >= 3
                    ? 'purple'
                    : person.showsCount === 2
                      ? 'blue'
                      : 'gray'
                }
                variant="soft"
              >
                {person.showsCount} show{person.showsCount === 1 ? '' : 's'}
              </Tag>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default defineFrontComponent({
  universalIdentifier: GUEST_NETWORK_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
  name: 'Guest network',
  description: 'Map of which speakers have been heard on which podcasts',
  component: GuestNetwork,
});

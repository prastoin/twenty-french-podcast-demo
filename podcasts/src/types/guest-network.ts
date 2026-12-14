export type GuestNetworkNode = {
  id: string;
  kind: 'podcast' | 'person';
  label: string;
  sublabel: string | null;
  imageUrl: string | null;
  appearancesCount: number;
  showsCount: number;
  x: number;
  y: number;
};

export type GuestNetworkEdge = {
  personId: string;
  podcastId: string;
  appearancesCount: number;
};

export type GuestNetwork = {
  nodes: GuestNetworkNode[];
  edges: GuestNetworkEdge[];
};

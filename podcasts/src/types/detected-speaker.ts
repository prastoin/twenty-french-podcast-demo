export type DetectedSpeaker = {
  name: string;
  role: 'HOST' | 'GUEST';
  jobTitle: string | null;
  company: string | null;
  companyDomain: string | null;
  topic: string | null;
};

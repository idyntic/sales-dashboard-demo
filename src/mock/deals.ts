import type { Deal, DealStage } from '@/types';

const companies = [
  'Acme Corp',
  'Globex Inc',
  'Initech',
  'Umbrella Corp',
  'Stark Industries',
  'Wayne Enterprises',
  'Cyberdyne Systems',
  'Oscorp',
  'LexCorp',
  'Weyland-Yutani',
  'Tyrell Corp',
  'Massive Dynamic',
  'Hooli',
  'Pied Piper',
  'Dunder Mifflin',
  'Sabre Corp',
  'Sterling Cooper',
  'Nakatomi Corp',
];

const dealNames = [
  'Enterprise License',
  'Annual Subscription',
  'Platform Integration',
  'Custom Development',
  'Support Package',
  'Cloud Migration',
  'Data Analytics Suite',
  'Security Audit',
  'API Integration',
  'Training Program',
  'Infrastructure Upgrade',
  'Consulting Engagement',
];

const stages: DealStage[] = [
  'prospecting',
  'qualification',
  'proposal',
  'negotiation',
  'closed-won',
  'closed-lost',
];

const stageProbabilities: Record<DealStage, number> = {
  prospecting: 10,
  qualification: 25,
  proposal: 50,
  negotiation: 75,
  'closed-won': 100,
  'closed-lost': 0,
};

const repData = [
  { id: 'rep-1', name: 'Sarah Chen' },
  { id: 'rep-2', name: 'Marcus Johnson' },
  { id: 'rep-3', name: 'Emily Rodriguez' },
  { id: 'rep-4', name: 'David Kim' },
  { id: 'rep-5', name: 'Jessica Taylor' },
  { id: 'rep-6', name: 'Alex Thompson' },
  { id: 'rep-7', name: 'Priya Patel' },
];

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomValue(): number {
  const ranges = [
    [5000, 25000],
    [25000, 75000],
    [75000, 200000],
    [200000, 500000],
  ];
  const range = randomFrom(ranges);
  return Math.round(range[0] + Math.random() * (range[1] - range[0]));
}

function randomDate(start: Date, end: Date): string {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString();
}

export function generateDeals(count: number = 25): Deal[] {
  const deals: Deal[] = [];
  const now = new Date();
  const sixMonthsAgo = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);
  const threeMonthsLater = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);

  for (let i = 0; i < count; i++) {
    const stage = randomFrom(stages);
    const rep = randomFrom(repData);
    const createdAt = randomDate(sixMonthsAgo, now);
    const closeDate =
      stage === 'closed-won' || stage === 'closed-lost'
        ? randomDate(new Date(createdAt), now).split('T')[0]
        : randomDate(now, threeMonthsLater).split('T')[0];

    deals.push({
      id: `deal-${i + 1}`,
      name: `${randomFrom(dealNames)} - ${randomFrom(companies).split(' ')[0]}`,
      company: randomFrom(companies),
      value: randomValue(),
      stage,
      repId: rep.id,
      repName: rep.name,
      createdAt,
      closeDate: `${closeDate}T00:00:00.000Z`,
      probability: stageProbabilities[stage],
    });
  }

  return deals;
}

export const deals = generateDeals(25);

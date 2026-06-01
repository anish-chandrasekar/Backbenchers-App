/** Backbenchers Points (BP) — campus rewards currency */
export const BP_TO_INR = 0.3;

export const MOCK_BP_BALANCE = 2_450;

export const REFERRAL_REWARD_BP = 500;
export const REFERRAL_CODE = 'BACKY-STUDENT';

export type EarnOpportunity = {
  id: string;
  title: string;
  description: string;
  rewardBp: number;
  icon: 'person.2.fill' | 'ticket.fill' | 'calendar' | 'checkmark.seal.fill' | 'megaphone.fill' | 'star.fill';
  cta: string;
};

export const EARN_OPPORTUNITIES: EarnOpportunity[] = [
  {
    id: 'referral',
    title: 'Refer a friend',
    description: 'Invite classmates — you both earn when they sign up & redeem once.',
    rewardBp: 500,
    icon: 'person.2.fill',
    cta: 'Invite now',
  },
  {
    id: 'redeem',
    title: 'Redeem campus deals',
    description: 'Hunt student offers and redeem in-store to stack BP every time.',
    rewardBp: 50,
    icon: 'ticket.fill',
    cta: 'Browse deals',
  },
  {
    id: 'streak',
    title: '7-day streak',
    description: 'Open the app daily this week — bonus multiplies on day 7.',
    rewardBp: 150,
    icon: 'calendar',
    cta: '3 / 7 days',
  },
  {
    id: 'profile',
    title: 'Complete your profile',
    description: 'Add student ID & campus — one-time verification bonus.',
    rewardBp: 100,
    icon: 'checkmark.seal.fill',
    cta: 'Finish setup',
  },
  {
    id: 'share',
    title: 'Share a deal',
    description: 'Post a saved offer to your story — max 3× per week.',
    rewardBp: 30,
    icon: 'megaphone.fill',
    cta: 'Share',
  },
  {
    id: 'review',
    title: 'Rate a spot you visited',
    description: 'Quick review after redeeming helps others & earns BP.',
    rewardBp: 40,
    icon: 'star.fill',
    cta: 'Write review',
  },
];

export type ActivityItem = {
  id: string;
  label: string;
  bp: string;
  when: string;
};

export const RECENT_ACTIVITY: ActivityItem[] = [
  { id: '1', label: 'Float Cafe redeem', bp: '+120 BP', when: 'Today' },
  { id: '2', label: 'Campus Slice deal', bp: '+80 BP', when: 'Yesterday' },
  { id: '3', label: 'Referral bonus', bp: '+200 BP', when: 'Mon' },
];

export function bpToInr(bp: number): number {
  return bp * BP_TO_INR;
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN', {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatBp(bp: number): string {
  return `${bp.toLocaleString('en-IN')} BP`;
}

export function formatRewardBp(bp: number): string {
  return `+${bp.toLocaleString('en-IN')} BP`;
}

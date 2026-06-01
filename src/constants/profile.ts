export type ProfileMenuItem = {
  id: string;
  label: string;
  subtitle?: string;
  icon:
    | 'person.fill'
    | 'bell.fill'
    | 'creditcard.fill'
    | 'questionmark.circle.fill'
    | 'doc.text.fill'
    | 'arrow.right.square'
    | 'gift.fill'
    | 'map.fill';
  destructive?: boolean;
};

export const MOCK_PROFILE = {
  name: 'Anish Kumar',
  email: 'anish.kumar@students.nitr.edu',
  campus: 'NIT Rourkela',
  studentId: 'NIT2024-1847',
  year: '3rd year · CSE',
  verified: true,
  dealsSaved: 24,
  bpBalance: 2_450,
};

export const PROFILE_MENU: ProfileMenuItem[] = [
  {
    id: 'rewards',
    label: 'My B Card & points',
    subtitle: '2,450 BP available',
    icon: 'gift.fill',
  },
  {
    id: 'edit',
    label: 'Edit profile',
    subtitle: 'Name, photo, campus',
    icon: 'person.fill',
  },
  {
    id: 'notifications',
    label: 'Notifications',
    subtitle: 'Deals, referrals, reminders',
    icon: 'bell.fill',
  },
  {
    id: 'saved',
    label: 'Saved deals',
    subtitle: 'Shops you bookmarked',
    icon: 'map.fill',
  },
  {
    id: 'help',
    label: 'Help & support',
    icon: 'questionmark.circle.fill',
  },
  {
    id: 'terms',
    label: 'Terms & privacy',
    icon: 'doc.text.fill',
  },
  {
    id: 'logout',
    label: 'Log out',
    icon: 'arrow.right.square',
    destructive: true,
  },
];

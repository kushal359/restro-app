import {
  IconCategory,
  IconListCheck,
  IconHistory,
  IconSettings
} from '@tabler/icons-react';

export const sidebarLinks = [
  {
    label: 'Menu Items',
    href: '/',
    icon: IconCategory,
  },
  {
    label: 'Order List',
    href: '/orderlist',
    icon: IconListCheck,
  },
  {
    label: 'History',
    href: '/history',
    icon: IconHistory,
  },
  {
    label: 'Settings',
    href: '/settings',
    icon: IconSettings,
  },
];
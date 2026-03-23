'use client';

import { AppShell, Burger, Group, Box } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import Sidebar from '../components/layout/Sidebar/sidebar';
import Navbar from '../components/layout/Navbar/navbar';
import { Table } from '@mantine/core';


export default function OrderList() {
  const [opened, { toggle }] = useDisclosure();

  return (
    <AppShell
      padding={0}
      navbar={{
        width: 260,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
    >
      {/* Sidebar */}
      <AppShell.Navbar p="md">
        <Sidebar/>
      </AppShell.Navbar>

      {/* Main Area */}
      <AppShell.Main>
        {/* Top Navbar */}
        <Box
          px="md"
          py="sm"
          
        >
          <Group justify="space-between">
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
            <Navbar/>
          </Group>
        </Box>

        {/* Content */}
        <Box p="md">
          
        </Box>
      </AppShell.Main>
    </AppShell>
  );
}

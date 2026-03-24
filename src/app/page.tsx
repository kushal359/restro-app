'use client';

import { AppShell, Burger, Group, Box } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import Navbar from '../components/layout/Navbar/navbar';
import Content from '../components/layout/Content/content';


export default function Home() {
  const [opened, { toggle }] = useDisclosure();

  return (
    <AppShell style={{ backgroundColor: '#fff1d7', minHeight: '100vh' }}>      
        {/* Top Navbar */}
        <Box
          px="sm"
          py="sm"
        >
          <Group justify="space-between">
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
            <Navbar/>
          </Group>
        </Box>

        {/* Content */}
        <Box p="xl">
          <Content/>
        </Box>
    </AppShell>
  );
}

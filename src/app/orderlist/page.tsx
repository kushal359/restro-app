'use client';

import { AppShell, Burger, Group, Box } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import Sidebar from '../components/layout/Sidebar/sidebar';
import Navbar from '../components/layout/Navbar/navbar';
import { Table } from '@mantine/core';

const elements = [
  { position: 6, mass: 12.011, symbol: 'C', name: 'Carbon' },
  { position: 7, mass: 14.007, symbol: 'N', name: 'Nitrogen' },
  { position: 39, mass: 88.906, symbol: 'Y', name: 'Yttrium' },
  { position: 56, mass: 137.33, symbol: 'Ba', name: 'Barium' },
  { position: 58, mass: 140.12, symbol: 'Ce', name: 'Cerium' },
];

export default function OrderList() {
  const [opened, { toggle }] = useDisclosure();

  const rows = elements.map((element) => (
    <Table.Tr key={element.name}>
      <Table.Td>{element.position}</Table.Td>
      <Table.Td>{element.name}</Table.Td>
      <Table.Td>{element.symbol}</Table.Td>
      <Table.Td>{element.mass}</Table.Td>
    </Table.Tr>
  ));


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
               <Table>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th>Full Name</Table.Th>
                      <Table.Th>Location</Table.Th>
                      <Table.Th>Orders</Table.Th>
                      <Table.Th>Total Price</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>{rows}</Table.Tbody>
                </Table>
        </Box>
      </AppShell.Main>
    </AppShell>
  );
}

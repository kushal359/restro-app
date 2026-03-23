'use client';

import { Flex, Input, Text, Title, Stack, Avatar, Group, ActionIcon,Popover, Button } from "@mantine/core";
import { IconBellFilled } from "@tabler/icons-react";

export default function Navbar() {
  return (
    <Flex w="100%" justify="space-between" align="center">
      
      <Stack gap={2}>
        <Title order={4}>Welcome menu</Title>
        <Text size="sm" c="dimmed">
          Discover whatever your stomach desires
        </Text>
      </Stack>
      <Group>
        <Input placeholder="Search Foods" w={300} />

        <Popover width={200} position="bottom" withArrow shadow="md">
            <Popover.Target>
                <ActionIcon
                    variant="light"
                    radius="xl"
                    size="lg"
                    aria-label="Notifications"
                    >
                    <IconBellFilled size={18} />
                </ActionIcon>
            </Popover.Target>
            <Popover.Dropdown>
                <Text size="xs">No new Notification</Text>
            </Popover.Dropdown>
        </Popover>

         <Popover width={200} position="bottom" withArrow shadow="md">
            <Popover.Target>
                <Avatar color="cyan" radius="xl">KL</Avatar>
            </Popover.Target>
            <Popover.Dropdown>
                <Stack>
                    <Text size="xs" >Profile</Text>
                    <Text size="xs">Logout</Text>
                    <Text size="xs">Settings</Text>
                </Stack>
            </Popover.Dropdown>
        </Popover>
      </Group>  
    </Flex>
  );
}
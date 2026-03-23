'use client'

import { Stack, NavLink } from '@mantine/core'
import { sidebarLinks } from './sidebarlink';
import { usePathname } from 'next/navigation';
import { Group, Text } from '@mantine/core';
import { IconChefHat } from '@tabler/icons-react';


export default function Sidebar(){
    const pathname = usePathname();

    return(
        <Stack>
            {/* Logo */}
            <Stack>
                <Group gap="xs">
                    <IconChefHat size={28} stroke={1.8} />
                    <Text fw={700} size="lg">
                        Restro App
                    </Text>
                </Group>
            </Stack>
            {/* Side Components */}
            <Stack gap={1}>
                {sidebarLinks.map((link) => {
                    const Icon = link.icon;

                    return (
                    <NavLink
                        key={link.href}
                        label={link.label}
                        leftSection={<Icon size={16} />}
                        active={pathname === link.href}
                        component="a"
                        href={link.href}
                        
                    />
                    );
                })}



            </Stack>            
        </Stack>
    );
}
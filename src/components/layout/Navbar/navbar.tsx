
import { Flex, Text, Stack, Group,} from "@mantine/core";
import { IconChefHat } from '@tabler/icons-react';
import Link from "next/link";

export default function Navbar() {
  return (
    <Flex w="100%" justify="space-between" align="center">
      
      {/* Logo */}
            <Stack>
              <Link href={`http://localhost:3000/`}>
                  <Group gap="xs" px="lg">
                    <IconChefHat size={28} stroke={1.8} />
                    <Text fw={700} size="lg">
                        Restro App
                    </Text>
                </Group>
              </Link>
            </Stack>
      
    </Flex>
  );
}
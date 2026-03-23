'use client';
import { useState } from "react";
import { useDisclosure } from '@mantine/hooks';
import { Stack, Grid, Title, Card, Text, Group, Modal, Button, Indicator } from "@mantine/core";
import { menuItems } from "./menu";
import {IconGardenCart} from "@tabler/icons-react";
import { Avatar } from '@mantine/core';
import { Affix } from "@mantine/core";

export default function Content() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [cart, setCart] = useState<any[]>([]);
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [count, setCount] = useState(0);

  // Get filtered items based on selected category
  const filteredMenu =
    selectedCategory
      ? menuItems.filter((cat) => cat.category === selectedCategory)
      : menuItems;

  return (
    <Stack gap="xl" w="100%">

      {/* Header */}
      <Title order={2}>Category</Title>

      {/* Category Cards */}
      <Grid>
        {menuItems.map((category) => {
          const Icon = category.icon;

          return (
            <Grid.Col key={category.category} span={{ base: 12, sm: 6, md: 3 }}>
              <Card
                shadow="sm"
                padding="md"
                radius="md"
                withBorder
                style={{
                  cursor: "pointer",
                  border:
                    selectedCategory === category.category
                      ? "2px solid #339af0"
                      : undefined,
                }}
               
                onClick={() =>
                  setSelectedCategory(category.category)
                }
              >
                <Group>
                  <Icon size={22} />
                  <Text fw={600}>{category.category}</Text>
                </Group>

                <Text size="sm" c="dimmed" mt="xs">
                  {category.items.length} items available
                </Text>
              </Card>
            </Grid.Col>
          );
        })}
      </Grid>

      {/* Header */}
      <Group justify="space-between">
        <Title order={2}>Special Menu For You</Title>

        {selectedCategory && (
          <Text
            c="blue"
            style={{ cursor: "pointer" }}
            onClick={() => setSelectedCategory(null)}
          >
            Show All
          </Text>
        )}
      </Group>

      {/* Menu Items  */}
      <Grid>
        {filteredMenu.map((category) =>
          category.items.map((item) => (
            <Grid.Col
              key={`${category.category}-${item.name}`}
              span={{ base: 12, sm: 6, md: 4 }}
            >
              <Card shadow="sm" padding="md" radius="md" withBorder onClick={() => {
                    setCart((prev) => [...prev, item]);
                    setCount((old) => old + 1);
                    setSelectedItems((prev) =>
                            prev.includes(item.name)
                            ? prev.filter((name) => name !== item.name) // remove if already selected
                            : [...prev, item.name] // add if not selected
                        );
                }}
                style={{
                    cursor: "pointer",
                    border: selectedItems.includes(item.name)
                    ? "2px solid #339af0"
                    : undefined,
                }}>
                    <img 
                        src={item && item.image?item.image:""}
                        style={{
                        width: "100%",
                        height: "260px", 
                        objectFit: "cover",    
                        borderRadius: "8px"
                    }}
                    />
                <Group justify="space-between" mb="xs" mt="xs">
                  <Text fw={600}>{item.name}</Text>
                  <Text fw={700}>${item.price}</Text>
                </Group>

                <Text size="sm" c="dimmed">
                  {item && item.desc ? item.desc:""}
                </Text>
              </Card>
            </Grid.Col>
          ))
        )}
      </Grid>
    <Affix position={{ bottom: 24, right: 24 }}>
        <Indicator label={count} inline size={22} >
            <Avatar
                color="blue"
                size={56}
                radius="xl"
                style={{ cursor: "pointer",border:"2px Solid blue",backgroundColor: "white", boxShadow: "0 4px 12px rgba(0,0,0,0.2)" }}
                onClick={open}
            >
                <IconGardenCart />
            </Avatar>
        </Indicator>
    </Affix>
    <Modal opened={opened} onClose={close} title="Check Out">
            {cart.map((item, index) => (
                <Group key={index} justify="space-between">
                <Text>{item.name}</Text>
                <Text>${item.price}</Text>
                </Group>
            ))}

            <Text fw={700} mt="md">
                Total: ${cart.reduce((sum, i) => sum + i.price, 0).toFixed(2)}
            </Text>

            <Button fullWidth mt="md" onClick={() => {setCart([]); setCount(0) }}>
                Clear Order
            </Button>
    </Modal>

    </Stack>
  );
}
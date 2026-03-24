import { useState } from "react";
import { useDisclosure } from '@mantine/hooks';
import { Stack, Grid, Title, Card, Text, Group, Modal, Button, Indicator, Center, Container } from "@mantine/core";
import { menuItems } from "./menu";
import {IconGardenCart} from "@tabler/icons-react";
import { Avatar } from '@mantine/core';
import { Affix } from "@mantine/core";
import classes from "../../styles/contentstyle.module.css";
import { TextInput } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";
import { useRouter } from 'next/navigation';
import Link from "next/link";

function slugify(data: string) {
  return data
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "") 
    .replace(/\s+/g, "-");
}
export default function Content() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [query, setQuery] = useState("");


  const filteredMenu = menuItems
  .map((category) => {
    const filteredItems = category.items.filter((item) => {
      const matchesCategory =
        !selectedCategory || category.category === selectedCategory;

      const matchesSearch =
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.desc?.toLowerCase().includes(query.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    return {
      ...category,
      items: filteredItems,
    };
  })
  .filter((category) => category.items.length > 0);

  return (
    <Container size="xl">
        <Stack gap="xl" w="100%">
          <Center>
            <Stack>
                <Title style={{color:'#7b6f19'}}>Search Your Favourite Food</Title>
                    <TextInput
                        placeholder="Search..."
                        value={query}
                        onChange={(event) => setQuery(event.currentTarget.value)}
                        leftSection={<IconSearch size={16} />}
                        radius="xl"
                        size="md"
                        style={{ maxWidth: 400,backgroundColor:'#fff',borderRadius:'50px' }}
                      />
            </Stack>    
          </Center>

          {/* Header */}
          <Title order={2}>Category</Title>

          {/* Category Cards */}
          <Grid>
            {menuItems.map((category) => {
              const Icon = category.icon;

              return (
                <Grid.Col key={category.category} span={{ base: 12, sm: 3, md: 2 }}>
                  <Card
                    shadow="sm"
                    padding="xs"
                    px='lg'
                    radius="md"
                    withBorder
                    style={{
                      cursor: "pointer",
                      backgroundColor: '#BB3E00',
                      color:'#fff',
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

                    <Text size="sm" mt="xs">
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
                  span={{ base: 12, sm: 6, md: 3 }}

                >
                  <Link href={`/description/${slugify(item.name)}`}>
                  <Card shadow="sm" radius="md" withBorder 
                    className={classes.card}
                    style={{
                          cursor: "pointer",
                          border: selectedItems.includes(item.name)
                            ? "2px solid #339af0"
                            : "2px solid transparent",
                          transition: "0.2s ease",
                          display: "flex",
                          backgroundColor:'#fff',
                          flexDirection: "column",
                          overflow: "hidden",
                        }}>
                        <img 
                            src={item && item.image?item.image:""}
                            loading="eager"
                            style={{
                                width: "100%",
                                height: "260px",
                                objectFit: "cover",
                                borderRadius: "8px",
                                flexShrink: 0,
                              }}
                        />
                    <Group justify="space-between" mb="xs" mt="xs">
                      <Text fw={600}>{item.name}</Text>
                      <Text fw={700}>${item.price}</Text>
                    </Group>

                    <Text size="sm" c="dimmed" lineClamp={2}>
                      {item?.desc || ""}
                    </Text>
                  </Card>
                  </Link>
                </Grid.Col>
              ))
            )}
          </Grid>
       
        </Stack>
    </Container>
  );
}
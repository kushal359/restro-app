

import { AppShell, Group, Box, GridCol } from '@mantine/core';
import Navbar from '@/components/layout/Navbar/navbar';
import { menuItems } from '../../../components/layout/Content/menu';
import { Container } from '@mantine/core';
import { Stack,Grid } from '@mantine/core';
import { Title, Center } from '@mantine/core';

function slugify(data: string) {
  return data
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "") 
    .replace(/\s+/g, "-");
}

export default async function Description({
            params,
          }: {
            params: Promise<{ slug: string }>;
          }){

      const { slug } = await params;
      const allItems = menuItems.flatMap((cat) => cat.items);

      const item = allItems.find(
        (i) => slugify(i.name) === slug
      );
      if (!item) {
        return <h1>Item not found</h1>;
  }
    
    return(
        <AppShell style={{ backgroundColor: '#fff1d7', minHeight: '100vh' }}>      
                {/* Top Navbar */}
                <Box
                  px="sm"
                  py="sm"
                >
                  <Group justify="space-between">
                    <Navbar/>        
                  </Group>
                </Box>
        
                {/* Content */}
                <Box p="xl">
                  <Container size="xl">
                      <Stack>
                        <Center mb="xl">
                          <Title>Food Details</Title>
                        </Center>
                          <Grid>
                              <GridCol  span={{ base: 12, sm: 12, md: 6 }}>
                                <Stack>
                                    <h1>{item?.name}</h1>
                                    <p>{item?.desc}</p>
                                    <b>$ {item?.price}</b>
                                </Stack>
                                
                                </GridCol>
                              <GridCol span={{ base: 12, sm: 12, md: 6 }}>
                                <img src={`http://localhost:3000/${item?.image}` } 
                                    style={{
                                    width: "100%",
                                    height: "500px",
                                    objectFit: "cover",
                                    borderRadius: "8px",
                                    flexShrink: 0,
                                  }}/>
                              </GridCol>
                          </Grid>
                      </Stack>
                  </Container>
                </Box>
            </AppShell>
    );
}

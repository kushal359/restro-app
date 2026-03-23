'use client';

import { TextInput, PasswordInput, Button, Paper, Title, Container } from '@mantine/core';
import { Center } from '@mantine/core';

import { useForm } from '@mantine/form';


export default function Login(){

    const form = useForm({
        initialValues: { email: '', password:''},
        validate: {
            email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
        },
    });

    return(
       <Center
            h="100vh"
            style={{
                backgroundImage: 'url("/bg.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
            }}
            >
            <Container size={520} py={80}>
                <Title ta="center" size="h1" mb="md">
                Welcome back
                </Title>

                <Paper
                withBorder
                shadow="md"
                p={40}
                mt={30}
                radius="md"
                style={{ maxWidth: 500, margin: "0 auto" }}
                >
                <form onSubmit={form.onSubmit((values) => console.log(values))}>
                    <TextInput size="md" label="Email" {...form.getInputProps('email')} />
                    <PasswordInput size="md" label="Password" mt="md" {...form.getInputProps('password')} />
                    <Button size="md" fullWidth mt="xl" type="submit">
                    Sign in
                    </Button>
                </form>
                </Paper>
            </Container>
        </Center>
    );
}
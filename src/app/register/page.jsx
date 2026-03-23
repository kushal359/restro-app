'use client';

import { TextInput, PasswordInput, Button, Paper, Title, Container } from '@mantine/core';
import { Center } from '@mantine/core';
import { useForm } from '@mantine/form';

export default function Register() {

     const form = useForm({
            initialValues: { Fname: '', Lname:'', email: '', password:'', Location:'', confirmPassword: ''},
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
                        Create Your Account To Continue.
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
                            <TextInput size="md" label="Fname" {...form.getInputProps('Fname')} />
                            <TextInput size="md" label="Lname" {...form.getInputProps('Lname')} />
                            <TextInput size="md" label="Location" {...form.getInputProps('Location')} />
                            <TextInput size="md" label="Email" {...form.getInputProps('email')} />
                            <PasswordInput size="md" label="Password" mt="md" {...form.getInputProps('password')} />
                            <PasswordInput size="md" label="Confirm Password" mt="md" {...form.getInputProps('confirmPassword')} />
                            <Button size="md" fullWidth mt="xl" type="submit">
                            Sign up
                            </Button>
                        </form>
                        </Paper>
                    </Container>
                </Center>
        );
}
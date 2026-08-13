import { Link } from '@inertiajs/react';
import { Button, Card, Typography } from 'antd';

const { Title, Text } = Typography;

interface HomeProps {
    auth?: {
        user?: {
            name?: string;
        } | null;
    };
}

export default function Home({ auth }: HomeProps) {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' }}>
            <Card style={{ width: 400, textAlign: 'center' }}>
                <Title level={2} style={{ marginBottom: 32 }}>Welcome</Title>
                
                {auth?.user ? (
                    <div>
                        <Text>Welcome back, {auth.user.name}!</Text>
                        <div style={{ marginTop: 24 }}>
                            <Link href="/logout" method="post" as="button">
                                <Button>Logout</Button>
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <Link href="/login">
                            <Button type="primary" block size="large">
                                Login
                            </Button>
                        </Link>
                        <Link href="/register">
                            <Button block size="large">
                                Register
                            </Button>
                        </Link>
                    </div>
                )}
            </Card>
        </div>
    );
}

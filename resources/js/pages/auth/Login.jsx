import { Link } from '@inertiajs/react';
import { Button, Card, Form, Input, Typography, message } from 'antd';
import { useForm } from '@inertiajs/react';

const { Title, Text } = Typography;

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = () => {
        post('/login');
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' }}>
            <Card style={{ width: 400 }}>
                <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>Login</Title>
                
                <Form layout="vertical" onFinish={submit}>
                    <Form.Item label="Email" validateStatus={errors.email ? 'error' : ''} help={errors.email}>
                        <Input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="email@example.com"
                        />
                    </Form.Item>

                    <Form.Item label="Password" validateStatus={errors.password ? 'error' : ''} help={errors.password}>
                        <Input.Password
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="Password"
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={processing} block size="large">
                            Log in
                        </Button>
                    </Form.Item>
                </Form>

                <div style={{ textAlign: 'center', marginTop: 16 }}>
                    <Link href="/register">
                        <Button type="link">Need an account? Register</Button>
                    </Link>
                </div>
            </Card>
        </div>
    );
}
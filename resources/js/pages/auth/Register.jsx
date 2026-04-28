import { Link } from '@inertiajs/react';
import { Button, Card, Form, Input, Typography, message } from 'antd';
import { useForm } from '@inertiajs/react';

const { Title, Text } = Typography;

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = () => {
        post('/register');
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' }}>
            <Card style={{ width: 400 }}>
                <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>Register</Title>
                
                <Form layout="vertical" onFinish={submit}>
                    <Form.Item label="Name" validateStatus={errors.name ? 'error' : ''} help={errors.name}>
                        <Input
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder="Full name"
                        />
                    </Form.Item>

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

                    <Form.Item label="Confirm Password" validateStatus={errors.password_confirmation ? 'error' : ''} help={errors.password_confirmation}>
                        <Input.Password
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            placeholder="Confirm password"
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={processing} block size="large">
                            Register
                        </Button>
                    </Form.Item>
                </Form>

                <div style={{ textAlign: 'center', marginTop: 16 }}>
                    <Link href="/login">
                        <Button type="link">Already have an account? Login</Button>
                    </Link>
                </div>
            </Card>
        </div>
    );
}
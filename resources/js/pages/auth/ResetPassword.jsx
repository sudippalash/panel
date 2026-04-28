import { Link } from '@inertiajs/react';
import { Button, Card, Form, Input, Typography } from 'antd';
import { useForm } from '@inertiajs/react';

const { Title, Text } = Typography;

export default function ResetPassword({ token, email }) {
    const { data, setData, post, processing, errors } = useForm({
        token: token,
        email: email || '',
        password: '',
        password_confirmation: '',
    });

    const submit = () => {
        post('/reset-password');
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' }}>
            <Card style={{ width: 400 }}>
                <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>Reset Password</Title>
                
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
                            placeholder="New password"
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
                            Reset Password
                        </Button>
                    </Form.Item>
                </Form>

                <div style={{ textAlign: 'center', marginTop: 16 }}>
                    <Link href="/login">
                        <Button type="link">Back to login</Button>
                    </Link>
                </div>
            </Card>
        </div>
    );
}
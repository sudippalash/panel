import { Link } from '@inertiajs/react';
import { Button, Card, Form, Input, Typography, message, Alert } from 'antd';
import { useForm } from '@inertiajs/react';

const { Title, Text } = Typography;

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = () => {
        post('/forgot-password');
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' }}>
            <Card style={{ width: 400 }}>
                <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>Forgot Password</Title>
                
                {status && (
                    <Alert message={status} type="success" showIcon style={{ marginBottom: 24 }} />
                )}

                <Text type="secondary" style={{ display: 'block', marginBottom: 24 }}>
                    Forgot your password? No problem. Just let us know your email address and we will email you a password reset link.
                </Text>

                <Form layout="vertical" onFinish={submit}>
                    <Form.Item label="Email" validateStatus={errors.email ? 'error' : ''} help={errors.email}>
                        <Input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="email@example.com"
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={processing} block size="large">
                            Email Password Reset Link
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
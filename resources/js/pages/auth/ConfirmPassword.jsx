import { Link } from '@inertiajs/react';
import { Button, Card, Form, Input, Typography } from 'antd';
import { useForm } from '@inertiajs/react';

const { Title, Text } = Typography;

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors } = useForm({
        password: '',
    });

    const submit = () => {
        post('/user/confirm-password');
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' }}>
            <Card style={{ width: 400 }}>
                <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>Confirm Password</Title>
                
                <Text type="secondary" style={{ display: 'block', marginBottom: 24 }}>
                    This is a secure area of the application. Please confirm your password before continuing.
                </Text>

                <Form layout="vertical" onFinish={submit}>
                    <Form.Item label="Password" validateStatus={errors.password ? 'error' : ''} help={errors.password}>
                        <Input.Password
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="Password"
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={processing} block size="large">
                            Confirm
                        </Button>
                    </Form.Item>
                </Form>

                <div style={{ textAlign: 'center', marginTop: 16 }}>
                    <Link href="/">
                        <Button type="link">Back to Home</Button>
                    </Link>
                </div>
            </Card>
        </div>
    );
}
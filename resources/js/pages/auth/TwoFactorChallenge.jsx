import { Link } from '@inertiajs/react';
import { Button, Card, Form, Input, Typography, Alert } from 'antd';
import { useForm } from '@inertiajs/react';

const { Title, Text } = Typography;

export default function TwoFactorChallenge({ error }) {
    const { data, setData, post, processing, errors } = useForm({
        code: '',
        recovery_code: '',
    });

    const submitCode = () => {
        post('/two-factor-challenge');
    };

    const submitRecovery = () => {
        post('/two-factor-challenge');
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' }}>
            <Card style={{ width: 400 }}>
                <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>Two-Factor Authentication</Title>
                
                {error && (
                    <Alert message={error} type="error" showIcon style={{ marginBottom: 24 }} />
                )}

                <Text type="secondary" style={{ display: 'block', marginBottom: 24 }}>
                    Please confirm access to your account by entering the authentication code provided by your authenticator application.
                </Text>

                <Form layout="vertical" onFinish={submitCode}>
                    <Form.Item label="Code" validateStatus={errors.code ? 'error' : ''} help={errors.code}>
                        <Input
                            value={data.code}
                            onChange={(e) => setData('code', e.target.value)}
                            placeholder="123456"
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={processing} block size="large">
                            Confirm
                        </Button>
                    </Form.Item>
                </Form>

                <div style={{ textAlign: 'center', marginTop: 16 }}>
                    <Text type="secondary">Or use a recovery code:</Text>
                </div>

                <Form layout="vertical" onFinish={submitRecovery} style={{ marginTop: 16 }}>
                    <Form.Item label="Recovery Code" validateStatus={errors.recovery_code ? 'error' : ''} help={errors.recovery_code}>
                        <Input
                            value={data.recovery_code}
                            onChange={(e) => setData('recovery_code', e.target.value)}
                            placeholder="recovery-code"
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button htmlType="submit" loading={processing} block size="large">
                            Use Recovery Code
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
import { Link } from '@inertiajs/react';
import { Button, Form, Input, Typography, Alert } from 'antd';
import { useForm } from '@inertiajs/react';
import AuthLayout from '@layouts/AuthLayout';

const { Text } = Typography;

interface ForgotPasswordProps {
    status?: string;
}

interface ForgotPasswordForm {
    email: string;
}

export default function ForgotPassword({ status }: ForgotPasswordProps) {
    const { data, setData, post, processing, errors } = useForm<ForgotPasswordForm>({
        email: '',
    });

    const submit = () => {
        post('/forgot-password');
    };

    return (
        <AuthLayout title="Forgot Password">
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
        </AuthLayout>
    );
}

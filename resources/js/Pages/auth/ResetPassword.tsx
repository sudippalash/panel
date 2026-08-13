import { Link } from '@inertiajs/react';
import { Button, Form, Input, Typography } from 'antd';
import { useForm } from '@inertiajs/react';
import AuthLayout from '@layouts/AuthLayout';

const { Text } = Typography;

interface ResetPasswordProps {
    token: string;
    email?: string;
}

interface ResetPasswordForm {
    token: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export default function ResetPassword({ token, email }: ResetPasswordProps) {
    const { data, setData, post, processing, errors } = useForm<ResetPasswordForm>({
        token: token,
        email: email || '',
        password: '',
        password_confirmation: '',
    });

    const submit = () => {
        post('/reset-password');
    };

    return (
        <AuthLayout title="Reset Password">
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
        </AuthLayout>
    );
}

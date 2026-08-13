import { Link } from '@inertiajs/react';
import { Button, Typography, Alert } from 'antd';
import AuthLayout from '@layouts/AuthLayout';

const { Text } = Typography;

interface VerifyEmailProps {
    status?: string;
}

export default function VerifyEmail({ status }: VerifyEmailProps) {
    return (
        <AuthLayout title="Verify Email">
            {status === 'verification-link-sent' && (
                <Alert
                    message="A new verification link has been sent to your email address."
                    type="success"
                    showIcon
                    style={{ marginBottom: 24 }}
                />
            )}

            <Text type="secondary" style={{ display: 'block', marginBottom: 24 }}>
                Thanks for signing up! Before getting started, could you verify your email address by clicking on the link we just emailed to you?
            </Text>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <Link href="/email/verification-notification" method="post" as="button">
                    <Button type="primary" block size="large">
                        Resend Verification Email
                    </Button>
                </Link>

                <Link href="/logout" method="post" as="button">
                    <Button block size="large">
                        Logout
                    </Button>
                </Link>
            </div>
        </AuthLayout>
    );
}

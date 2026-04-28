import { Link } from '@inertiajs/react';
import { Button, Card, Typography, Alert } from 'antd';

const { Title, Text } = Typography;

export default function VerifyEmail({ status }) {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' }}>
            <Card style={{ width: 400, textAlign: 'center' }}>
                <Title level={2} style={{ marginBottom: 32 }}>Verify Email</Title>
                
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
            </Card>
        </div>
    );
}
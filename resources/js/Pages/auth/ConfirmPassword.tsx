import { Link } from '@inertiajs/react';
import { Button, Form, Input, Typography } from 'antd';
import { useForm } from '@inertiajs/react';
import AuthLayout from '@layouts/AuthLayout';

const { Text } = Typography;

interface ConfirmPasswordForm {
    password: string;
}

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors } = useForm<ConfirmPasswordForm>({
        password: '',
    });

    const submit = () => {
        post('/user/confirm-password');
    };

    return (
        <AuthLayout title="Confirm Password">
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
        </AuthLayout>
    );
}

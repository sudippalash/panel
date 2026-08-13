import { Link } from '@inertiajs/react';
import { Button, Form, Input, Typography } from 'antd';
import { useForm } from '@inertiajs/react';
import AuthLayout from '@layouts/AuthLayout';

const { Text } = Typography;

interface LoginForm {
    email: string;
    password: string;
    remember: boolean;
}

export default function Login() {
    const { data, setData, post, processing, errors } = useForm<LoginForm>({
        email: '',
        password: '',
        remember: false,
    });

    const submit = () => {
        post('/login');
    };

    return (
        <AuthLayout title="Login">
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
                        placeholder="Password"
                    />
                </Form.Item>

                <Form.Item>
                    <Button type="primary" htmlType="submit" loading={processing} block size="large">
                        Log in
                    </Button>
                </Form.Item>
            </Form>

            <div style={{ textAlign: 'center', marginTop: 16 }}>
                <Link href="/register">
                    <Button type="link">Need an account? Register</Button>
                </Link>
            </div>
        </AuthLayout>
    );
}

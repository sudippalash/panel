import { Link } from '@inertiajs/react';
import { Button, Form, Input, Typography } from 'antd';
import { useForm } from '@inertiajs/react';
import AuthLayout from '@layouts/AuthLayout';

const { Text } = Typography;

interface RegisterForm {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export default function Register() {
    const { data, setData, post, processing, errors } = useForm<RegisterForm>({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = () => {
        post('/register');
    };

    return (
        <AuthLayout title="Register">
            <Form layout="vertical" onFinish={submit}>
                <Form.Item label="Name" validateStatus={errors.name ? 'error' : ''} help={errors.name}>
                    <Input
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        placeholder="Full name"
                    />
                </Form.Item>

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

                <Form.Item label="Confirm Password" validateStatus={errors.password_confirmation ? 'error' : ''} help={errors.password_confirmation}>
                    <Input.Password
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        placeholder="Confirm password"
                    />
                </Form.Item>

                <Form.Item>
                    <Button type="primary" htmlType="submit" loading={processing} block size="large">
                        Register
                    </Button>
                </Form.Item>
            </Form>

            <div style={{ textAlign: 'center', marginTop: 16 }}>
                <Link href="/login">
                    <Button type="link">Already have an account? Login</Button>
                </Link>
            </div>
        </AuthLayout>
    );
}

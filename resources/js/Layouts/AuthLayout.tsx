import { Link } from '@inertiajs/react';
import { Card, Typography } from 'antd';
import type { ReactNode } from 'react';

const { Title } = Typography;

interface AuthLayoutProps {
    children: ReactNode;
    title: string;
}

export default function AuthLayout({ children, title }: AuthLayoutProps) {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' }}>
            <Card style={{ width: 400 }}>
                <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>{title}</Title>
                {children}
            </Card>
        </div>
    );
}

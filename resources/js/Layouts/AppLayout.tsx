import { useState } from "react";
import { Link, router } from "@inertiajs/react";
import { route } from "ziggy-js";
import {
    Layout,
    Menu,
    Button,
    theme,
} from "antd";
import type { ReactNode } from "react";

import {
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    DashboardOutlined,
    UserOutlined,
    FileOutlined,
    LogoutOutlined,
    TeamOutlined,
} from "@ant-design/icons";

const { Header, Sider, Content, Footer } = Layout;

const menuItems = [
    {
        key: "dashboard",
        icon: <DashboardOutlined />,
        label: (
            <Link href={route("dashboard")}>
                Dashboard
            </Link>
        ),
    },
    {
        key: "roles",
        icon: <TeamOutlined />,
        label: (
            <Link href={route("roles.index")}>
                Roles
            </Link>
        ),
    },
    {
        key: "logout",
        icon: <LogoutOutlined />,
        label: (
            <a
                href="#"
                onClick={(e) => {
                    e.preventDefault();
                    router.post(route("logout"));
                }}
            >
                Logout
            </a>
        ),
    },
    // {
    //     key: "users",
    //     icon: <UserOutlined />,
    //     label: (
    //         <Link href={route("users.index")}>
    //             Users
    //         </Link>
    //     ),
    // },
    // {
    //     key: "reports",
    //     icon: <FileOutlined />,
    //     label: (
    //         <Link href={route("reports.index")}>
    //             Reports
    //         </Link>
    //     ),
    // },
];

interface AppLayoutProps {
    children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
    const [collapsed, setCollapsed] = useState(false);

    const currentYear = new Date().getFullYear();

    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    return (
        <Layout style={{ minHeight: "100vh" }}>
            <Sider trigger={null} collapsible collapsed={collapsed}>
                <div
                    style={{
                        color: "#fff",
                        textAlign: "center",
                        padding: 16,
                        fontWeight: "bold",
                    }}
                >
                    My App
                </div>

                <Menu
                    theme="dark"
                    mode="inline"
                    defaultSelectedKeys={["dashboard"]}
                    items={menuItems}
                />
            </Sider>

            <Layout>
                <Header
                    style={{
                        padding: 0,
                        background: colorBgContainer,
                    }}
                >
                    <Button
                        type="text"
                        icon={
                            collapsed ? (
                                <MenuUnfoldOutlined />
                            ) : (
                                <MenuFoldOutlined />
                            )
                        }
                        onClick={() => setCollapsed(!collapsed)}
                        style={{
                            width: 64,
                            height: 64,
                            fontSize: 16,
                        }}
                    />
                </Header>

                <Content
                    style={{
                        margin: "24px 16px",
                        padding: 24,
                        minHeight: 280,
                        background: colorBgContainer,
                        borderRadius: borderRadiusLG,
                    }}
                >
                    {children}
                </Content>
        
                <Footer style={{ textAlign: 'center' }}>
                    Ant Design ©{currentYear} Created by Ant UED
                </Footer>
            </Layout>
        </Layout>
    );
}

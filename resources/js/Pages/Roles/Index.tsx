import { useState } from "react";
import { Link, router } from "@inertiajs/react";
import { route } from "ziggy-js";
import {
    Table,
    Button,
    Space,
    Tag,
    Modal,
    message,
    Dropdown,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import type { ReactNode } from "react";
import AppLayout from "@/Layouts/AppLayout";
import { PlusOutlined, EditOutlined, DeleteOutlined, MoreOutlined } from "@ant-design/icons";

interface Role {
    id: number;
    name: string;
    guard_name: string;
    permissions: Permission[];
    created_at: string;
    updated_at: string;
}

interface Permission {
    id: number;
    name: string;
    module: string;
}

interface PaginatedResponse<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
}

interface IndexProps {
    roles: PaginatedResponse<Role>;
}

export default function Index({ roles: initialRoles }: IndexProps) {
    const [roles, setRoles] = useState(initialRoles);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deletingRole, setDeletingRole] = useState<Role | null>(null);

    const handleDelete = (role: Role) => {
        setDeletingRole(role);
        setDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        if (!deletingRole) return;

        router.delete(route("roles.destroy", deletingRole.id), {
            onSuccess: () => {
                message.success("Role deleted successfully.");
                setDeleteModalOpen(false);
                setDeletingRole(null);
            },
            onError: () => {
                message.error("Failed to delete role.");
            },
        });
    };

    const columns: ColumnsType<Role> = [
        {
            title: "Name",
            dataIndex: "name",
            key: "name",
        },
        {
            title: "Guard",
            dataIndex: "guard_name",
            key: "guard_name",
        },
        {
            title: "Permissions",
            key: "permissions",
            render: (_, record) => (
                <Space wrap>
                    {record.permissions?.map((perm) => (
                        <Tag key={perm.id} color="blue">
                            {perm.name}
                        </Tag>
                    ))}
                </Space>
            ),
        },
        {
            title: "Actions",
            key: "actions",
            render: (_, record) => {
                const menu = {
                    items: [
                        {
                            label: "Edit",
                            icon: <EditOutlined />,
                            key: "edit",
                            onClick: () => router.visit(route("roles.edit", record.id)),
                        },
                        {
                            label: "Delete",
                            icon: <DeleteOutlined />,
                            key: "delete",
                            danger: true,
                            onClick: () => handleDelete(record),
                        },
                    ],
                };

                return (
                    <Dropdown menu={menu}>
                        <Button type="text" icon={<MoreOutlined />}>
                            Actions
                        </Button>
                    </Dropdown>
                );
            },
        },
    ];

    return (
        <AppLayout>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <h1>Roles</h1>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => router.visit(route("roles.create"))}>
                    Create Role
                </Button>
            </div>

            <Table
                columns={columns}
                dataSource={roles.data}
                pagination={{
                    current: roles.current_page,
                    pageSize: roles.per_page,
                    total: roles.total,
                    showSizeChanger: true,
                    showTotal: (total, range) => `${range[0]}-${range[1]} of ${total}`,
                    onChange: (page) => {
                        router.get(route("roles.index"), { page }, { preserveState: true, preserveScroll: true });
                    },
                }}
                rowKey="id"
                loading={false}
            />

            <Modal
                open={deleteModalOpen}
                title="Delete Role"
                content={`Are you sure you want to delete "${deletingRole?.name}"? This action cannot be undone.`}
                okText="Delete"
                okDanger
                cancelText="Cancel"
                onOk={confirmDelete}
                onCancel={() => setDeleteModalOpen(false)}
            />
        </AppLayout>
    );
}
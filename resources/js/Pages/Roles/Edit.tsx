import { useState } from "react";
import { router } from "@inertiajs/react";
import { route } from "ziggy-js";
import { Form, Button, Checkbox, Card, Divider, Space, Input } from "antd";
import AppLayout from "@/Layouts/AppLayout";
import { ArrowLeftOutlined } from "@ant-design/icons";

interface Permission {
    id: number;
    name: string;
    module: string;
}

interface Role {
    id: number;
    name: string;
    guard_name: string;
    permissions: Permission[];
}

interface PermissionsByModule {
    [module: string]: Permission[];
}

interface EditProps {
    role: Role;
    permissions: PermissionsByModule;
}

export default function Edit({ role: initialRole, permissions: initialPermissions }: EditProps) {
    const [form] = Form.useForm();
    const [submitting, setSubmitting] = useState(false);

    const permissions = Object.entries(initialPermissions).map(([module, perms]) => (
        <div key={module} style={{ marginBottom: 24 }}>
            <Divider>{module}</Divider>
            <Space direction="vertical" style={{ width: "100%" }}>
                {perms.map((perm) => (
                    <Form.Item
                        key={perm.id}
                        name={["permissions", perm.id]}
                        valuePropName="checked"
                        initialValue={initialRole.permissions?.some((p) => p.id === perm.id) ?? false}
                    >
                        <Checkbox>{perm.name}</Checkbox>
                    </Form.Item>
                ))}
            </Space>
        </div>
    ));

    const onFinish = (values: { name: string; permissions: Record<number, boolean> }) => {
        setSubmitting(true);
        const selectedPermissions = Object.entries(values.permissions)
            .filter(([, checked]) => checked)
            .map(([id]) => parseInt(id));

        router.put(route("roles.update", initialRole.id), {
            name: values.name,
            permissions: selectedPermissions,
        }, {
            onSuccess: () => {
                setSubmitting(false);
            },
            onError: () => {
                setSubmitting(false);
            },
        });
    };

    const onCancel = () => {
        router.visit(route("roles.index"));
    };

    return (
        <AppLayout>
            <div style={{ maxWidth: 800, margin: "0 auto" }}>
                <div style={{ display: "flex", alignItems: "center", marginBottom: 24, gap: 16 }}>
                    <Button type="text" icon={<ArrowLeftOutlined />} onClick={onCancel}>
                        Back
                    </Button>
                    <h1>Edit Role</h1>
                </div>

                <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{ name: initialRole.name }}>
                    <Card title="Basic Information" style={{ marginBottom: 24 }}>
                        <Form.Item
                            name="name"
                            label="Role Name"
                            rules={[{ required: true, message: "Please enter role name" }]}
                        >
                            <Input placeholder="Enter role name" />
                        </Form.Item>
                    </Card>

                    <Card title="Permissions">
                        {permissions}
                    </Card>

                    <div style={{ display: "flex", justifyContent: "flex-end", gap: 16, marginTop: 24 }}>
                        <Button type="default" onClick={onCancel}>
                            Cancel
                        </Button>
                        <Button type="primary" htmlType="submit" loading={submitting}>
                            Update Role
                        </Button>
                    </div>
                </Form>
            </div>
        </AppLayout>
    );
}
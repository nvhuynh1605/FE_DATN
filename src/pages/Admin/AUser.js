import { Button, Form, Input, Modal, Select, Table, notification } from "antd";
import { CiEdit } from "react-icons/ci";
import { IoKeySharp, IoLockClosedSharp } from "react-icons/io5";
import AdminToolbar from "./components/AdminToolbar";
import { TABLE_PAGINATION } from "./components/tableConfig";
import StatusTag from "../../components/StatusTag/StatusTag";
import useFormModal from "../../hooks/useFormModal";
import useSearchList from "../../hooks/useSearchList";
import { getUsers, register, searchUsers, updateUser } from "../../api/userApi";
import { getErrorMessage } from "../../api/client";
import { STATUS, USER_STATUS_TAGS, toSelectOptions } from "../../constants/status";
import { getRole } from "../../utils/auth";

const ROLE_OPTIONS = [
  { value: "admin", label: "Quản trị viên" },
  { value: "", label: "Người dùng" },
];

const toFormValues = ({ username, email, phoneNum, role, status }) => ({
  username,
  email,
  phoneNum,
  role,
  status,
});

function AUser() {
  const { items, loading, query, setQuery, reload } = useSearchList(getUsers, searchUsers);
  const [form] = Form.useForm();
  const modal = useFormModal(form, toFormValues);
  const isSuperAdmin = getRole() === "superadmin";

  const handleSave = async () => {
    const values = await form.validateFields().catch(() => null);
    if (!values) return;

    try {
      if (modal.isEdit) {
        await updateUser(modal.record._id, values);
        notification.success({ message: "User updated successfully" });
      } else {
        await register(values);
        notification.success({ message: "User added successfully" });
      }
      modal.close();
      reload();
    } catch (error) {
      notification.error({ message: getErrorMessage(error, "Failed to save user.") });
    }
  };

  const setUserStatus = async (user, status) => {
    const action = status === STATUS.ACTIVE ? "unlock" : "lock";
    try {
      await updateUser(user._id, { status });
      notification.success({ message: `User ${action}ed successfully` });
      reload();
    } catch {
      notification.error({ message: `Failed to ${action} user.` });
    }
  };

  const confirmLock = (user) =>
    Modal.confirm({
      title: "Lock user",
      content: `Are you sure you want to lock "${user.username}"? They will not be able to log in.`,
      okText: "Lock",
      okButtonProps: { danger: true },
      cancelText: "Cancel",
      onOk: () => setUserStatus(user, STATUS.INACTIVE),
    });

  const columns = [
    {
      title: "Action",
      width: 120,
      render: (_, user) => (
        <>
          <Button type="link" onClick={() => modal.openEdit(user)}>
            <CiEdit className="text-lg" />
          </Button>
          {user.role !== "superadmin" &&
            (user.status === STATUS.ACTIVE ? (
              <Button type="link" danger onClick={() => confirmLock(user)}>
                <IoLockClosedSharp className="text-lg" />
              </Button>
            ) : (
              <Button type="link" onClick={() => setUserStatus(user, STATUS.ACTIVE)}>
                <IoKeySharp className="text-lg" />
              </Button>
            ))}
        </>
      ),
    },
    { title: "Username", dataIndex: "username" },
    { title: "Email", dataIndex: "email" },
    { title: "Phone Number", dataIndex: "phoneNum" },
    { title: "Role", dataIndex: "role" },
    {
      title: "Status",
      dataIndex: "status",
      render: (status) => <StatusTag status={status} tags={USER_STATUS_TAGS} />,
    },
  ];

  // Khi thêm mới thì các trường đều bắt buộc, khi sửa thì không.
  const requiredWhenCreating = (rule) => (modal.isEdit ? [] : [{ required: true, ...rule }]);

  return (
    <>
      <AdminToolbar
        title="List users"
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder="Search by username, email, phone"
        onAdd={modal.openCreate}
      />
      <Table
        rowKey="_id"
        columns={columns}
        dataSource={items}
        loading={loading}
        scroll={{ y: 400 }}
        pagination={TABLE_PAGINATION}
      />

      <Modal
        title={modal.isEdit ? "Update User" : "Add New User"}
        open={modal.open}
        onOk={handleSave}
        onCancel={modal.close}
        forceRender
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="username"
            label="Username"
            rules={requiredWhenCreating({ message: "Please enter the username" })}
          >
            <Input />
          </Form.Item>
          {!modal.isEdit && (
            <Form.Item
              name="password"
              label="Password"
              rules={requiredWhenCreating({ message: "Please enter the password" })}
            >
              <Input.Password />
            </Form.Item>
          )}
          <Form.Item
            name="email"
            label="Email"
            rules={[
              ...requiredWhenCreating({ message: "Please enter the email" }),
              { type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="phoneNum"
            label="Phone Number"
            rules={requiredWhenCreating({ message: "Enter the phone number" })}
          >
            <Input />
          </Form.Item>
          {isSuperAdmin && (
            <Form.Item name="role" label="Role">
              <Select placeholder="Select a role" options={ROLE_OPTIONS} />
            </Form.Item>
          )}
          <Form.Item name="status" label="Status">
            <Select placeholder="Select a status" options={toSelectOptions(USER_STATUS_TAGS)} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}

export default AUser;

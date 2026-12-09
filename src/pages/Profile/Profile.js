import { useCallback, useEffect, useState } from "react";
import { Button, Form, Input, Table, Tabs, Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import PageBreadcrumb from "../../components/PageBreadcrumb/PageBreadcrumb";
import useCurrentUser from "../../hooks/useCurrentUser";
import useFetch from "../../hooks/useFetch";
import { updateUser } from "../../api/userApi";
import { getFeedbacksByUser } from "../../api/feedbackApi";
import { getErrorMessage } from "../../api/client";
import { DEFAULT_AVATAR } from "../../constants";
import { formatDateTime } from "../../utils/format";
import { getUploadedFile, toFormData, uploadValueFromEvent } from "../../utils/form";

const FEEDBACK_COLUMNS = [
  { title: "Nội dung góp ý", dataIndex: "content" },
  { title: "Ngày gửi", dataIndex: "createdAt", width: 220, render: formatDateTime },
];

function FeedbackHistory({ userId }) {
  const { data: feedbacks, loading } = useFetch(
    async () => (userId ? getFeedbacksByUser(userId) : []),
    [userId],
    []
  );

  return (
    <Table
      rowKey="_id"
      columns={FEEDBACK_COLUMNS}
      dataSource={feedbacks}
      loading={loading}
      pagination={false}
      locale={{ emptyText: "Hiện chưa có dữ liệu" }}
    />
  );
}

// Nhập mật khẩu mới thì bắt buộc nhập mật khẩu hiện tại.
const currentPasswordRule = ({ getFieldValue }) => ({
  validator(_, value) {
    if (getFieldValue("newPassword") && !value) {
      return Promise.reject(new Error("Vui lòng nhập mật khẩu hiện tại để đổi mật khẩu!"));
    }
    return Promise.resolve();
  },
});

function PersonalInformation({ user, onUpdated }) {
  const [form] = Form.useForm();
  const [isEditing, setIsEditing] = useState(false);

  // Đưa form về dữ liệu hiện tại của user (khi tải xong hoặc khi huỷ chỉnh sửa)
  const fillForm = useCallback(() => {
    form.resetFields();
    if (user) {
      form.setFieldsValue({ username: user.username, email: user.email, phoneNum: user.phoneNum });
    }
  }, [form, user]);

  useEffect(fillForm, [fillForm]);

  const cancelEdit = () => {
    fillForm();
    setIsEditing(false);
  };

  const handleFinish = async ({ avatar, currentPassword, newPassword, ...profile }) => {
    const passwordChange = newPassword ? { currentPassword, newPassword } : {};
    const formData = toFormData({ ...profile, ...passwordChange }, { avatar: getUploadedFile(avatar) });

    try {
      await updateUser(user._id, formData);
      message.success("Cập nhật thông tin thành công!");
      setIsEditing(false);
      onUpdated();
    } catch (error) {
      message.error(getErrorMessage(error, "Cập nhật thất bại, vui lòng thử lại."));
    }
  };

  return (
    <Form
      form={form}
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      style={{ maxWidth: 600 }}
      onFinish={handleFinish}
      autoComplete="off"
      disabled={!isEditing}
    >
      <Form.Item
        name="avatar"
        label="Ảnh đại diện"
        valuePropName="fileList"
        getValueFromEvent={uploadValueFromEvent}
      >
        <Upload listType="picture" beforeUpload={() => false} maxCount={1}>
          <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
        </Upload>
      </Form.Item>
      <Form.Item
        label="Tài khoản"
        name="username"
        rules={[{ required: true, message: "Vui lòng nhập tài khoản!" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label="Email"
        name="email"
        rules={[{ required: true, message: "Vui lòng nhập email!" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        label="Số điện thoại"
        name="phoneNum"
        rules={[{ required: true, message: "Vui lòng nhập số điện thoại!" }]}
      >
        <Input />
      </Form.Item>

      {isEditing && (
        <>
          <Form.Item label="Mật khẩu mới" name="newPassword">
            <Input.Password placeholder="Để trống nếu không đổi" />
          </Form.Item>
          <Form.Item
            label="Mật khẩu hiện tại"
            name="currentPassword"
            dependencies={["newPassword"]}
            rules={[currentPasswordRule]}
          >
            <Input.Password />
          </Form.Item>
        </>
      )}

      <Form.Item wrapperCol={{ span: 24 }}>
        <div className="float-right">
          {isEditing ? (
            <div className="flex flex-row gap-2">
              <Button onClick={cancelEdit}>Huỷ</Button>
              <Button type="primary" htmlType="submit">
                Lưu
              </Button>
            </div>
          ) : (
            // `disabled` của Form áp dụng cho mọi nút bên trong, nên phải mở riêng nút này
            <Button type="primary" disabled={false} onClick={() => setIsEditing(true)}>
              Chỉnh sửa
            </Button>
          )}
        </div>
      </Form.Item>
    </Form>
  );
}

function Profile() {
  const { userId, user, reload } = useCurrentUser();

  const tabs = [
    {
      key: "info",
      label: "Thông tin cá nhân",
      children: <PersonalInformation user={user} onUpdated={reload} />,
    },
    {
      key: "feedback",
      label: "Lịch sử góp ý",
      children: <FeedbackHistory userId={userId} />,
    },
  ];

  return (
    <div className="max-w-[1240px] mx-auto mt-8">
      <PageBreadcrumb items={[{ title: "Thông tin cá nhân" }]} />
      <div className="flex flex-row max-w-[1240px] mx-auto mt-8 bg-white">
        <div className="w-3/12 p-4 flex justify-center">
          <img
            src={user?.avatar || DEFAULT_AVATAR}
            alt="avatar"
            className="w-[160px] h-[160px] object-cover rounded-full"
          />
        </div>
        <div className="flex-1">
          <Tabs defaultActiveKey="info" items={tabs} />
        </div>
      </div>
    </div>
  );
}

export default Profile;

import { useEffect, useState } from "react";
import { Button, Card, Form, Input, message } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import { AiFillMessage } from "react-icons/ai";
import { createFeedback } from "../../api/feedbackApi";
import { getErrorMessage } from "../../api/client";
import useCurrentUser from "../../hooks/useCurrentUser";

const TOGGLE_BUTTON_STYLE = {
  position: "fixed",
  bottom: 80,
  right: 25,
  fontSize: 20,
  padding: "25px 15px",
  borderRadius: "50%",
  zIndex: 1000,
};

const PANEL_STYLE = { position: "fixed", bottom: 140, right: 30, width: 300, zIndex: 1001 };

/** Nút nổi góc phải màn hình, mở form gửi góp ý. */
function FeedbackWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [form] = Form.useForm();
  const { userId, user } = useCurrentUser();

  // Điền sẵn email / SĐT nếu đã đăng nhập
  useEffect(() => {
    if (user) form.setFieldsValue({ email: user.email, phoneNum: user.phoneNum });
  }, [user, form]);

  const handleSubmit = async (values) => {
    try {
      await createFeedback({ ...values, userId });
      message.success("Gửi feedback thành công!");
      form.resetFields(["content"]);
      setIsOpen(false);
    } catch (error) {
      message.error(getErrorMessage(error, "Có lỗi xảy ra khi gửi feedback."));
    }
  };

  return (
    <div>
      <Button
        type="primary"
        style={TOGGLE_BUTTON_STYLE}
        onClick={() => setIsOpen((open) => !open)}
      >
        <AiFillMessage />
      </Button>

      {/* Chỉ ẩn bằng CSS (không unmount) để Form giữ dữ liệu và nhận được setFieldsValue ở trên */}
      <Card
        title="Gửi Feedback"
        style={{ ...PANEL_STYLE, display: isOpen ? undefined : "none" }}
        extra={<CloseOutlined className="cursor-pointer" onClick={() => setIsOpen(false)} />}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Vui lòng nhập email!" },
              { type: "email", message: "Email không hợp lệ!" },
            ]}
          >
            <Input placeholder="Nhập email của bạn" />
          </Form.Item>
          <Form.Item
            label="Số điện thoại"
            name="phoneNum"
            rules={[{ required: true, message: "Vui lòng nhập số điện thoại!" }]}
          >
            <Input placeholder="Nhập số điện thoại của bạn" />
          </Form.Item>
          <Form.Item
            label="Nội dung"
            name="content"
            rules={[{ required: true, message: "Vui lòng nhập nội dung!" }]}
          >
            <Input.TextArea rows={4} placeholder="Nhập nội dung feedback" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Gửi
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}

export default FeedbackWidget;

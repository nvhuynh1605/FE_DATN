import { Button, Form, Input, message } from "antd";
import { register } from "../../api/userApi";
import { getErrorMessage } from "../../api/client";

// Xác nhận mật khẩu phải trùng với ô "password".
const confirmPasswordRule = ({ getFieldValue }) => ({
  validator(_, value) {
    if (!value || getFieldValue("password") === value) return Promise.resolve();
    return Promise.reject(new Error("Mật khẩu xác nhận không khớp!"));
  },
});

function RegisterForm({ onSwitchToLogin }) {
  const handleFinish = async ({ confirmPassword, ...values }) => {
    try {
      await register(values);
      message.success("Đăng ký thành công! Bạn có thể đăng nhập ngay.");
      onSwitchToLogin();
    } catch (error) {
      message.error(getErrorMessage(error, "Đăng ký thất bại!"));
    }
  };

  return (
    <div className="flex justify-center items-center w-full">
      <Form name="register_form" layout="vertical" className="w-3/5" onFinish={handleFinish}>
        <div className="text-center text-xl mb-6 font-bold">Đăng ký</div>
        <Form.Item
          label="Tài khoản"
          name="username"
          rules={[
            { required: true, message: "Vui lòng nhập tài khoản!" },
            { min: 4, message: "Tài khoản phải có ít nhất 4 ký tự!" },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Vui lòng nhập email!" },
            { type: "email", message: "Email không hợp lệ!" },
          ]}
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
        <Form.Item
          label="Mật khẩu"
          name="password"
          rules={[
            { required: true, message: "Vui lòng nhập mật khẩu!" },
            { min: 6, message: "Mật khẩu phải có ít nhất 6 ký tự!" },
          ]}
        >
          <Input.Password />
        </Form.Item>
        <Form.Item
          label="Xác nhận mật khẩu"
          name="confirmPassword"
          dependencies={["password"]}
          rules={[{ required: true, message: "Vui lòng xác nhận mật khẩu!" }, confirmPasswordRule]}
        >
          <Input.Password />
        </Form.Item>
        <Form.Item className="mb-2">
          <Button type="primary" htmlType="submit" block>
            Đăng ký
          </Button>
        </Form.Item>
        <div className="text-right">
          Đã có tài khoản?{" "}
          <span onClick={onSwitchToLogin} className="text-blue-500 cursor-pointer">
            Đăng nhập
          </span>
        </div>
      </Form>
    </div>
  );
}

export default RegisterForm;

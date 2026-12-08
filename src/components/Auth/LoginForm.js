import { Button, Form, Input, message } from "antd";
import { login } from "../../api/userApi";
import { getErrorMessage } from "../../api/client";
import { isAdminRole, saveSession } from "../../utils/auth";

function LoginForm({ onLoginSuccess, onSwitchToRegister }) {
  const handleFinish = async (values) => {
    try {
      const session = await login(values);
      saveSession(session);

      if (isAdminRole(session.role)) {
        window.location.href = "/admin";
        return;
      }

      message.success("Đăng nhập thành công!");
      onLoginSuccess?.();
    } catch (error) {
      message.error(getErrorMessage(error, "Đăng nhập thất bại!"));
    }
  };

  return (
    <div className="flex justify-center items-center w-full">
      <Form name="login_form" layout="vertical" className="w-3/5" onFinish={handleFinish}>
        <div className="text-center text-xl mb-6 font-bold">Đăng nhập</div>
        <Form.Item
          label="Tài khoản"
          name="username"
          rules={[{ required: true, message: "Vui lòng nhập tài khoản!" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Mật khẩu"
          name="password"
          rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}
        >
          <Input.Password />
        </Form.Item>
        <Form.Item className="mb-2">
          <Button type="primary" htmlType="submit" block>
            Đăng nhập
          </Button>
        </Form.Item>
        <div className="text-right">
          Chưa có tài khoản?{" "}
          <span onClick={onSwitchToRegister} className="text-blue-500 cursor-pointer">
            Đăng ký
          </span>
        </div>
      </Form>
    </div>
  );
}

export default LoginForm;

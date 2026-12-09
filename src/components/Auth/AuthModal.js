import { useState } from "react";
import { Modal } from "antd";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

/** Modal đăng nhập / đăng ký (chuyển qua lại giữa 2 form). */
function AuthModal({ open, onClose, onLoginSuccess }) {
  const [mode, setMode] = useState("login");

  const handleLoginSuccess = () => {
    onClose();
    onLoginSuccess?.();
  };

  return (
    <Modal open={open} onCancel={onClose} width={550} footer={null} destroyOnClose>
      {mode === "login" ? (
        <LoginForm
          onLoginSuccess={handleLoginSuccess}
          onSwitchToRegister={() => setMode("register")}
        />
      ) : (
        <RegisterForm onSwitchToLogin={() => setMode("login")} />
      )}
    </Modal>
  );
}

export default AuthModal;

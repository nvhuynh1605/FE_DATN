import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Dropdown, Modal } from "antd";
import { IoPersonOutline } from "react-icons/io5";
import { CiLogout } from "react-icons/ci";
import { GoListUnordered } from "react-icons/go";
import { BsCart3 } from "react-icons/bs";
import ICDown from "../../../assets/icons/ICDown";
import AuthModal from "../../Auth/AuthModal";
import useCurrentUser from "../../../hooks/useCurrentUser";
import { clearSession, getUserId } from "../../../utils/auth";
import { getCartIds } from "../../../utils/cart";

const menuItemClass = "w-[200px] flex flex-row items-center text-lg gap-2";

function Greeting({ onLogout }) {
  const { user } = useCurrentUser();

  const menuItems = [
    {
      key: "profile",
      label: (
        <Link to="/profile" className={menuItemClass}>
          <IoPersonOutline /> Thông tin cá nhân
        </Link>
      ),
    },
    {
      key: "orders",
      label: (
        <Link to="/order-history" className={menuItemClass}>
          <GoListUnordered /> Lịch sử mua hàng
        </Link>
      ),
    },
    {
      key: "logout",
      label: (
        <div className={menuItemClass}>
          <CiLogout /> Đăng xuất
        </div>
      ),
      onClick: onLogout,
    },
  ];

  return (
    <Dropdown menu={{ items: menuItems }} trigger={["click"]} placement="bottomRight" arrow>
      <div className="flex flex-row gap-1 items-center text-base font-semibold text-white cursor-pointer">
        <div>Xin chào, {user?.username}</div>
        <ICDown />
      </div>
    </Dropdown>
  );
}

function UserMenu() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => Boolean(getUserId()));
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const navigate = useNavigate();
  const cartCount = getCartIds().length;

  const confirmLogout = () =>
    Modal.confirm({
      title: "Đăng xuất",
      content: "Bạn có chắc chắn muốn đăng xuất?",
      okText: "Đăng xuất",
      cancelText: "Huỷ",
      onOk: () => {
        clearSession();
        setIsLoggedIn(false);
        navigate("/");
      },
    });

  return (
    <div className="flex flex-row gap-4 items-center">
      {isLoggedIn ? (
        <Greeting onLogout={confirmLogout} />
      ) : (
        <>
          <p
            className="text-lg font-semibold text-white cursor-pointer"
            onClick={() => setIsAuthModalOpen(true)}
          >
            Đăng nhập
          </p>
          <AuthModal
            open={isAuthModalOpen}
            onClose={() => setIsAuthModalOpen(false)}
            onLoginSuccess={() => setIsLoggedIn(true)}
          />
        </>
      )}
      <Link to="/cart" className="text-white cursor-pointer relative">
        <div className="absolute bottom-3 -right-2 bg-red-500 px-[5px] text-[10px] rounded-full">
          {cartCount}
        </div>
        <BsCart3 className="text-lg" />
      </Link>
    </div>
  );
}

export default UserMenu;

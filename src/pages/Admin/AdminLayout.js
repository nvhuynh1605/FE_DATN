import { Layout, Menu, Modal } from "antd";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  DashboardOutlined,
  OrderedListOutlined,
  ShopOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { TbCategory } from "react-icons/tb";
import { IoMdNotificationsOutline } from "react-icons/io";
import { IoNewspaperOutline } from "react-icons/io5";
import { MdLogout, MdOutlineCommentBank, MdOutlineFeedback } from "react-icons/md";
import { ICAdminLogo } from "../../assets/icons/ICAdminLogo";
import { clearSession } from "../../utils/auth";

const { Header, Sider, Content } = Layout;

const MENU = [
  { path: "/admin", label: "Dashboard", icon: <DashboardOutlined /> },
  { path: "/admin/product", label: "Product", icon: <ShopOutlined /> },
  { path: "/admin/category", label: "Category", icon: <TbCategory /> },
  { path: "/admin/user", label: "User", icon: <UserOutlined /> },
  { path: "/admin/order", label: "Order", icon: <OrderedListOutlined /> },
  { path: "/admin/news", label: "News", icon: <IoNewspaperOutline /> },
  { path: "/admin/feedback", label: "Feedback", icon: <MdOutlineFeedback /> },
  { path: "/admin/comment", label: "Comment", icon: <MdOutlineCommentBank /> },
];

const MENU_ITEMS = MENU.map(({ path, label, icon }) => ({
  key: path,
  icon,
  label: <Link to={path}>{label}</Link>,
}));

function AdminLayout({ children }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const confirmLogout = () =>
    Modal.confirm({
      title: "Confirm Logout",
      content: "Bạn có chắc chắn muốn đăng xuất?",
      okText: "Yes, log me out",
      cancelText: "Cancel",
      onOk: () => {
        clearSession();
        navigate("/");
      },
    });

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider collapsible>
        <div className="flex justify-center text-center">
          <ICAdminLogo width="100" height="80" />
        </div>
        <Menu theme="dark" mode="inline" selectedKeys={[pathname]} items={MENU_ITEMS} />
      </Sider>
      <Layout>
        <Header style={{ background: "#fff", padding: 0 }}>
          <div className="flex gap-4 justify-end items-center h-full mr-10">
            <IoMdNotificationsOutline className="text-2xl" />
            <MdLogout className="text-2xl cursor-pointer" onClick={confirmLogout} />
          </div>
        </Header>
        <Content style={{ margin: "24px 16px 0" }}>
          <div style={{ padding: 24, minHeight: 360 }}>{children}</div>
        </Content>
      </Layout>
    </Layout>
  );
}

export default AdminLayout;

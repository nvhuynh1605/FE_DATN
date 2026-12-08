import { Link } from "react-router-dom";
import { MdLocationOn, MdEmail, MdLocalPhone } from "react-icons/md";
import { ICLogo } from "../../../assets/icons/ICLogo";

const ADDRESS = "55 Giải Phóng, Hai Bà Trưng, Hà Nội";

// `to` trống = trang chưa có, chỉ hiển thị chữ.
const LINK_GROUPS = [
  {
    title: "DỊCH VỤ",
    links: [
      { label: "Giới thiệu", to: "/about" },
      { label: "Tin Tức", to: "/news" },
      { label: "Điều khoản sử dụng" },
      { label: "Chính sách bảo mật thông tin cá nhân" },
      { label: "Chính sách bảo mật thanh toán" },
    ],
  },
  {
    title: "Tài khoản của tôi",
    links: [
      { label: "Chi tiết tài khoản", to: "/profile" },
      { label: "Lịch sử mua hàng", to: "/order-history" },
    ],
  },
];

const CONTACTS = [
  { icon: <MdLocationOn />, text: ADDRESS },
  { icon: <MdEmail />, text: "cskh@gmail.com.vn" },
  { icon: <MdLocalPhone />, text: "1900636467" },
];

function LinkGroup({ title, links }) {
  return (
    <div className="w-1/3">
      <p className="font-medium text-lg mb-2">{title}</p>
      <div className="flex flex-col gap-3">
        {links.map(({ label, to }) =>
          to ? (
            <Link key={label} to={to}>
              {label}
            </Link>
          ) : (
            <span key={label}>{label}</span>
          )
        )}
      </div>
    </div>
  );
}

function Footer() {
  const [serviceLinks, accountLinks] = LINK_GROUPS;

  return (
    <footer className="flex flex-col w-[1240px] mx-auto bg-white py-4">
      <div className="flex flex-row">
        <div className="flex flex-col gap-2 w-1/3 p-4">
          <Link to="/" className="flex justify-center">
            <ICLogo fillColor="red" width="300" height="70" />
          </Link>
          <div className="mt-3">{ADDRESS}</div>
          <div>
            Nơi hội tụ những cuốn sách hay nhất dành cho bạn. Khám phá thế giới tri thức và cảm hứng
            qua từng trang sách.
            <br />
            <br />
            Hỗ trợ 24/7 qua hotline: <p className="text-blue-400">+84 123 456 789</p>
          </div>
        </div>
        <div className="flex flex-1 flex-row gap-3 p-4">
          <LinkGroup {...serviceLinks} />
          <div className="w-1/3">
            <p className="font-medium text-lg mb-2">Liên hệ</p>
            <div className="flex flex-col gap-3">
              {CONTACTS.map(({ icon, text }) => (
                <div key={text} className="flex flex-row gap-1 items-center">
                  {icon}
                  {text}
                </div>
              ))}
            </div>
          </div>
          <LinkGroup {...accountLinks} />
        </div>
      </div>
      <div className="text-center">@2024</div>
    </footer>
  );
}

export default Footer;

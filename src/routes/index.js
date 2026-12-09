import Home from "../pages/Home/Home";
import About from "../pages/AboutUs/AboutUs";
import Category from "../pages/Category/Category";
import ProductDetail from "../pages/ProductDetail/ProductDetail";
import OrderHistory from "../pages/OrderHistory/OrderHistory";
import PaymentDetail from "../pages/PaymentDetail/PaymentDetail";
import SearchPage from "../pages/SearchPage/SearchPage";
import Profile from "../pages/Profile/Profile";
import Cart from "../pages/Cart/Cart";
import News from "../pages/News/News";
import NewsDetail from "../pages/NewsDetail/NewsDetail";
import Admin from "../pages/Admin/Admin";
import AProduct from "../pages/Admin/AProduct";
import ACategory from "../pages/Admin/ACategory";
import AUser from "../pages/Admin/AUser";
import AOrder from "../pages/Admin/AOrder";
import AComment from "../pages/Admin/AComment";
import AFeedback from "../pages/Admin/AFeedback";
import ANews from "../pages/Admin/ANews";

// Trang khách hàng: dùng Layout (header + footer)
const publicRoutes = [
  { path: "/", component: Home },
  { path: "/home", component: Home },
  { path: "/about", component: About },
  { path: "/category", component: Category },
  { path: "/product-detail", component: ProductDetail },
  { path: "/order-history", component: OrderHistory },
  { path: "/payment-detail", component: PaymentDetail },
  { path: "/search", component: SearchPage },
  { path: "/profile", component: Profile },
  { path: "/cart", component: Cart },
  { path: "/news", component: News },
  { path: "/news-detail", component: NewsDetail },
];

// Trang quản trị: dùng AdminLayout (sidebar)
const adminRoutes = [
  { path: "/admin", component: Admin },
  { path: "/admin/product", component: AProduct },
  { path: "/admin/category", component: ACategory },
  { path: "/admin/user", component: AUser },
  { path: "/admin/order", component: AOrder },
  { path: "/admin/comment", component: AComment },
  { path: "/admin/feedback", component: AFeedback },
  { path: "/admin/news", component: ANews },
];

export { publicRoutes, adminRoutes };

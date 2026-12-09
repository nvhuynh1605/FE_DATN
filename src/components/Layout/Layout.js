import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import FeedbackWidget from "../FeedbackWidget/FeedbackWidget";

/** Layout cho các trang phía khách hàng. */
function Layout({ children }) {
  return (
    <div className="relative flex flex-col min-h-screen">
      <Header />
      <main className="pt-[60px] pb-8 flex-grow">{children}</main>
      <Footer />
      <FeedbackWidget />
    </div>
  );
}

export default Layout;

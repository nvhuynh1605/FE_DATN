import { BrowserRouter, Route, Routes } from "react-router-dom";
import { adminRoutes, publicRoutes } from "./routes";
import Layout from "./components/Layout/Layout";
import AdminLayout from "./pages/Admin/AdminLayout";
import ScrollToTopButton from "./components/ScrollToTop/ScrollToTop";

const renderRoutes = (routes, PageLayout) =>
  routes.map(({ path, component: Page }) => (
    <Route
      key={path}
      path={path}
      element={
        <PageLayout>
          <Page />
        </PageLayout>
      }
    />
  ));

function App() {
  return (
    <BrowserRouter>
      <div className="bg-[#f5f5f5]">
        <Routes>
          {renderRoutes(publicRoutes, Layout)}
          {renderRoutes(adminRoutes, AdminLayout)}
        </Routes>
      </div>
      <ScrollToTopButton />
    </BrowserRouter>
  );
}

export default App;

import { Breadcrumb } from "antd";

/** Breadcrumb luôn bắt đầu bằng "Trang chủ". */
function PageBreadcrumb({ items }) {
  return (
    <Breadcrumb separator=">" items={[{ title: "Trang chủ", href: "/home" }, ...items]} />
  );
}

export default PageBreadcrumb;

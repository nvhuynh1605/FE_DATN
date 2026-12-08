# DAT Frontend

Website bán sách (React + Ant Design + Tailwind), gọi API của `BE-DATN`.

## Chạy

```bash
npm install
cp .env.example .env   # tuỳ chọn: đổi REACT_APP_API_URL nếu backend không ở localhost:3001
npm start              # http://localhost:3000
```

## Cấu trúc `src/`

```
api/            Hàm gọi API, mỗi file một tài nguyên. client.js: axios dùng chung (baseURL, token)
hooks/          useFetch (tải dữ liệu), useSearchList (danh sách + tìm kiếm),
                useFormModal (modal thêm/sửa), useCurrentUser
constants/      Trạng thái + màu hiển thị, hằng số chung
utils/          auth (phiên đăng nhập), cart (giỏ hàng), format (tiền, ngày), form, paypal
components/     Component dùng chung: Layout, Auth, CheckoutModal, ProductListing, ...
pages/          Trang khách hàng; pages/Admin/ là trang quản trị (+ Admin/components dùng chung)
routes/         Danh sách route: publicRoutes (Layout) và adminRoutes (AdminLayout)
```

## Quy ước

- Không gọi `axios` trực tiếp trong component, luôn dùng hàm trong `src/api/`.
- Tải dữ liệu bằng `useFetch(() => api(...), [deps], initialValue)`.
- Trang admin dạng bảng: `useSearchList` + `AdminToolbar` + `actionColumn` + `confirmDelete`.

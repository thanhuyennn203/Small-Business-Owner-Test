# Sample Implementation Log — `GET /api/categories` (`TSJ-9`)

- **Người thực hiện:** Hứa Thị Ngọc Huyền (FrontEnd) — *tổng hợp & chuẩn hóa từ buổi review của Team FE (Ngọc Huyền, Tường Vân, chị Duyên)*
- **Jira Issue:** `TSJ-9` — `[FE] Create sample GET categories feature (Ngoc Huyen)`
- **Branch:** `feature/TSJ-9-ngochuyen-get-categories-sample`
- **Mục đích:** Bản mẫu FrontEnd chuẩn chính thức của BOBA Team (để áp dụng đồng nhất khi dựng **repo chính thức**) cho chức năng `GET /api/categories`: chuẩn hóa khung Layout/Routing, tầng `apiClient` + `ApiError` + JWT Interceptor, Design System (Ant Design v6 + Boba Tea&Coffee Palette + Font Roboto), và cấu trúc Feature-based (Constants → Services → Custom Hooks → UI Components → Page).

---

## 1. Quy trình đã thực hiện từ đầu đến cuối

1. **Chuẩn bị Git & Jira:**
   - Tạo thẻ `TSJ-9` trên Jira, gán Assignee và chuyển sang **In Progress**.
   - Kiểm tra email Git trùng email Jira, cập nhật `develop` mới nhất (`git pull --ff-only origin develop`) và tách nhánh `feature/TSJ-9-ngochuyen-get-categories-sample`.
2. **Cài đặt thư viện & cấu hình môi trường FrontEnd:**
   - Đồng bộ thư viện bằng `npm ci`, cài đặt bộ thư viện đã chốt: `antd` (v6, tương thích React 19 native), `@ant-design/icons`, `@fontsource/roboto`, `dayjs`, cùng `prettier` và `eslint-config-prettier` (devDependencies).
   - Thiết lập `.prettierrc`, script `npm run format` trong `package.json`, tạo `.env.example` + `.env` cá nhân (bị chặn bởi `.gitignore`), và cấu hình cố định port `5173` kèm proxy `/api` → `http://localhost:5000` trong `vite.config.js`.
3. **Dựng kiến trúc Feature-based hoàn chỉnh (Giai đoạn 0 + Sample `GET /api/categories`):**
   - **Khung ứng dụng & Layout:** Tách `src/app/App.jsx` & `src/app/routes.jsx`, dựng `MainLayout`, `Sidebar` (logo **Boba Tea&Coffee**), `PageHeader` và bộ Common UI (`PageLoader`, `EmptyState`, `ErrorState`).
   - **Tầng API chuẩn hóa:** Nâng cấp `src/services/apiClient.js` thay thế `api.js` cũ, tích hợp class **`ApiError`**, **Request Interceptor gắn JWT Bearer token** (`sbo_access_token`), và **Response Interceptor** bóc tách `{ success, message, data, meta }` / chuẩn hóa lỗi `{ success: false, message, errors }`.
   - **Hiển thị lỗi chi tiết:** `ErrorState.jsx` hỗ trợ hiển thị cả `error.message` lẫn danh sách lỗi validation `error.errors` (`field: message`) kèm nút **Try Again**.
   - **Dọn file boilerplate thừa:** Gỡ bỏ `src/services/api.js`, `src/App.jsx`, `src/App.css`, `src/index.css` cũ để cây thư mục sạch 100%, không trùng lặp.
4. **Kiểm tra chất lượng trước khi push PR:**
   - Tuân thủ cú pháp **Ant Design v6** (`Space orientation="vertical"`, `Alert title="..."`) để Console sạch 0 lỗi/warning.
   - Chạy `npm run format`, `npm run lint`, `npm run build` và kiểm tra đủ 4 trạng thái UI (`Loading`, `Empty`, `Error + Validation Details + Retry`, `Success + Pagination`) trên `http://localhost:5173`.

---

## 2. Cấu trúc thư mục & Vai trò từng file

```text
frontend/
├── .env.example
├── .prettierrc
├── package.json / package-lock.json
├── vite.config.js
├── docs/
│   └── sample-get-categories.md
└── src/
    ├── app/
    │   ├── App.jsx
    │   └── routes.jsx
    ├── components/
    │   ├── common/
    │   │   ├── EmptyState.jsx
    │   │   ├── ErrorState.jsx
    │   │   └── PageLoader.jsx
    │   └── layout/
    │       ├── MainLayout.jsx
    │       ├── PageHeader.jsx
    │       └── Sidebar.jsx
    ├── constants/
    │   ├── apiEndpoints.js
    │   ├── pagination.js
    │   └── routes.js
    ├── features/
    │   └── categories/
    │       ├── components/
    │       │   └── CategoryTable.jsx
    │       ├── hooks/
    │       │   └── useCategories.js
    │       └── pages/
    │           └── CategoriesPage.jsx
    ├── services/
    │   ├── apiClient.js
    │   ├── categoryService.js
    │   ├── healthService.js
    │   └── mock/
    │       └── categoriesMock.js
    ├── styles/
    │   ├── global.css
    │   └── variables.css
    ├── theme/
    │   └── antdTheme.js
    └── main.jsx
```

### Chi tiết vai trò từng file

| Tầng | File | Vai trò & Nhiệm vụ |
| :--- | :--- | :--- |
| **Config** | `frontend/.env.example` | File mẫu biến môi trường (`VITE_API_URL`, `VITE_USE_MOCK`) để mọi thành viên copy thành `.env`. |
| **Config** | `frontend/.prettierrc` | Quy chuẩn format code tự động dùng chung cho cả team FE để tránh conflict. |
| **Config** | `frontend/vite.config.js` | Cố định `port: 5173` (`strictPort: true`) và proxy `/api` → `http://localhost:5000`. |
| **App Core** | `src/app/App.jsx` | Root component bọc `<ConfigProvider theme={antdTheme}>`, `<AntdApp>` và `<BrowserRouter>`. |
| **App Core** | `src/app/routes.jsx` | Khai báo toàn bộ route trong `MainLayout` và route fallback (`*`) về `/categories`. |
| **Layout** | `src/components/layout/MainLayout.jsx` | Khung giao diện chính gồm `Sidebar` + `Layout.Content` chứa `<Outlet />`. |
| **Layout** | `src/components/layout/Sidebar.jsx` | Thanh điều hướng trái kèm logo **Boba Tea&Coffee** và AntD `<Menu>` (responsive tự thu gọn trên màn hình nhỏ). |
| **Layout** | `src/components/layout/PageHeader.jsx` | Tiêu đề trang, mô tả ngắn và cụm nút hành động dùng chung mọi màn hình. |
| **Common UI** | `src/components/common/PageLoader.jsx` | Trạng thái Loading tập trung bằng AntD `<Spin size="large" />`. |
| **Common UI** | `src/components/common/EmptyState.jsx` | Trạng thái không có dữ liệu bằng AntD `<Empty>` kèm nút hành động tùy chọn. |
| **Common UI** | `src/components/common/ErrorState.jsx` | Trạng thái lỗi bằng AntD `<Result status="error">`, hiển thị `error.message`, danh sách chi tiết `error.errors` (`field: message`) và nút `Try Again`. |
| **Constants** | `src/constants/routes.js` | Tập trung hằng số đường dẫn trang (`ROUTES.CATEGORIES`) — không hardcode. |
| **Constants** | `src/constants/apiEndpoints.js` | Tập trung đường dẫn API (`HEALTH`, `CATEGORIES`) — không hardcode. |
| **Constants** | `src/constants/pagination.js` | Hằng số phân trang mặc định (`DEFAULT_PAGE`, `DEFAULT_LIMIT`, `PAGE_SIZE_OPTIONS`). |
| **Theme** | `src/theme/antdTheme.js` | Cấu hình tập trung `ConfigProvider` (token màu Coolors `#8C1C13`, `#BF4342`, `#E7D7C1`, `#A78A7F`, `#735751`, font **Roboto**, style `Layout`, `Menu`, `Table`, `Button`). |
| **Styles** | `src/styles/variables.css` & `global.css` | CSS Custom Properties cho 5 màu chủ đạo, font Roboto và màu nền trang `#FAF6F0`. |
| **Service** | `src/services/apiClient.js` | Axios instance duy nhất + class **`ApiError`** + **Request Interceptor gắn JWT Bearer token** + **Response Interceptor** chuẩn hóa JSON Response & lỗi. |
| **Service** | `src/services/categoryService.js` | Hàm `getCategories({ page, limit })` gọi `GET /api/categories`, hỗ trợ fallback `meta` và chuyển đổi linh hoạt giữa API thật và Mock Mode. |
| **Service** | `src/services/healthService.js` | Cập nhật dùng chung `apiClient` và `API_ENDPOINTS.HEALTH`. |
| **Mock** | `src/services/mock/categoriesMock.js` | Dữ liệu mẫu 5 danh mục khớp `dbdiagram.io` (trả đúng format JSON của BE). |
| **Feature Hook** | `src/features/categories/hooks/useCategories.js` | Custom hook quản lý `categories`, `meta`, `isLoading`, `error` (đầy đủ `ApiError`), phân trang (`handlePageChange`) và `refetch`, chống race-condition bằng `isCancelled`. |
| **Feature UI** | `src/features/categories/components/CategoryTable.jsx` | Presentational component dùng AntD `Table` hiển thị danh mục & Pagination (không gọi API trực tiếp). |
| **Feature Page** | `src/features/categories/pages/CategoriesPage.jsx` | Lắp ghép `PageHeader`, `PageLoader`, `EmptyState`, `ErrorState`, `CategoryTable` với đủ 4 trạng thái UI. |
| **Entry** | `src/main.jsx` | Nhúng `@fontsource/roboto` (400/500/700), `antd/dist/reset.css`, `variables.css`, `global.css` và render `src/app/App.jsx`. |

---

## 3. Luồng dữ liệu chuẩn (Data Flow)

```text
MainLayout (Sidebar + Outlet)
  └── CategoriesPage.jsx (PageHeader + 4 trạng thái: Loading / Empty / Error / Table)
        └── useCategories.js (quản lý state, pagination, ApiError, refetch)
              └── categoryService.js -> getCategories({ page, limit })
                    ├── [VITE_USE_MOCK=true]  → categoriesMock.js (dữ liệu mẫu đúng format BE)
                    └── [VITE_USE_MOCK=false] → apiClient.js (Axios + JWT + ApiError) → GET /api/categories?page=&limit=
```

---

## 4. Quy ước áp dụng trong bản mẫu (FE & BE cùng nắm)

- **Chuẩn JSON Response đã chốt với BE:**
  - Thành công: `{ success: true, message, data, meta: { page, limit, total, totalPages } }`
  - Lỗi (`400/401/404/409/500`): `{ success: false, message, errors: [{ field, message }] }`
- **Tách tầng & Clean Code:** Component UI tuyệt đối không gọi `axios` trực tiếp; không hardcode URL/màu/hằng số; chỉ duy nhất 1 `apiClient.js`; đặt tên tiếng Anh đúng chuẩn (`PascalCase` component, `camelCase` hook/service/hàm, `UPPER_SNAKE_CASE` constant).
- **Ant Design v6 + React 19:** Sử dụng cú pháp mới (`Space orientation="vertical"`, `Alert title="..."`) để Console sạch 0 warning.

---

## 5. Cách kéo nhánh về chạy & kiểm thử

```powershell
# 1. Chuyển sang nhánh sample & vào thư mục frontend
git checkout feature/TSJ-9-ngochuyen-get-categories-sample
cd frontend

# 2. Cài đúng phiên bản thư viện từ package-lock.json
npm ci

# 3. Tạo file .env cá nhân từ file mẫu
Copy-Item .env.example .env
# - Giữ VITE_USE_MOCK=true để xem UI bằng dữ liệu mẫu ngay
# - Đổi VITE_USE_MOCK=false để nối trực tiếp tới Express BE (http://localhost:5000/api/categories)

# 4. Kiểm tra format, lint, build và chạy local
npm run format
npm run lint
npm run build
npm run dev
```

Mở trình duyệt tại **`http://localhost:5173`** (sẽ tự chuyển hướng vào `/categories`) để review giao diện và kiểm tra Console (`F12`).

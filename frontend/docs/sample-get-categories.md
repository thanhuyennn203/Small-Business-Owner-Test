# Sample Implementation Log — `GET /api/categories` (`TSJ-9`)

- **Người thực hiện:** Hứa Thị Ngọc Huyền (FrontEnd)
- **Jira Issue:** `TSJ-9` — `[FE] Create sample GET categories feature (Ngoc Huyen)`
- **Branch:** `feature/TSJ-9-ngochuyen-get-categories-sample`
- **Mục đích:** Xây dựng bản mẫu chuẩn cho chức năng `GET /api/categories` nhằm thống nhất cách chia thư mục, tách tầng xử lý (Constants → Services → Custom Hooks → UI Components → Page), áp dụng Design System (Ant Design + Boba Tea&Coffee Theme + Font Roboto) và chuẩn hóa JSON Response với Team BE.

---

## 1. Quy trình đã thực hiện từ đầu đến cuối

1. **Chuẩn bị Git & Jira:**
   - Tạo thẻ `TSJ-9` trên Jira, gán Assignee và chuyển sang **In Progress**.
   - Kiểm tra email Git trùng email Jira, cập nhật `develop` mới nhất (`git pull --ff-only origin develop`) và tách nhánh `feature/TSJ-9-ngochuyen-get-categories-sample`.
2. **Cài đặt thư viện & cấu hình môi trường FrontEnd:**
   - Chạy `npm ci` để đồng bộ thư viện hiện có từ `package-lock.json`.
   - Cài đặt các thư viện đã chốt của team FE: `antd`, `@ant-design/icons`, `@fontsource/roboto`, cùng `prettier` và `eslint-config-prettier` (devDependencies).
   - Thiết lập `.prettierrc`, bổ sung script `npm run format` vào `package.json`, tạo `.env.example` + `.env` cá nhân (bị chặn bởi `.gitignore`), và cấu hình cố định port `5173` kèm proxy `/api` → `http://localhost:5000` trong `vite.config.js`.
3. **Dựng cấu trúc Feature-based & code mẫu `GET /api/categories`:**
   - Tách rõ 5 nhóm trách nhiệm: **Constants** (không hardcode), **Theme & Styles** (Design System tập trung), **Services** (Axios + API + Mock), **Feature Hook** (quản lý state & gọi API), và **Feature UI** (Component thuần + Page xử lý đủ 4 trạng thái).
   - Giữ nguyên khả năng tương thích với `healthService.js` đã có sẵn trong repo.
4. **Kiểm tra chất lượng trước khi mở PR:**
   - Fix toàn bộ deprecation warning của **Ant Design v6** (`Space orientation="vertical"`, `Alert title="..."`) để Console sạch 0 lỗi/warning.
   - Chạy lần lượt `npm run format`, `npm run lint`, `npm run build` và test thực tế trên `http://localhost:5173` (kiểm tra Loading, Data Table, Pagination, Refresh, Empty và Error + Retry state).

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
    ├── constants/
    │   ├── apiEndpoints.js
    │   └── pagination.js
    ├── theme/
    │   └── antdTheme.js
    ├── styles/
    │   ├── variables.css
    │   └── global.css
    ├── services/
    │   ├── api.js
    │   ├── healthService.js
    │   ├── categoryService.js
    │   └── mock/
    │       └── categoriesMock.js
    ├── features/
    │   └── categories/
    │       ├── hooks/
    │       │   └── useCategories.js
    │       ├── components/
    │       │   └── CategoryTable.jsx
    │       └── pages/
    │           └── CategoriesPage.jsx
    ├── App.jsx
    └── main.jsx
```

### Chi tiết các file tạo mới

| Tầng | File | Vai trò & Nhiệm vụ |
| :--- | :--- | :--- |
| **Config** | `frontend/.env.example` | File mẫu biến môi trường (`VITE_API_URL`, `VITE_USE_MOCK`) để mọi thành viên copy thành `.env`. |
| **Config** | `frontend/.prettierrc` | Quy chuẩn format code tự động dùng chung cho cả team FE để tránh conflict dấu câu/thụt lề. |
| **Constants** | `src/constants/apiEndpoints.js` | Khai báo tập trung các đường dẫn API (`/health`, `/categories`) — tránh hardcode URL trong service. |
| **Constants** | `src/constants/pagination.js` | Khai báo các hằng số phân trang mặc định (`DEFAULT_PAGE`, `DEFAULT_LIMIT`, `PAGE_SIZE_OPTIONS`). |
| **Theme** | `src/theme/antdTheme.js` | Cấu hình tập trung `ConfigProvider` của Ant Design với bảng màu **Boba Tea&Coffee** (`#8C1C13`, `#BF4342`, `#E7D7C1`, `#A78A7F`, `#735751`) và font **Roboto**. |
| **Styles** | `src/styles/variables.css` | Định nghĩa CSS Custom Properties (`--color-primary`, `--font-primary`, ...) dùng chung khi cần style bổ sung. |
| **Styles** | `src/styles/global.css` | Thiết lập CSS nền tảng (box-sizing, font Roboto, màu nền trang `#FAF6F0`). |
| **Service** | `src/services/categoryService.js` | Hàm `getCategories({ page, limit })` gọi `GET /api/categories`, bóc tách chuẩn JSON `{ success, message, data, meta }`, hỗ trợ chuyển đổi linh hoạt giữa API thật và Mock Mode. |
| **Mock** | `src/services/mock/categoriesMock.js` | Dữ liệu mẫu 5 danh mục khớp `dbdiagram.io` (trả về đúng format JSON của BE) để review UI trước khi BE mở API. |
| **Feature Hook** | `src/features/categories/hooks/useCategories.js` | Custom hook quản lý state (`categories`, `meta`, `isLoading`, `error`), phân trang (`handlePageChange`) và tải lại (`refetch`), tách toàn bộ logic gọi API khỏi UI. |
| **Feature UI** | `src/features/categories/components/CategoryTable.jsx` | Presentational component dùng Ant Design `Table` hiển thị danh sách danh mục, Empty state và Pagination (không gọi API trực tiếp). |
| **Feature Page** | `src/features/categories/pages/CategoriesPage.jsx` | Màn hình Categories hoàn chỉnh: tiêu đề, nút Refresh, badge chế độ Mock/Live, xử lý đủ 4 trạng thái (`Loading`, `Empty`, `Error + Try Again`, `Success`). |
| **Docs** | `frontend/docs/sample-get-categories.md` | Tài liệu ghi lại quy trình và kiến trúc của bản mẫu này để cả team FE & BE tham khảo. |

### Chi tiết các file có sẵn được cập nhật

| File | Nội dung cập nhật |
| :--- | :--- |
| `frontend/package.json` & `package-lock.json` | Thêm `antd`, `@ant-design/icons`, `@fontsource/roboto`, `prettier`, `eslint-config-prettier` và script `format`. |
| `frontend/vite.config.js` | Cố định `port: 5173` (`strictPort: true`) và thêm dev proxy `/api` → `http://localhost:5000`. |
| `frontend/src/services/api.js` | Bổ sung fallback `http://localhost:5000/api` và Response Interceptor chuẩn hóa lỗi theo format `{ success: false, message, errors }` (vẫn tương thích 100% với `healthService.js`). |
| `frontend/src/App.jsx` | Bọc ứng dụng bằng Ant Design `<ConfigProvider theme={antdTheme}>` + `<App>` và hiển thị `<CategoriesPage />`. |
| `frontend/src/main.jsx` | Nhúng font `@fontsource/roboto` (400/500/700), `antd/dist/reset.css`, `variables.css` và `global.css`. |

---

## 3. Luồng dữ liệu chuẩn (Data Flow)

```text
CategoriesPage.jsx (UI + 4 trạng thái)
  └── gọi hook useCategories.js (quản lý state, page, limit, loading, error, refetch)
        └── gọi categoryService.js -> getCategories({ page, limit })
              ├── [VITE_USE_MOCK=true]  → categoriesMock.js (dữ liệu mẫu đúng format BE)
              └── [VITE_USE_MOCK=false] → api.js (Axios) → GET /api/categories?page=&limit=
```

---

## 4. Quy ước áp dụng trong bản mẫu (FE & BE cùng nắm)

- **Chuẩn JSON Response đã chốt với BE:**
  - Thành công: `{ success: true, message, data, meta: { page, limit, total, totalPages } }`
  - Lỗi (`400/401/404/409/500`): `{ success: false, message, errors: [{ field, message }] }`
- **Tách tầng & Clean Code:** Component UI tuyệt đối không gọi `axios` trực tiếp; không hardcode URL/màu/hằng số; đặt tên tiếng Anh đúng chuẩn (`PascalCase` component, `camelCase` hook/service/hàm, `UPPER_SNAKE_CASE` constant).
- **Ant Design v6 + React 19:** Sử dụng cú pháp mới (`Space orientation="vertical"`, `Alert title="..."`) để giữ Console sạch 0 warning.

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

# 4. Kiểm tra lint, build và chạy local
npm run lint
npm run build
npm run dev
```

Mở trình duyệt tại **`http://localhost:5173`** để review giao diện và kiểm tra Console (`F12`).

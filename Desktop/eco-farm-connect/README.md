# 🌿 Eco-Farm Connect

> **Kết nối nông dân Việt — AI hỗ trợ bán hàng, quản lý nông sản thông minh**

Eco-Farm Connect là ứng dụng web di động giúp nông dân Việt Nam đăng bán nông sản dễ dàng với sự hỗ trợ của AI. Chỉ cần chụp ảnh sản phẩm, AI sẽ tự động phân tích chất lượng, đề xuất giá bán, và tạo nội dung tiếp thị.

🌐 **Live Demo:** Tạo trên Vercel từ repo [github.com/maidinhkietbmt-sys/eco_farm_](https://github.com/maidinhkietbmt-sys/eco_farm_)

---

## 📸 Giao diện ứng dụng

| Trang đăng nhập | Trang chủ nông dân | Học Python |
|:---:|:---:|:---:|
| <img src="screenshots/login.png" width="200" alt="Login"> | <img src="screenshots/farmer-home.png" width="200" alt="Farmer Home"> | <img src="screenshots/tutorial.png" width="200" alt="Tutorial"> |
| **Bài tập Python** | **Hồ sơ cá nhân** |
| <img src="screenshots/exercises.png" width="200" alt="Exercises"> | <img src="screenshots/profile.png" width="200" alt="Profile"> |

---

## ✨ Tính năng chính

### 🧑‍🌾 Dành cho Nông dân

| Tính năng | Mô tả |
|-----------|-------|
| 📸 **Chụp ảnh & AI phân tích** | Chụp ảnh nông sản, AI tự động phân loại, đánh giá chất lượng |
| 💰 **Đề xuất giá thông minh** | AI phân tích thị trường, đề xuất giá bán tối ưu |
| 📝 **Tạo bài đăng tự động** | AI viết mô tả, hashtag, nội dung tiếp thị |
| 📊 **Theo dõi giá thị trường** | Cập nhật giá nông sản theo ngày |
| 💬 **Quản lý tin nhắn & đơn hàng** | Trò chuyện với người mua, xác nhận đơn hàng |
| 🚚 **Ước tính logistics** | Dự toán chi phí vận chuyển |

### 🛒 Dành cho Người mua

- 🔍 Tìm kiếm nông sản theo danh mục
- 👤 Xem hồ sơ công khai của nông dân
- ⭐ Đánh giá và lưu sản phẩm yêu thích

### 🐍 Học Python tích hợp

- **Lộ trình học Python 5 giai đoạn** — từ Beginner đến Senior (0 → 24+ tháng)
- **25+ bài tập Python** — từ cơ bản đến nâng cao, có gợi ý và mức độ khó
- Tài liệu học miễn phí, hoàn toàn bằng tiếng Việt

---

## 🏗 Kiến trúc

```
eco-farm-connect/
├── index.html
├── package.json
├── vite.config.ts          # Vite config (port 3000)
├── tailwind.config.js      # Tailwind với theme nông nghiệp
├── tsconfig.json           # TypeScript config
├── vercel.json             # Vercel deploy config (SPA routing)
├── src/
│   ├── main.tsx            # Entry point
│   ├── App.tsx             # Routes & navigation
│   ├── index.css           # Global styles + Tailwind layers
│   ├── types.ts            # TypeScript types
│   ├── data/
│   │   └── mockData.ts     # Mock data cho development
│   ├── components/
│   │   └── ui/             # UI components
│   │       ├── Badge.tsx
│   │       ├── BottomNav.tsx
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── EmptyState.tsx
│   │       ├── LoadingState.tsx
│   │       ├── Modal.tsx
│   │       └── ProgressBar.tsx
│   └── pages/
│       ├── auth/           # Đăng nhập
│       ├── farmer/         # 20+ trang cho nông dân
│       ├── buyer/          # Trang cho người mua
│       ├── admin/          # Dashboard admin
│       └── tutorial/       # Học Python
│           ├── TutorialHome.tsx
│           ├── LearningPath.tsx
│           └── PythonExercises.tsx
```

### 🗺 Sơ đồ Routes

```
/                          # Đăng nhập
/farmer                    # Trang chủ nông dân
/farmer/create/*           # Luồng tạo bài bán mới (7 bước)
/farmer/products           # Quản lý sản phẩm
/farmer/inquiries          # Tin nhắn hỏi hàng
/farmer/orders             # Đơn hàng
/farmer/profile            # Hồ sơ cá nhân
/farmer/market             # Giá thị trường
/farmer/logistics          # Ước tính vận chuyển
/farmer/tutorial           # Học Python
/buyer/*                   # Trang người mua
/admin/*                   # Dashboard admin
```

---

## 🚀 Cài đặt & Chạy

### Yêu cầu

- **Node.js** 18.x trở lên
- **npm** 9.x hoặc **yarn** / **pnpm**

### Bước 1: Clone & cài đặt

```bash
git clone https://github.com/maidinhkietbmt-sys/eco_farm_.git
cd eco_farm_
npm install
```

### Bước 2: Chạy dev server

```bash
npm run dev
```

Mở trình duyệt tại [http://localhost:3000](http://localhost:3000)

### Bước 3: Build production

```bash
npm run build
npm run preview   # Xem bản build local
```

---

## 🛠 Công nghệ sử dụng

| Công nghệ | Mục đích |
|-----------|----------|
| [React 19](https://react.dev/) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe code |
| [Vite 6](https://vitejs.dev/) | Build tool & dev server |
| [React Router 7](https://reactrouter.com/) | Client-side routing |
| [Tailwind CSS 3](https://tailwindcss.com/) | Utility-first styling |
| [Vercel](https://vercel.com/) | Hosting & deployment |

### Theme màu sắc

- **Primary:** Xanh lá cây (`#16a34a`) — thiên nhiên, nông nghiệp
- **Earth:** Nâu đất (`#8B5E3C`) — đất đai, mộc mạc
- **Accent:** Xanh vôi (`#84cc16`) — tươi mới, năng động

---

## 🧪 Chạy với dữ liệu mẫu

Ứng dụng sử dụng mock data ở `src/data/mockData.ts`, bao gồm:

- 👤 **Người dùng:** 1 nông dân, 1 người mua
- 📦 **Sản phẩm:** 5 bài đăng (cà phê, hồ tiêu) với các trạng thái khác nhau
- 🤖 **AI mock:** Kết quả phân tích AI, đề xuất giá, nội dung marketing
- 💬 **Tin nhắn & đơn hàng:** Dữ liệu mẫu để test luồng giao dịch
- 📊 **Admin:** Thống kê dashboard

### Tài khoản mẫu

Trang đăng nhập hiện tại cho phép chọn vai trò (nông dân / người mua / admin) để truy cập các chế độ khác nhau.

---

## 🌐 Deploy lên Vercel

1. **Push lên GitHub:**
   ```bash
   git add .
   git commit -m "Your message"
   git push
   ```

2. **Import trên Vercel:**
   - Truy cập [vercel.com/import](https://vercel.com/import)
   - Chọn repo GitHub `maidinhkietbmt-sys/eco_farm_`
   - Vercel tự động phát hiện Vite và cấu hình sẵn `vercel.json`
   - Nhấn **Deploy** — xong! 🎉

3. **Tự động deploy:** Mỗi lần push lên `master`, Vercel tự động build và deploy lại.

---

## 📂 Cấu trúc trang - Farmer Flow

```
Home → [+ Tạo bài bán mới]
         ├── Chọn sản phẩm (Cà phê/Hồ tiêu/Trái cây)
         ├── Chụp ảnh sản phẩm
         ├── AI đang phân tích... (animation)
         ├── Kết quả AI (grade, độ tin cậy, chất lượng)
         ├── Nhập thông tin sản phẩm
         ├── Đề xuất giá (giá gợi ý, giá tối thiểu, giá cạnh tranh)
         ├── Nội dung tiếp thị (mô tả, hashtag, caption)
         └── Xác nhận & đăng bài

Home → Sản phẩm của tôi
         └── Chi tiết sản phẩm (chỉnh sửa, thống kê)

Home → Học Python
         ├── Lộ trình học (5 giai đoạn)
         └── Bài tập (25+ bài)
```

---

## 🎯 Lộ trình phát triển

**MVP (hiện tại):**
- ✅ Luồng tạo bài bán với AI
- ✅ Phân tích chất lượng qua ảnh
- ✅ Đề xuất giá thông minh
- ✅ Nội dung tiếp thị tự động
- ✅ Giá thị trường cập nhật
- ✅ Học Python tích hợp

**Sắp tới:**
- 🔲 Kết nối database thật (Supabase / PostgreSQL)
- 🔲 Xác thực người dùng (JWT)
- 🔲 Upload ảnh thật (Cloudinary)
- 🔲 Thanh toán trực tuyến
- 🔲 Thông báo đẩy (Push notification)
- 🔲 Đa ngôn ngữ (Anh - Việt)

---

## 🤝 Đóng góp

Mọi đóng góp đều được hoan nghênh! Vui lòng:

1. Fork repo
2. Tạo branch mới: `git checkout -b feature/ten-tinh-nang`
3. Commit changes: `git commit -m 'Add some feature'`
4. Push: `git push origin feature/ten-tinh-nang`
5. Tạo Pull Request

---

## 📄 Giấy phép

**MIT License** — sử dụng, chỉnh sửa và phân phối tự do.

---

## 📬 Liên hệ

- **GitHub:** [maidinhkietbmt-sys](https://github.com/maidinhkietbmt-sys)
- **Email:** maidinhkietbmt@gmail.com

---

<p align="center">Made with ❤️ cho nông dân Việt Nam</p>

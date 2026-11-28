# Photo Sharing

Ứng dụng chia sẻ ảnh gồm React frontend, Express API và MongoDB Atlas.

## Cấu trúc

- `photo-sharing-frontend/`: giao diện React.
- `photo-sharing-server/`: Express API, Mongoose models và ảnh tĩnh.
- `photo-sharing-server/db/dbLoad.js`: nạp dữ liệu mẫu vào MongoDB.

## Yêu cầu

- Node.js và npm.
- Corepack để chạy Yarn Classic 1.22.22 cho backend.
- MongoDB Atlas database và connection string.

## Cài đặt

Từ thư mục gốc repository:

```bash
npm run install:all
```

Tạo `photo-sharing-server/.env` từ file mẫu
`photo-sharing-server/.env.example`, sau đó thay `DB_URL` bằng connection
string MongoDB Atlas của bạn. Không commit file `.env` hoặc chia sẻ connection
string.

## Chạy ứng dụng

Mở hai terminal tại thư mục gốc.

Terminal 1 — backend:

```bash
npm run start:server
```

Backend mặc định chạy ở `http://localhost:8081`.

Terminal 2 — frontend:

```bash
npm run start:frontend
```

Frontend mặc định chạy ở `http://localhost:3000`. Để gọi backend ở địa chỉ
khác, tạo `photo-sharing-frontend/.env.local` với biến
`REACT_APP_API_URL`, rồi khởi động lại frontend.

## Dữ liệu mẫu

Để nạp lại dữ liệu mẫu:

```bash
npm run db:load
```

Lệnh này xóa Users, Photos và SchemaInfo hiện có trước khi nạp dữ liệu. Chỉ
chạy trên database phát triển nếu bạn chấp nhận thay thế dữ liệu hiện tại.

## Kiểm tra

```bash
npm test
npm run build
```

## Đưa lên GitHub

Tạo repository mới trên GitHub, sau đó tại thư mục gốc chạy:

```bash
git add .
git status
```

Xác nhận `.env` không xuất hiện trong danh sách file được thêm, rồi commit và
push:

```bash
git commit -m "Prepare photo sharing app"
git remote add origin https://github.com/<username>/<repository>.git
git push -u origin main
```

Thay `<username>` và `<repository>` bằng thông tin repository GitHub vừa tạo.
Không dùng remote cũ của frontend nếu bạn đang tạo repository monorepo mới.

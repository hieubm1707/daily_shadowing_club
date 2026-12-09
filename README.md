# Daily Shadowing Club — Landing page

Landing page quảng bá cho kênh [YouTube](https://www.youtube.com/@dailyshadowingclub) và [Facebook](https://www.facebook.com/dailyshadowingclub) của Daily Shadowing Club.

## Tech stack

- Next.js 16 (App Router, Cache Components) + React 19
- Tailwind CSS v4
- Deploy trên Vercel

## Tính năng

- Tự động lấy video mới nhất từ RSS của kênh YouTube (cache 1 giờ, `src/lib/youtube.ts`), gom mỗi video hội thoại với các Shorts giải thích cụm từ thành một "bài học".
- Lọc bài học theo trình độ A2 / B1 / B2, xem video ngay trên trang (chỉ tải iframe khi bấm play).
- Ảnh Open Graph tạo tự động (`src/app/opengraph-image.tsx`) để chia sẻ link đẹp trên Facebook/Zalo.
- Nếu không tải được RSS, trang dùng dữ liệu dự phòng trong `src/lib/fallback-feed.ts`.

## Cập nhật nội dung

Số liệu (số video, người theo dõi), link kênh và mô tả trình độ nằm ở `src/lib/site.ts`.

## Phát triển

```bash
npm install
npm run dev
```

## Deploy

```bash
vercel --prod
```

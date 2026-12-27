# Dyego Travel

Website: https://dyego-travel.github.io

Ảnh đặt trong thư mục `images` (xem `images/HUONG-DAN-ANH.txt`).

## Bản nội bộ có mật khẩu

`wrangler.jsonc` và `noi-bo/worker.js` dựng bản nội bộ trên Cloudflare Workers. Mỗi lần nhánh `main` thay đổi, Cloudflare tự cập nhật bản này.

- Mật khẩu là secret `MAT_KHAU` của Worker `dyego-noi-bo` (ít nhất 10 ký tự). Không ghi mật khẩu vào kho mã.
- Đổi mật khẩu: Cloudflare > Workers & Pages > `dyego-noi-bo` > Settings > Variables and Secrets. Mọi người sẽ phải đăng nhập lại.
- Đăng xuất: mở `/dang-xuat`.

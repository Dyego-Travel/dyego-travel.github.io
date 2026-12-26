/* =====================================================================
   DANH SÁCH RESORT ĐANG GIẢM GIÁ — chỉ cần sửa file này
   Mỗi resort là một khối { ... }, cách nhau bằng dấu phẩy.
   - ten:      Tên resort
   - khuVuc:   Khu vực (dùng để lọc, ví dụ "Phú Quốc")
   - sao:      Số sao (1 đến 5)
   - anh:      Ảnh trong thư mục images, ví dụ "images/resort-1.jpg"
   - giaGoc:   Giá gốc (số, đơn vị đồng)
   - giaUuDai: Giá sau giảm (số, đơn vị đồng)
   - donVi:    Ví dụ "/đêm", "/combo 3N2Đ"
   - hanDen:   Ngày hết ưu đãi, dạng "năm-tháng-ngày", ví dụ "2027-01-31"
               (hết hạn thì resort tự ẩn khỏi trang)
   - uuDai:    Các quyền lợi đi kèm (hiện thành nhãn nhỏ), ví dụ ["Ăn sáng", "Đưa đón sân bay"]
   - diaChi:   Địa chỉ
   - ghiChu:   Một dòng mô tả ngắn (có thể bỏ trống "")
   Chưa có giá: để giaGoc và giaUuDai là 0, trang sẽ hiện "Liên hệ để nhận giá tốt nhất".
   Ảnh từ Google Drive: dùng dạng https://drive.google.com/thumbnail?id=MÃ_ẢNH&sz=w1000
   (ảnh phải để chế độ "Bất kỳ ai có đường liên kết").

   Ví dụ (bỏ dấu // ở đầu các dòng để dùng):
   {
     ten: "Tên resort", khuVuc: "Mũi Né", sao: 5,
     anh: "images/resort-1.jpg",
     giaGoc: 3500000, giaUuDai: 2450000, donVi: "/đêm",
     hanDen: "2027-01-31",
     uuDai: ["Ăn sáng", "Hồ bơi vô cực"],
     ghiChu: "Phòng hướng biển, áp dụng cả cuối tuần."
   },
   ===================================================================== */
const DEALS = [
  {"ten": "Adora Bay Kê Gà", "khuVuc": "Kê Gà", "diaChi": "Thôn Kê Gà, xã Tân Thành, Lâm Đồng", "anh": "https://drive.google.com/thumbnail?id=1ZmDgEXoCN8iU8MJPx0WmN0BBm2GZuV9s&sz=w1000", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": ["Bãi biển riêng", "2 hồ bơi nước mặn", "Công viên nước"], "ghiChu": ""},
  {"ten": "Azerai Kê Gà Bay", "khuVuc": "Kê Gà", "diaChi": "Hòn Lan, xã Tân Thành, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Rock Water Bay", "khuVuc": "Kê Gà", "diaChi": "Kê Gà, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Mövenpick Resort Phan Thiết", "khuVuc": "Tiến Thành", "diaChi": "Hòn Giồ, Tiến Thành, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Blooming Lotus Tiến Thành", "khuVuc": "Tiến Thành", "diaChi": "Thôn Tiến Bình, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "K-Town Tiến Thành", "khuVuc": "Tiến Thành", "diaChi": "Phường Tiến Thành, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": ["Ăn sáng cho 2 khách"], "ghiChu": ""},
  {"ten": "Sonata Resort", "khuVuc": "Tiến Thành", "diaChi": "Thôn Tiến Phú, xã Tiến Thành, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Anantara Mũi Né", "khuVuc": "Hàm Tiến", "diaChi": "12A Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Allezboo", "khuVuc": "Hàm Tiến", "diaChi": "08 Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Le Aqua", "khuVuc": "Hàm Tiến", "diaChi": "44 Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Terracotta", "khuVuc": "Hàm Tiến", "diaChi": "28 Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Sailing Club", "khuVuc": "Hàm Tiến", "diaChi": "24 Nguyễn Đình Chiểu, Hàm Tiến, Mũi Né", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Sea Lion", "khuVuc": "Hàm Tiến", "diaChi": "12 Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Seahorse", "khuVuc": "Hàm Tiến", "diaChi": "16 Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Sunny Beach", "khuVuc": "Hàm Tiến", "diaChi": "64-66 Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Pacific Resort", "khuVuc": "Hàm Tiến", "diaChi": "138A Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Asteria Mũi Né", "khuVuc": "Mũi Né", "diaChi": "Khu phố 5, Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Anket River Mũi Né", "khuVuc": "Mũi Né", "diaChi": "50 Huỳnh Thúc Kháng, phường Mũi Né", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Aria Villa Mũi Né", "khuVuc": "Mũi Né", "diaChi": "60A Nguyễn Đình Chiểu, Mũi Né, Lâm Đồng", "anh": "https://drive.google.com/thumbnail?id=1GMggrrEbV-wYj0dxC_KytDerejCUbvB7&sz=w1000", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Aroma", "khuVuc": "Mũi Né", "diaChi": "Phú Hài, Phú Thủy, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Bamboo Village (Làng Tre)", "khuVuc": "Mũi Né", "diaChi": "38 Nguyễn Đình Chiểu, phường Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Centara Mũi Né", "khuVuc": "Mũi Né", "diaChi": "Huỳnh Thúc Kháng, khu phố 4, Mũi Né", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Koji Oriental Maison Mũi Né", "khuVuc": "Mũi Né", "diaChi": "Phường Phú Thủy, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Lotus Garden", "khuVuc": "Mũi Né", "diaChi": "200 Nguyễn Đình Chiểu, Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Lotus Mũi Né Resort & Spa", "khuVuc": "Mũi Né", "diaChi": "Km7, khu phố 5, phường Phú Thủy, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Mandala Cham Bay Mũi Né", "khuVuc": "Mũi Né", "diaChi": "Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "The Anam Mũi Né", "khuVuc": "Mũi Né", "diaChi": "18 Nguyễn Đình Chiểu, phường Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "The Cliff Resort", "khuVuc": "Mũi Né", "diaChi": "Khu phố 5, phường Phú Thủy, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Sandunes Beach", "khuVuc": "Mũi Né", "diaChi": "Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Pandanus Resort", "khuVuc": "Mũi Né", "diaChi": "3 Nguyễn Hữu Thọ, Mũi Né, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Poshanu Resort & Spa", "khuVuc": "Mũi Né", "diaChi": "Khu phố 5, Phú Hải, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Phú Hải", "khuVuc": "Mũi Né", "diaChi": "Km8 Nguyễn Đình Chiểu, khu phố 5, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Romana", "khuVuc": "Mũi Né", "diaChi": "Km8, Phú Hải, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Radisson Mũi Né", "khuVuc": "Mũi Né", "diaChi": "Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""}
];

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
  {"ten": "Mövenpick Resort Phan Thiết", "khuVuc": "Tiến Thành", "diaChi": "Hòn Giồ, Tiến Thành, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 2030000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Hồ bơi vô cực 380 m²", "Hồ bơi tàu cướp biển", "Spa"], "ghiChu": "Resort chủ đề cướp biển Caribbean sát biển Tiến Thành, rất hợp gia đình có trẻ nhỏ.", "sao": 5},
  {"ten": "Anantara Mũi Né", "khuVuc": "Hàm Tiến", "diaChi": "12A Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 4500000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Villa hồ bơi riêng", "Spa", "Bãi biển yên tĩnh"], "ghiChu": "", "sao": 5},
  {"ten": "Centara Mũi Né", "khuVuc": "Mũi Né", "diaChi": "Huỳnh Thúc Kháng, khu phố 4, Mũi Né", "anh": "", "giaGoc": 0, "giaUuDai": 1940000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Nhiều hồ bơi", "Khu vui chơi gia đình", "Villa"], "ghiChu": "Quần thể gần 1.000 phòng và villa, nhiều tiện ích cho trẻ em.", "sao": 5},
  {"ten": "Mandala Cham Bay Mũi Né", "khuVuc": "Mũi Né", "diaChi": "Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 1520000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": "", "sao": 5},
  {"ten": "The Anam Mũi Né", "khuVuc": "Mũi Né", "diaChi": "18 Nguyễn Đình Chiểu, phường Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 3770000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": "", "sao": 5},
  {"ten": "Phú Hải", "khuVuc": "Mũi Né", "diaChi": "Km8 Nguyễn Đình Chiểu, khu phố 5, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 1000000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": "", "sao": 5},
  {"ten": "Sea Links City", "khuVuc": "Mũi Né", "diaChi": "Km9 Nguyễn Thông, Mũi Né, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 2200000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": "Nằm trong quần thể Sea Links City có sân golf và lâu đài rượu vang.", "sao": 5},
  {"ten": "Adora Bay Kê Gà", "khuVuc": "Kê Gà", "diaChi": "Thôn Kê Gà, xã Tân Thành, Lâm Đồng", "anh": "https://drive.google.com/thumbnail?id=1ZmDgEXoCN8iU8MJPx0WmN0BBm2GZuV9s&sz=w1000", "giaGoc": 0, "giaUuDai": 1100000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Bãi biển riêng", "2 hồ bơi nước mặn", "Công viên nước"], "ghiChu": "", "sao": 4},
  {"ten": "Blooming Lotus Tiến Thành", "khuVuc": "Tiến Thành", "diaChi": "Thôn Tiến Bình, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 1100000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Hồ bơi", "Ăn sáng"], "ghiChu": "", "sao": 4},
  {"ten": "Allezboo", "khuVuc": "Hàm Tiến", "diaChi": "08 Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 1400000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Spa", "Sát biển", "Trà chiều"], "ghiChu": "", "sao": 4},
  {"ten": "Le Aqua", "khuVuc": "Hàm Tiến", "diaChi": "44 Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 1550000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Hồ bơi", "Spa"], "ghiChu": "Trước đây là Làng Thụy Sĩ.", "sao": 4},
  {"ten": "Terracotta", "khuVuc": "Hàm Tiến", "diaChi": "28 Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 1690000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Hồ bơi", "Spa", "Ăn sáng"], "ghiChu": "", "sao": 4},
  {"ten": "Sailing Club", "khuVuc": "Hàm Tiến", "diaChi": "24 Nguyễn Đình Chiểu, Hàm Tiến, Mũi Né", "anh": "", "giaGoc": 0, "giaUuDai": 2950000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Bungalow sân vườn", "Hồ bơi"], "ghiChu": "", "sao": 4},
  {"ten": "Seahorse", "khuVuc": "Hàm Tiến", "diaChi": "16 Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 1800000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Bungalow", "Hướng biển"], "ghiChu": "", "sao": 4},
  {"ten": "Asteria Mũi Né", "khuVuc": "Mũi Né", "diaChi": "Khu phố 5, Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 1940000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": "", "sao": 4},
  {"ten": "Aria Villa Mũi Né", "khuVuc": "Mũi Né", "diaChi": "60A Nguyễn Đình Chiểu, Mũi Né, Lâm Đồng", "anh": "https://drive.google.com/thumbnail?id=1GMggrrEbV-wYj0dxC_KytDerejCUbvB7&sz=w1000", "giaGoc": 0, "giaUuDai": 1850000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": "", "sao": 4},
  {"ten": "Bamboo Village (Làng Tre)", "khuVuc": "Mũi Né", "diaChi": "38 Nguyễn Đình Chiểu, phường Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 2500000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Bungalow", "Spa", "Sát biển"], "ghiChu": "", "sao": 4},
  {"ten": "The Cliff Resort", "khuVuc": "Mũi Né", "diaChi": "Khu phố 5, phường Phú Thủy, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 1750000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Phòng duplex", "Bồn tắm hướng biển", "Bếp riêng"], "ghiChu": "", "sao": 4},
  {"ten": "Sandunes Beach", "khuVuc": "Mũi Né", "diaChi": "Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 2150000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": "", "sao": 4},
  {"ten": "Pandanus Resort", "khuVuc": "Mũi Né", "diaChi": "3 Nguyễn Hữu Thọ, Mũi Né, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 1850000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": "", "sao": 4},
  {"ten": "Romana", "khuVuc": "Mũi Né", "diaChi": "Km8, Phú Hải, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 1070000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Villa hồ bơi hướng biển", "Spa"], "ghiChu": "", "sao": 4},
  {"ten": "Radisson Mũi Né", "khuVuc": "Mũi Né", "diaChi": "Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 1750000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": "", "sao": 4},
  {"ten": "Radisson Resort Phan Thiết", "khuVuc": "Phan Thiết", "diaChi": "Phan Thiết, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 1780000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": "", "sao": 4},
  {"ten": "Caty Mũi Né Beach Resort & Spa", "khuVuc": "Mũi Né", "diaChi": "06 Nguyễn Đình Chiểu, phường Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 1000000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Spa"], "ghiChu": "", "sao": 4},
  {"ten": "Le Viva Mũi Né", "khuVuc": "Mũi Né", "diaChi": "32 Huỳnh Thúc Kháng, phường Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 1350000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": "", "sao": 4},
  {"ten": "Rock Water Bay", "khuVuc": "Kê Gà", "diaChi": "Kê Gà, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 1300000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Hồ bơi", "Spa", "Ăn sáng"], "ghiChu": "", "sao": 3},
  {"ten": "K-Town Tiến Thành", "khuVuc": "Tiến Thành", "diaChi": "Phường Tiến Thành, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 800000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Hồ bơi", "Spa", "Ăn sáng"], "ghiChu": "", "sao": 3},
  {"ten": "Sonata Resort", "khuVuc": "Tiến Thành", "diaChi": "Thôn Tiến Phú, xã Tiến Thành, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 900000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": "", "sao": 3},
  {"ten": "Sea Lion", "khuVuc": "Hàm Tiến", "diaChi": "12 Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 1080000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": "", "sao": 3},
  {"ten": "Anket River Mũi Né", "khuVuc": "Mũi Né", "diaChi": "50 Huỳnh Thúc Kháng, phường Mũi Né", "anh": "", "giaGoc": 0, "giaUuDai": 2220000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Hồ bơi", "Khu biển riêng"], "ghiChu": "Resort mới khai trương năm 2026 với 44 phòng.", "sao": 3},
  {"ten": "Azerai Kê Gà Bay", "khuVuc": "Kê Gà", "diaChi": "Hòn Lan, xã Tân Thành, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 4070000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Villa hồ bơi riêng", "3 khu hồ bơi", "Spa"], "ghiChu": "Nằm riêng biệt trên bờ biển dài 5 km, có 4 nhà hàng hải sản tươi."},
  {"ten": "Sunny Beach", "khuVuc": "Hàm Tiến", "diaChi": "64-66 Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 1650000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Pacific Resort", "khuVuc": "Hàm Tiến", "diaChi": "138A Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 800000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Aroma", "khuVuc": "Mũi Né", "diaChi": "Phú Hài, Phú Thủy, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 1300000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Koji Oriental Maison Mũi Né", "khuVuc": "Mũi Né", "diaChi": "Phường Phú Thủy, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 3810000, "donVi": "/đêm", "hanDen": "", "uuDai": ["Hồ bơi", "Sân vườn"], "ghiChu": "Cách bãi đá Ông Địa 2 phút đi bộ."},
  {"ten": "Lotus Garden", "khuVuc": "Mũi Né", "diaChi": "200 Nguyễn Đình Chiểu, Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 1000000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Lotus Mũi Né Resort & Spa", "khuVuc": "Mũi Né", "diaChi": "Km7, khu phố 5, phường Phú Thủy, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 1100000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Poshanu Resort & Spa", "khuVuc": "Mũi Né", "diaChi": "Khu phố 5, Phú Hải, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 1600000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""}
];

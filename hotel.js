/* =====================================================================
   DANH SÁCH KHÁCH SẠN ĐANG GIẢM GIÁ — chỉ cần sửa file này
   Mỗi resort là một khối { ... }, cách nhau bằng dấu phẩy.
   - ten:      Tên khách sạn
   - khuVuc:   Khu vực (dùng để lọc, ví dụ "Phú Quốc")
   - sao:      Số sao (1 đến 5)
   - anh:      Ảnh trong thư mục images, ví dụ "images/hotel-1.jpg"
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
     ten: "Tên khách sạn", khuVuc: "Mũi Né", sao: 5,
     anh: "images/hotel-1.jpg",
     giaGoc: 3500000, giaUuDai: 2450000, donVi: "/đêm",
     hanDen: "2027-01-31",
     uuDai: ["Ăn sáng", "Hồ bơi vô cực"],
     ghiChu: "Phòng hướng biển, áp dụng cả cuối tuần."
   },
   ===================================================================== */
const DEALS = [
  {"ten": "Amana Hotel", "khuVuc": "Phan Thiết", "diaChi": "Phan Thiết, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Mường Thanh", "khuVuc": "Phan Thiết", "diaChi": "Phan Thiết, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "The Palms Phan Thiết", "khuVuc": "Phan Thiết", "diaChi": "Phan Thiết, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Rubens Phan Thiết", "khuVuc": "Phan Thiết", "diaChi": "Phan Thiết, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Radisson Phan Thiết", "khuVuc": "Phan Thiết", "diaChi": "Phan Thiết, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "La'Mer Bali", "khuVuc": "Hàm Tiến", "diaChi": "124 Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "LCV Mũi Né", "khuVuc": "Hàm Tiến", "diaChi": "92 Huỳnh Thúc Kháng, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Caty Mũi Né", "khuVuc": "Mũi Né", "diaChi": "06 Nguyễn Đình Chiểu, phường Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "De'Tuva Mũi Né", "khuVuc": "Mũi Né", "diaChi": "42 Huỳnh Thúc Kháng, phường Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Le Viva", "khuVuc": "Mũi Né", "diaChi": "32 Huỳnh Thúc Kháng, phường Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Palado Hotel Mũi Né", "khuVuc": "Mũi Né", "diaChi": "98B Nguyễn Đình Chiểu, phường Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Sea Links City", "khuVuc": "Mũi Né", "diaChi": "Km9 Nguyễn Thông, Mũi Né, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Peace Home", "khuVuc": "Mũi Né", "diaChi": "B5.06-07 Đường số 6, phường Phú Thủy, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 0, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""}
];

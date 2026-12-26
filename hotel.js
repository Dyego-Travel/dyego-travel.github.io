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
  {"ten": "Amana Hotel", "khuVuc": "Phan Thiết", "diaChi": "Phan Thiết, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 740000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Mường Thanh Mũi Né", "khuVuc": "Mũi Né", "diaChi": "Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 1400000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": "", "sao": 3},
  {"ten": "The Palms Phan Thiết", "khuVuc": "Phan Thiết", "diaChi": "Phan Thiết, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 650000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Rubens Phan Thiết", "khuVuc": "Phan Thiết", "diaChi": "Phan Thiết, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 858000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "La'Mer Bali", "khuVuc": "Hàm Tiến", "diaChi": "124 Nguyễn Đình Chiểu, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 1000000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "LCV Mũi Né", "khuVuc": "Hàm Tiến", "diaChi": "92 Huỳnh Thúc Kháng, Hàm Tiến, Phan Thiết", "anh": "", "giaGoc": 0, "giaUuDai": 1250000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "De'Tuva Mũi Né", "khuVuc": "Mũi Né", "diaChi": "42 Huỳnh Thúc Kháng, phường Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 1870000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Palado Hotel Mũi Né", "khuVuc": "Mũi Né", "diaChi": "98B Nguyễn Đình Chiểu, phường Mũi Né, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 900000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Peace Home", "khuVuc": "Mũi Né", "diaChi": "B5.06-07 Đường số 6, phường Phú Thủy, Lâm Đồng", "anh": "", "giaGoc": 0, "giaUuDai": 740000, "donVi": "/đêm", "hanDen": "", "uuDai": [], "ghiChu": ""},
  {"ten": "Comodo Nha Trang", "khuVuc": "Nha Trang", "sao": 5, "diaChi": "86A Trần Phú, Phường Lộc Thọ, Nha Trang, Khánh Hòa", "giaUuDai": 1950000, "donVi": "/đêm"},
  {"ten": "Hyatt Regency Nha Trang", "khuVuc": "Nha Trang", "sao": 5, "diaChi": "số 44 Trần Phú, trung tâm thành phố Nha Trang", "giaUuDai": 2910000, "donVi": "/đêm"},
  {"ten": "Imperial Nha Trang", "khuVuc": "Nha Trang", "sao": 4, "diaChi": "20 Trần Phú, Nha Trang, Khánh Hòa", "giaUuDai": 1450000, "donVi": "/đêm"},
  {"ten": "Vinpearl Melia Empire", "khuVuc": "Nha Trang", "sao": 5, "diaChi": "44-46 Đ. Lê Thánh Tôn, Tân Tiến, Ward, Khánh Hòa 650000, Việt Nam"},
  {"ten": "Best Western Nha Trang", "khuVuc": "Nha Trang", "sao": 5, "giaUuDai": 1460000, "donVi": "/đêm"},
  {"ten": "Sea Pearl Nha Trang", "khuVuc": "Nha Trang", "sao": 4},
  {"ten": "Liberty Central Nha Trang", "khuVuc": "Nha Trang", "sao": 4, "giaUuDai": 1260000, "donVi": "/đêm", "diaChi": "09 Biệt Thự, phường Nha Trang , tỉnh Khánh Hoà"},
  {"ten": "Four Points by Sheraton Nha Trang", "khuVuc": "Nha Trang", "giaUuDai": 1710000, "donVi": "/đêm"},
  {"ten": "Sunrise Nha Trang", "khuVuc": "Nha Trang", "sao": 5, "giaUuDai": 1630000, "donVi": "/đêm"},
  {"ten": "Boton Blu Nha Trang", "khuVuc": "Nha Trang", "sao": 5},
  {"ten": "Vesna Nha Trang", "khuVuc": "Nha Trang", "sao": 5, "diaChi": "100 Trần Phú Street, Lộc Thọ Ward, Nha Trang City, Khánh Hòa Province", "giaUuDai": 990000, "donVi": "/đêm"},
  {"ten": "Best Western Premier Marvella Nha Trang", "khuVuc": "Nha Trang", "giaUuDai": 1460000, "donVi": "/đêm"},
  {"ten": "Libra Nha Trang", "khuVuc": "Nha Trang", "sao": 4, "giaUuDai": 840000, "donVi": "/đêm"},
  {"ten": "Champton Nha Trang", "khuVuc": "Nha Trang", "sao": 5, "giaUuDai": 2300000, "donVi": "/đêm"},
  {"ten": "voco Scenia Nha Trang", "khuVuc": "Nha Trang", "sao": 5, "giaUuDai": 1685000, "donVi": "/đêm"},
  {"ten": "Joytrip Hotel Nha Trang", "khuVuc": "Nha Trang", "sao": 4},
  {"ten": "Xavia Nha Trang", "khuVuc": "Nha Trang", "sao": 4, "giaUuDai": 760000, "donVi": "/đêm"},
  {"ten": "Melissa & Masova Nha Trang", "khuVuc": "Nha Trang", "sao": 4, "giaUuDai": 1050000, "donVi": "/đêm"},
  {"ten": "December Hotel Nha Trang", "khuVuc": "Nha Trang", "sao": 5, "diaChi": "289 Nguyen Thien Thuat, Nha Trang, Khanh Hoa, Vietnam", "giaUuDai": 550000, "donVi": "/đêm"},
  {"ten": "Vinpearl Melia Cam Ranh", "khuVuc": "Cam Ranh", "giaUuDai": 650000, "donVi": "/đêm"},
  {"ten": "Mercure Đà Lạt", "khuVuc": "Đà Lạt"},
  {"ten": "Lens Hotel Đà Lạt", "khuVuc": "Đà Lạt", "sao": 3, "diaChi": "113 Đường Bùi Thị Xuân, Phường 2 (Phường Xuân Hương), Đà Lạt, Lâm Đồng", "giaUuDai": 950000, "donVi": "/đêm"},
  {"ten": "Terracotta Đà Lạt", "khuVuc": "Đà Lạt", "sao": 4, "giaUuDai": 1291500, "donVi": "/đêm"},
  {"ten": "Best Western Premier Imperial Đà Lạt", "khuVuc": "Đà Lạt", "diaChi": "57–59 Hùng Vương, Đà Lạt, Lâm Đồng", "giaUuDai": 2100000, "donVi": "/đêm"},
  {"ten": "WorldHotels Long Beach Phú Quốc", "khuVuc": "Phú Quốc", "diaChi": "152 Trần Hưng Đạo, KP. Cửa Lấp Dương Tơ, Đặc khu Phú Quốc, tỉnh An Giang", "giaUuDai": 4470000, "donVi": "/đêm"},
  {"ten": "Casa Maya Hotel", "khuVuc": "Ninh Chữ", "sao": 3, "giaUuDai": 1470000, "donVi": "/đêm"},
  {"ten": "Sài Gòn – Ninh Chữ Hotel & Resort", "khuVuc": "Ninh Chữ"},
  {"ten": "Shilla Monogram Đà Nẵng", "khuVuc": "Đà Nẵng", "sao": 5, "giaUuDai": 3150000, "donVi": "/đêm"},
  {"ten": "Diamond Sea Hotel Đà Nẵng", "khuVuc": "Đà Nẵng", "sao": 4, "giaUuDai": 1110000, "donVi": "/đêm"},
  {"ten": "Sala Đà Nẵng Beach Hotel", "khuVuc": "Đà Nẵng", "sao": 4, "diaChi": "36-38 Lâm Hoành, Phường An Hải, Thành phố Đà Nẵng, Việt Nam", "giaUuDai": 1310000, "donVi": "/đêm"},
  {"ten": "Golden Lotus Grand Hotel", "khuVuc": "Đà Nẵng", "sao": 4, "diaChi": "86 Lê Quang Đạo, P. Ngũ Hành Sơn, Đà Nẵng, Việt Nam | Điện thoại / Hotel phone: (+84) 236 ", "giaUuDai": 2160000, "donVi": "/đêm"},
  {"ten": "Colline Đà Lạt", "khuVuc": "Đà Lạt", "sao": 4, "diaChi": "số 10 Phan Bội Châu, Phường 1 (Khu vực trung tâm Xuân Hương), thành phố Đà Lạt, Lâm Đồng", "giaUuDai": 1640000, "donVi": "/đêm"},
  {"ten": "Signature The Central Đà Lạt by M Village", "khuVuc": "Đà Lạt", "diaChi": "11 Phan Như Thạch, phường 1, Đà Lạt", "giaUuDai": 2210000, "donVi": "/đêm"},
  {"ten": "Merperle Đà Lạt", "khuVuc": "Đà Lạt", "sao": 5, "diaChi": "01 Hùng Vương, Phường Xuân Hương, Đà Lạt, Lâm Đồng", "giaUuDai": 3120000, "donVi": "/đêm"},
  {"ten": "Cụm TTC Hotel Đà Lạt", "khuVuc": "Đà Lạt", "giaUuDai": 1110000, "donVi": "/đêm"},
  {"ten": "Ladalat", "khuVuc": "Đà Lạt", "sao": 5, "diaChi": "106A Đường Mai Anh Đào, Lâm Viên - Đà Lạt", "giaUuDai": 960000, "donVi": "/đêm"},
  {"ten": "Olive Hotel Đà Lạt", "khuVuc": "Đà Lạt", "sao": 3, "giaUuDai": 860000, "donVi": "/đêm"},
  {"ten": "Platine Hotel Đà Lạt", "khuVuc": "Đà Lạt", "sao": 3, "giaUuDai": 860000, "donVi": "/đêm"},
  {"ten": "Lumina Hotel Đà Lạt", "khuVuc": "Đà Lạt", "sao": 3},
  {"ten": "Đà Lạt Paradise Hotel", "khuVuc": "Đà Lạt", "sao": 3, "diaChi": "28 Bà Triệu, Phường 4, Đà Lạt, Lâm Đồng", "giaUuDai": 920000, "donVi": "/đêm"},
  {"ten": "Haven In The Pines", "khuVuc": "Đà Lạt", "sao": 4, "giaUuDai": 1880000, "donVi": "/đêm"},
  {"ten": "Nesta Valley Đà Lạt", "khuVuc": "Đà Lạt", "sao": 4, "giaUuDai": 1510000, "donVi": "/đêm"},
  {"ten": "Grand Gosia Hotel", "khuVuc": "Nha Trang", "sao": 4, "giaUuDai": 1050000, "donVi": "/đêm"},
  {"ten": "Wink Hotel Tuy Hoa Beach", "khuVuc": "Phú Yên", "sao": 4, "giaUuDai": 1016250, "donVi": "/đêm"},
  {"ten": "Sala Grand Tuy Hòa", "khuVuc": "Phú Yên", "sao": 5, "diaChi": "09 Độc Lập, Tuy Hòa", "giaUuDai": 1160000, "donVi": "/đêm"},
  {"ten": "Sala Tuy Hòa Beach", "khuVuc": "Phú Yên", "sao": 4, "diaChi": "51 Độc Lập, Phường Tuy Hòa", "giaUuDai": 860000, "donVi": "/đêm"},
  {"ten": "Seaside Quy Nhơn", "khuVuc": "Quy Nhơn", "sao": 5, "giaUuDai": 1175000, "donVi": "/đêm"},
  {"ten": "Grand Hyams Quy Nhơn", "khuVuc": "Quy Nhơn", "sao": 5, "diaChi": "28 Nguyễn Huệ, TP. Quy Nhơn, Bình Định", "giaUuDai": 1400000, "donVi": "/đêm"},
  {"ten": "Luviaf Quy Nhơn", "khuVuc": "Quy Nhơn", "sao": 5, "giaUuDai": 2450000, "donVi": "/đêm"},
  {"ten": "Sala Quy Nhơn Beach Hotel", "khuVuc": "Quy Nhơn", "sao": 4, "giaUuDai": 1060000, "donVi": "/đêm"},
  {"ten": "Odin Quy Nhơn", "khuVuc": "Quy Nhơn", "giaUuDai": 1055000, "donVi": "/đêm"},
  {"ten": "Anya Premier Hotel Quy Nhơn", "khuVuc": "Quy Nhơn", "sao": 5, "giaUuDai": 1130000, "donVi": "/đêm"},
  {"ten": "Anya Hotel Quy Nhơn", "khuVuc": "Quy Nhơn", "sao": 4, "diaChi": "03 Nguyễn Trung Tín, Nguyễn Văn Cừ, Quy Nhơn, Bình Định |", "giaUuDai": 1000000, "donVi": "/đêm"},
  {"ten": "Casa Quy Nhơn", "khuVuc": "Quy Nhơn", "sao": 4, "giaUuDai": 1150000, "donVi": "/đêm"},
  {"ten": "Maia Quy Nhơn", "khuVuc": "Quy Nhơn", "sao": 5, "giaUuDai": 3306000, "donVi": "/đêm"},
  {"ten": "Fleur Quy Nhơn", "khuVuc": "Quy Nhơn", "sao": 4},
  {"ten": "Lemint Quy Nhơn", "khuVuc": "Quy Nhơn", "sao": 3, "giaUuDai": 1060000, "donVi": "/đêm"},
  {"ten": "Fusion Vũng Tàu", "khuVuc": "Vũng Tàu", "sao": 4, "giaUuDai": 2010000, "donVi": "/đêm"},
  {"ten": "The Cap Vũng Tàu", "khuVuc": "Vũng Tàu", "sao": 4, "diaChi": "01 Thi Sách, Phường Thắng Tam, Vũng Tàu, Bà Rịa - Vũng Tàu, Việt Nam ( gần Bái Sau)"},
  {"ten": "Ibis Vũng Tàu", "khuVuc": "Vũng Tàu", "sao": 4, "diaChi": "117 Thùy Vân, Phường Thắng Tam, Thành phố Vũng Tàu"},
  {"ten": "Premier Vũng Tàu", "khuVuc": "Vũng Tàu", "sao": 4},
  {"ten": "Imperial Vũng Tàu", "khuVuc": "Vũng Tàu", "sao": 5, "diaChi": "159 Thùy Vân, TP. Vũng Tàu", "giaUuDai": 3750000, "donVi": "/đêm"},
  {"ten": "Fusion Suites Vũng Tàu", "khuVuc": "Vũng Tàu", "sao": 4, "giaUuDai": 2150000, "donVi": "/đêm"},
  {"ten": "Victory Hotel Vũng Tàu", "khuVuc": "Vũng Tàu", "sao": 4, "giaUuDai": 1650000, "donVi": "/đêm"},
  {"ten": "Vias Vũng Tàu", "khuVuc": "Vũng Tàu", "sao": 5, "giaUuDai": 2160000, "donVi": "/đêm"},
  {"ten": "Premier Pearl Hotel Vũng Tàu", "khuVuc": "Vũng Tàu", "sao": 4, "diaChi": "69–69A Thùy Vân, phường Vũng Tàu, TP. Hồ Chí Minh, ngay khu Bãi Sau"},
  {"ten": "Golden Sun Đà Lạt", "khuVuc": "Đà Lạt", "sao": 5, "diaChi": "01 Ba Huyện Thanh Quan, Phường 10, Đà Lạt, Lâm Đồng", "giaUuDai": 1050000, "donVi": "/đêm"},
  {"ten": "Cicilia Đà Lạt", "khuVuc": "Đà Lạt", "sao": 4, "diaChi": "số 15 Đường 3/4, Xuân Hương, Đà Lạt, Lâm Đồng", "giaUuDai": 960000, "donVi": "/đêm"},
  {"ten": "Anyla Sầm Sơn", "khuVuc": "Sầm Sơn", "giaUuDai": 1220000, "donVi": "/đêm"},
  {"ten": "M Village Đà Nẵng", "khuVuc": "Đà Nẵng", "giaUuDai": 915000, "donVi": "/đêm"},
  {"ten": "M Village Xuân Hương Đà Lạt", "khuVuc": "Đà Lạt", "sao": 5, "diaChi": "19 Lê Đại Hành, Phường Xuân Hương - Đà Lạt, Lâm Đồng", "giaUuDai": 1060000, "donVi": "/đêm"},
  {"ten": "Sufor You Mũi Né", "khuVuc": "Hàm Tiến", "diaChi": "90 Huỳnh Thúc Kháng - Hàm Tiến - Phan Thiết - Bình Thuận                                  ", "giaUuDai": 905000, "donVi": "/đêm"},
  {"ten": "Gosia Hotel Nha Trang", "khuVuc": "Nha Trang", "diaChi": "116 Hung Vuong Str, Nha Trang Ward, Khanh Hoa", "giaUuDai": 570000, "donVi": "/đêm"},
  {"ten": "Apus Hotel Nha Trang", "khuVuc": "Nha Trang", "diaChi": "95/9 Hung Vuong Str, Nha Trang Ward, Khanh Hoa", "giaUuDai": 600000, "donVi": "/đêm"},
  {"ten": "Ibala Nha Trang", "khuVuc": "Nha Trang"},
  {"ten": "Gonsala Nha Trang", "khuVuc": "Nha Trang", "diaChi": "24 Hung Vuong Str, Nha Trang Ward, Khanh Hoa", "giaUuDai": 1200000, "donVi": "/đêm"},
  {"ten": "Grand Tourane Nha Trang", "khuVuc": "Nha Trang", "diaChi": "23 Hung Vuong Str, Nha Trang Ward, Khanh Hoa", "giaUuDai": 1050000, "donVi": "/đêm"},
  {"ten": "Maple Hotel & Apartment Nha Trang", "khuVuc": "Nha Trang", "sao": 4, "diaChi": "16 Tôn Đản, phường Nha Trang , tỉnh Khánh Hoà", "giaUuDai": 850000, "donVi": "/đêm"},
  {"ten": "Miss Bamboo The Light Nha Trang", "khuVuc": "Nha Trang", "diaChi": "86 ATrần Phú, Phường Nha Trang, Khánh Hòa", "giaUuDai": 1250000, "donVi": "/đêm"},
  {"ten": "Panama Nha Trang Hotel", "khuVuc": "Nha Trang", "diaChi": "39 Hùng Vương, Phường Nha Trang, Khánh Hòa", "giaUuDai": 950000, "donVi": "/đêm"},
  {"ten": "Potique Hotel Nha Trang", "khuVuc": "Nha Trang", "diaChi": "22 Hùng Vương, Phường Nha Trang, Khánh Hòa", "giaUuDai": 800000, "donVi": "/đêm"},
  {"ten": "The Signature Nha Trang", "khuVuc": "Nha Trang", "giaUuDai": 2150000, "donVi": "/đêm"},
  {"ten": "Eden Plaza Đà Nẵng", "khuVuc": "Đà Nẵng", "diaChi": "05–07 Duy Tân, Hải Châu, Đà Nẵng", "giaUuDai": 1300000, "donVi": "/đêm"},
  {"ten": "Hotel Royal Hội An", "khuVuc": "Đà Nẵng", "diaChi": "39 Đào Duy Từ, Phường Hội An, Thành phố Đà Nẵng, Việt Nam", "giaUuDai": 1300000, "donVi": "/đêm"},
  {"ten": "Mường Thanh Buôn Ma Thuột", "khuVuc": "Buôn Ma Thuột", "giaUuDai": 1000000, "donVi": "/đêm"},
  {"ten": "Marriott Nha Trang", "khuVuc": "Nha Trang", "giaUuDai": 3250000, "donVi": "/đêm"},
  {"ten": "Legacy Mekong Cần Thơ", "khuVuc": "Cần Thơ", "giaUuDai": 3325000, "donVi": "/đêm"},
  {"ten": "Continental Saigon", "khuVuc": "Sài Gòn", "diaChi": "132-134 Dong Khoi St, D.1, HCMC,VN"}
];

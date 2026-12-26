/* =====================================================================
   DANH SÁCH VILLA ĐANG GIẢM GIÁ — chỉ cần sửa file này
   Mỗi resort là một khối { ... }, cách nhau bằng dấu phẩy.
   - ten:      Tên villa
   - khuVuc:   Khu vực (dùng để lọc, ví dụ "Phú Quốc")
   - sao:      Số sao (1 đến 5)
   - anh:      Ảnh trong thư mục images, ví dụ "images/villa-1.jpg"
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
     ten: "Tên villa", khuVuc: "Mũi Né", sao: 5,
     anh: "images/villa-1.jpg",
     giaGoc: 3500000, giaUuDai: 2450000, donVi: "/đêm",
     hanDen: "2027-01-31",
     uuDai: ["Ăn sáng", "Hồ bơi vô cực"],
     ghiChu: "Phòng hướng biển, áp dụng cả cuối tuần."
   },
   ===================================================================== */
const DEALS = [
  {"ten": "Luna De Maison", "khuVuc": "Đà Lạt", "diaChi": "Đường Trần Anh Tông, Phường 8, Đà Lạt", "anh": "https://drive.google.com/thumbnail?id=1SJa7k2ociMkh1aT1VZyJE4gmQ7RlHn33&sz=w1000", "giaGoc": 0, "giaUuDai": 5550000, "donVi": "/đêm", "hanDen": "", "uuDai": ["5 phòng ngủ", "10 khách", "Sân thượng BBQ", "Bồn tắm"], "ghiChu": "Villa mới xây, phòng nào cũng có máy lạnh và toilet riêng, view nhà lồng lung linh về đêm."},
  {"ten": "Manor Villa", "khuVuc": "Đà Lạt", "diaChi": "Đường Trần Anh Tông, phường Lâm Viên, Đà Lạt", "anh": "https://drive.google.com/thumbnail?id=1EURpgho4wuCUsFYAh6iwu332poJyeqOS&sz=w1000", "giaGoc": 0, "giaUuDai": 7050000, "donVi": "/đêm", "hanDen": "", "uuDai": ["6 phòng ngủ", "10-12 khách", "Thang máy", "Quản gia 24/7"], "ghiChu": "Cách trung tâm 5 phút, gần chợ đêm và quảng trường Lâm Viên, nội thất cao cấp tông ấm."},
  {"ten": "La Mer Retreat", "khuVuc": "Đà Lạt", "diaChi": "Đường Trần Anh Tông, Phường 8, Đà Lạt", "anh": "https://drive.google.com/thumbnail?id=1bVJ6_e3FtVp0viVKZqja6N1FAT1eLjLf&sz=w1000", "giaGoc": 0, "giaUuDai": 5550000, "donVi": "/đêm", "hanDen": "", "uuDai": ["4 phòng ngủ", "8-10 khách", "Thang máy", "BBQ ngoài trời"], "ghiChu": "Phong cách Bắc Âu, lò sưởi 3D, bồn tắm cao cấp, sáng ngắm sương tối ngắm đèn nhà lồng."},
  {"ten": "Mansion Rare Villa", "khuVuc": "Đà Lạt", "diaChi": "An Sơn, Phường 4, Đà Lạt", "anh": "https://drive.google.com/thumbnail?id=1hwzehDdOe10_RZtm_qSqRVy9KrAGB6ex&sz=w1000", "giaGoc": 0, "giaUuDai": 12050000, "donVi": "/đêm", "hanDen": "", "uuDai": ["5 phòng ngủ", "10-12 khách", "Hồ bơi mini", "Xông hơi"], "ghiChu": "Villa chuẩn Bắc Âu giữa rừng thông, có karaoke, bida và sân vườn BBQ rộng."},
  {"ten": "Villa Le Corail Nha Trang", "khuVuc": "Nha Trang", "diaChi": "Tổ 14, Bãi Tiên, Đường Đệ, phường Bắc Nha Trang, tỉnh Khánh Hòa, Việt Nam, mã bưu chính 65", "giaUuDai": 7102000, "donVi": "/đêm"},
  {"ten": "The Manor Villas Đà Lạt", "khuVuc": "Đà Lạt", "sao": 3, "giaUuDai": 560000, "donVi": "/đêm"},
  {"ten": "Canabay Bungalow Resort", "khuVuc": "Ninh Thuận", "giaUuDai": 550000, "donVi": "/đêm"},
  {"ten": "Villa Del Sol", "khuVuc": "Tiến Thành", "diaChi": "37 Lạc Long Quân, Tiến Thành, Lâm Đồng", "giaUuDai": 1250000, "donVi": "/đêm"},
  {"ten": "Villa Nova 1.3-02.16", "khuVuc": "Phan Thiết", "anh": "https://drive.google.com/thumbnail?id=1dfTDR01EIOB_LkDVhFHU90uhOd6GaTtY&sz=w1000", "giaUuDai": 4500000, "donVi": "/đêm", "ghiChu": "Thứ 6, thứ 7: 5.500.000đ/đêm."},
  {"ten": "Villa Nova 1.4-02.59", "khuVuc": "Phan Thiết", "anh": "https://drive.google.com/thumbnail?id=137R2eIwR_6p9QRxnvG1gd5HIINpzc8VF&sz=w1000", "giaUuDai": 3500000, "donVi": "/đêm", "ghiChu": "Thứ 6, thứ 7: 4.500.000đ/đêm."},
  {"ten": "Villa Nova 1.4-01.05", "khuVuc": "Phan Thiết", "anh": "https://drive.google.com/thumbnail?id=1Ll_EWbTNBKcx7MvoSN_8gMoSjiUUTBtS&sz=w1000", "giaUuDai": 3500000, "donVi": "/đêm", "ghiChu": "Thứ 6, thứ 7: 4.500.000đ/đêm."},
  {"ten": "Villa Nova 1.4-06.19", "khuVuc": "Phan Thiết", "anh": "https://drive.google.com/thumbnail?id=12br2gPklVLPoKctitOKZesXMhq-URd3e&sz=w1000", "giaUuDai": 3500000, "donVi": "/đêm", "ghiChu": "Thứ 6, thứ 7: 4.500.000đ/đêm."},
  {"ten": "Villa Nova 5.4-01.03", "khuVuc": "Phan Thiết", "anh": "https://drive.google.com/thumbnail?id=1R5Je2wCBWnaGNL2kaOv-iSogdJgpN4NB&sz=w1000", "giaUuDai": 4000000, "donVi": "/đêm", "ghiChu": "Thứ 6, thứ 7: 5.000.000đ/đêm."},
  {"ten": "Villa Nova 5.4-2.15", "khuVuc": "Phan Thiết", "anh": "https://drive.google.com/thumbnail?id=1Yd5gAUkyq8kASLlqT_O89o04KtpLBYTb&sz=w1000", "giaUuDai": 4500000, "donVi": "/đêm", "ghiChu": "Thứ 6, thứ 7: 5.500.000đ/đêm."},
  {"ten": "Villa Nova 5.4-2.44", "khuVuc": "Phan Thiết", "anh": "https://drive.google.com/thumbnail?id=1nMHmVejFPGv3WEjnXNC2Sy9BWND0uaz2&sz=w1000", "giaUuDai": 4500000, "donVi": "/đêm", "ghiChu": "Thứ 6, thứ 7: 5.500.000đ/đêm."},
  {"ten": "Villa Nova 5.4-02.45", "khuVuc": "Phan Thiết", "anh": "https://drive.google.com/thumbnail?id=1swkK36SvSeTVTs0zhKIyrHxt01zFT32Y&sz=w1000", "giaUuDai": 4500000, "donVi": "/đêm", "ghiChu": "Thứ 6, thứ 7: 5.500.000đ/đêm."},
  {"ten": "Villa Nova 5.5-02.72", "khuVuc": "Phan Thiết", "anh": "https://drive.google.com/thumbnail?id=1UvbOolc9IYuYqEAV9HTYB17bkHhCgfdA&sz=w1000", "giaUuDai": 4500000, "donVi": "/đêm", "ghiChu": "Thứ 6, thứ 7: 5.500.000đ/đêm."},
  {"ten": "Villa Nova 5.5-02.90", "khuVuc": "Phan Thiết", "anh": "https://drive.google.com/thumbnail?id=1sevkjVoj9oqdZdx0X61bJufPz9W1mUyp&sz=w1000", "giaUuDai": 4500000, "donVi": "/đêm", "ghiChu": "Thứ 6, thứ 7: 5.500.000đ/đêm."},
  {"ten": "Villa Nova 5.5-03.83", "khuVuc": "Phan Thiết", "anh": "https://drive.google.com/thumbnail?id=1niOPsovKuzr7hZNY7_Jyd2tJKa5DgFc0&sz=w1000", "giaUuDai": 4500000, "donVi": "/đêm", "ghiChu": "Thứ 6, thứ 7: 5.500.000đ/đêm."},
  {"ten": "Villa Nova 5.6-04.15", "khuVuc": "Phan Thiết", "anh": "https://drive.google.com/thumbnail?id=1Y6Nt-lzFAFFtoxQ6BDP_4o98eVB7l-Su&sz=w1000", "giaUuDai": 6000000, "donVi": "/đêm", "ghiChu": "Thứ 6, thứ 7: 7.000.000đ/đêm."},
  {"ten": "Villa Nova 5.6-04.36", "khuVuc": "Phan Thiết", "anh": "https://drive.google.com/thumbnail?id=1HowcuoWmLApxEhMWiaxJa4m8kSLJIAJS&sz=w1000", "giaUuDai": 6000000, "donVi": "/đêm", "ghiChu": "Thứ 6, thứ 7: 7.000.000đ/đêm."}
];

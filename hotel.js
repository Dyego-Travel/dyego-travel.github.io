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
   - ghiChu:   Một dòng mô tả ngắn (có thể bỏ trống "")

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

];

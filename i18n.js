/* Chuyển đổi tiếng Việt / tiếng Anh. Mặc định tiếng Việt; lựa chọn được nhớ trên máy khách.
   Thêm câu mới: ghi câu tiếng Việt và bản tiếng Anh vào EN bên dưới. */
(() => {
  const EN = {
    // Menu, chung
    "Dịch vụ": "Services", "Vì sao chọn chúng tôi": "Why choose us", "Liên hệ": "Contact", "Tư vấn": "Get advice",
    "Mở menu": "Open menu", "Nhắn Zalo": "Chat on Zalo", "Gọi điện": "Call us", "Gọi ngay": "Call now", "Gọi": "Call",
    "Dyego Travel · Phan Thiết - Mũi Né, Lâm Đồng": "Dyego Travel · Phan Thiet - Mui Ne, Lam Dong",
    // Trang chủ
    "Kỳ nghỉ trọn vẹn bắt đầu từ Dyego Travel": "The perfect holiday starts with Dyego Travel",
    "Đặt phòng khách sạn, resort, villa trên toàn quốc, vé máy bay và tour trọn gói với giá tốt và tư vấn tận tâm.": "Hotels, resorts and villas across Vietnam, plus flights and package tours, at great prices with friendly, expert advice.",
    "Nhận tư vấn miễn phí": "Get free advice",
    "Mọi nhu cầu cho chuyến đi của bạn": "Everything your trip needs",
    "Một đầu mối lo trọn từ chỗ ở, chuyến bay đến lịch trình tham quan.": "One contact for your stay, your flights and your sightseeing plans.",
    "Đặt dịch vụ ngay": "Book now",
    "Khách sạn": "Hotels", "Khách sạn 3 đến 5 sao tại mọi tỉnh thành, giá tốt.": "3 to 5-star hotels in every province, at great prices.",
    "Khu nghỉ dưỡng": "Resorts", "Resort ven biển, trên núi, hồ bơi riêng và trọn gói ăn uống.": "Beach and mountain resorts, private pools and all-inclusive packages.",
    "Villa nguyên căn cho gia đình, nhóm bạn và công ty.": "Whole villas for families, groups of friends and companies.",
    "Vé máy bay": "Flights", "Vé nội địa và quốc tế, so sánh giá nhanh, xuất vé tức thì.": "Domestic and international tickets, quick price comparison, instant issue.",
    "Tour trọn gói": "Package tours", "Lịch trình thiết kế riêng, xe đưa đón, hướng dẫn viên.": "Tailor-made itineraries, transfers and tour guides.",
    "Khu nghỉ dưỡng 5 sao được yêu thích": "Favourite 5-star resorts",
    "Những điểm đến đẳng cấp được Dyego Travel tuyển chọn cho kỳ nghỉ của bạn.": "Premium destinations hand-picked by Dyego Travel for your holiday.",
    "Xem các resort": "See resorts", "Xem giá phòng": "See room prices",
    "Mũi Né, Phan Thiết": "Mui Ne, Phan Thiet", "Resort biển Mũi Né": "Mui Ne beach resorts",
    "Bãi biển riêng, hồ bơi vô cực hướng biển và đồi cát bay ngay gần.": "Private beaches, sea-view infinity pools and the sand dunes close by.",
    "Resort đảo ngọc Phú Quốc": "Phu Quoc island resorts",
    "Villa hồ bơi riêng giữa rừng nhiệt đới, ngắm hoàng hôn trên biển.": "Private pool villas in the tropical forest, with sunsets over the sea.",
    "Resort vịnh Nha Trang": "Nha Trang bay resorts",
    "Nghỉ dưỡng trên đảo, nước biển trong xanh và spa cao cấp.": "Island stays, clear blue water and luxury spas.",
    "Đà Nẵng - Hội An": "Da Nang - Hoi An", "Resort biển Đà Nẵng": "Da Nang beach resorts",
    "Bãi biển dài cát trắng, gần phố cổ Hội An và Bà Nà Hills.": "Long white-sand beaches near Hoi An old town and Ba Na Hills.",
    "Resort đồi thông Đà Lạt": "Da Lat pine hill resorts",
    "Không khí se lạnh, biệt thự giữa rừng thông và vườn hoa.": "Cool air, villas among pine forests and flower gardens.",
    "Hạ Long": "Ha Long", "Resort vịnh Hạ Long": "Ha Long Bay resorts",
    "Tầm nhìn ra kỳ quan thiên nhiên, du thuyền ngủ đêm trên vịnh.": "Views of a natural wonder and overnight cruises on the bay.",
    "Vì sao khách hàng chọn Dyego Travel": "Why customers choose Dyego Travel",
    "Đồng hành tận tâm từ lúc lên ý tưởng đến khi bạn trở về nhà.": "With you all the way, from the first idea until you are back home.",
    "Trò chuyện với chúng tôi": "Talk to us",
    "Giá tốt, minh bạch": "Good, clear prices",
    "Làm việc trực tiếp với khách sạn và hãng bay, báo giá rõ ràng không phí ẩn.": "We work directly with hotels and airlines. Clear quotes, no hidden fees.",
    "Phản hồi nhanh": "Fast replies",
    "Trao đổi trực tiếp qua điện thoại và Zalo, báo giá nhanh chóng.": "Talk to us by phone or Zalo and get a quote quickly.",
    "Đặt chỗ an tâm": "Book with peace of mind",
    "Xác nhận đặt phòng nhanh, hỗ trợ đổi lịch và xử lý mọi phát sinh.": "Fast booking confirmation, help with date changes and anything unexpected.",
    "Tư vấn đúng nhu cầu": "Advice that fits you",
    "Gợi ý nơi ở và lịch trình phù hợp với ngân sách, sở thích của từng gia đình.": "Stays and itineraries suggested to match each family's budget and tastes.",
    "Liên hệ tư vấn miễn phí": "Contact us for free advice",
    "Để lại thông tin, chuyên viên Dyego Travel sẽ gọi lại cho bạn trong thời gian sớm nhất.": "Leave your details and a Dyego Travel advisor will call you back as soon as possible.",
    "Họ và tên": "Full name", "Số điện thoại": "Phone number", "Dịch vụ quan tâm": "Service",
    "Đặt phòng khách sạn": "Hotel booking", "Đặt resort / khu nghỉ dưỡng": "Resort booking", "Thuê villa": "Villa rental",
    "Tour du lịch trọn gói": "Package tour", "Ngày dự kiến đi": "Travel date", "Yêu cầu của bạn": "Your request",
    "Gửi yêu cầu tư vấn": "Send request", "Nguyễn Văn A": "Your name",
    "Điểm đến, số người, số đêm, ngân sách...": "Destination, number of guests, nights, budget...",
    "Vui lòng nhập họ tên và số điện thoại.": "Please enter your name and phone number.",
    // Trang danh sách
    "Resort đẹp cho kỳ nghỉ của bạn": "Beautiful resorts for your holiday",
    "Chọn resort bạn thích, Dyego Travel gửi ngay giá tốt nhất qua Zalo.": "Pick a resort you like and Dyego Travel will send you the best price on Zalo.",
    "Nhận giá tốt qua Zalo": "Get the best price on Zalo",
    "Khách sạn được yêu thích": "Favourite hotels",
    "Phòng đẹp, vị trí thuận tiện, Dyego Travel gửi ngay giá tốt nhất qua Zalo.": "Lovely rooms in great locations. Dyego Travel will send you the best price on Zalo.",
    "Villa nguyên căn cho nhóm và gia đình": "Whole villas for groups and families",
    "Không gian riêng tư, đủ tiện nghi, Dyego Travel gửi ngay giá tốt nhất qua Zalo.": "Private, fully equipped spaces. Dyego Travel will send you the best price on Zalo.",
    "Tất cả": "All", "Nơi khác": "Other places", "Sắp xếp": "Sort",
    "Hạng sao cao nhất": "Highest star rating", "Giá thấp nhất": "Lowest price",
    "Từ": "From", "Giá tham khảo từ": "Reference price from", "Xem hạng phòng và hình ảnh →": "See rooms and photos →",
    "Đặt phòng": "Book", "Giữ giá": "Hold this price", "Nhận báo giá": "Get a quote", "Hết hạn hôm nay": "Ends today",
    "Liên hệ để nhận giá tốt nhất": "Contact us for the best price",
    "Giá giảm mới đang được cập nhật": "New deals coming soon",
    "Nhắn Zalo nhận giá": "Get prices on Zalo",
    "Nhắn Dyego Travel để nhận ngay giá giảm mới nhất cho resort bạn quan tâm.": "Message Dyego Travel for the latest deal on the resort you like.",
    "Nhắn Dyego Travel để nhận ngay giá giảm mới nhất cho khách sạn bạn quan tâm.": "Message Dyego Travel for the latest deal on the hotel you like.",
    "Nhắn Dyego Travel để nhận ngay giá giảm mới nhất cho villa bạn quan tâm.": "Message Dyego Travel for the latest deal on the villa you like.",
    "Chưa thấy resort bạn muốn?": "Can't find the resort you want?",
    "Chưa thấy khách sạn bạn muốn?": "Can't find the hotel you want?",
    "Chưa thấy villa bạn muốn?": "Can't find the villa you want?",
    "Dyego Travel săn giá tốt cho mọi khu nghỉ dưỡng trên toàn quốc theo yêu cầu của bạn.": "Dyego Travel finds great prices for any resort in Vietnam on request.",
    "Dyego Travel săn giá tốt cho mọi khách sạn trên toàn quốc theo yêu cầu của bạn.": "Dyego Travel finds great prices for any hotel in Vietnam on request.",
    "Dyego Travel săn giá tốt cho mọi villa trên toàn quốc theo yêu cầu của bạn.": "Dyego Travel finds great prices for any villa in Vietnam on request.",
    // Trang chi tiết
    "Hạng phòng và giá": "Rooms and prices", "Tham khảo từ": "Reference from",
    "Giá mỗi đêm, có thể thay đổi theo ngày và tình trạng phòng. Nhắn Dyego Travel để nhận giá chính xác cho ngày bạn đi.": "Prices are per night and can change with dates and availability. Message Dyego Travel for the exact price for your dates.",
    "Đặt phòng ngay": "Book now", "Hình ảnh": "Photos", "Hình ảnh khác": "Other photos",
    "Giá từng hạng phòng": "Price for each room type",
    "Không tìm thấy nơi lưu trú": "Place not found", "Nhắn Dyego Travel để được tư vấn nơi phù hợp.": "Message Dyego Travel and we will suggest a suitable place.",
    "Đóng": "Close", "Ảnh trước": "Previous photo", "Ảnh sau": "Next photo",
    "Hình ảnh, hạng phòng và giá phòng, đặt nhanh qua Zalo cùng Dyego Travel.": "Photos, room types and prices. Book quickly on Zalo with Dyego Travel.",
    // Mô tả và tiện ích trong danh sách
    "Dyego Travel | Đặt phòng khách sạn, resort, villa và vé máy bay": "Dyego Travel | Hotels, resorts, villas and flights",
    "Resort chủ đề cướp biển Caribbean sát biển Tiến Thành, rất hợp gia đình có trẻ nhỏ.": "A Caribbean pirate-themed beachfront resort in Tien Thanh, great for families with young children.",
    "Hồ bơi vô cực 380 m²": "380 m² infinity pool", "Hồ bơi tàu cướp biển": "Pirate ship pool", "Villa hồ bơi riêng": "Private pool villas",
    "Bãi biển yên tĩnh": "Quiet beach", "Quần thể gần 1.000 phòng và villa, nhiều tiện ích cho trẻ em.": "A complex of nearly 1,000 rooms and villas with lots for children to do.",
    "Nhiều hồ bơi": "Several pools", "Khu vui chơi gia đình": "Family play area",
    "Nằm trong quần thể Sea Links City có sân golf và lâu đài rượu vang.": "Part of Sea Links City, with a golf course and a wine castle.",
    "Bãi biển riêng": "Private beach", "2 hồ bơi nước mặn": "2 saltwater pools", "Công viên nước": "Water park", "Ăn sáng": "Breakfast",
    "Sát biển": "Beachfront", "Trước đây là Làng Thụy Sĩ.": "Formerly Swiss Village.", "Bungalow sân vườn": "Garden bungalows",
    "Hướng biển": "Sea view", "Phòng duplex": "Duplex rooms", "Bồn tắm hướng biển": "Sea-view bathtub", "Bếp riêng": "Private kitchen",
    "Villa hồ bơi hướng biển": "Sea-view pool villas", "Resort mới khai trương năm 2026 với 44 phòng.": "A new resort opened in 2026 with 44 rooms.",
    "Khu biển riêng": "Private beach area", "Nằm riêng biệt trên bờ biển dài 5 km, có 4 nhà hàng hải sản tươi.": "Secluded on a 5 km stretch of coast, with 4 fresh seafood restaurants.",
    "3 khu hồ bơi": "3 pool areas", "Cách bãi đá Ông Địa 2 phút đi bộ.": "A 2-minute walk from Ong Dia rocks.", "Sân vườn": "Garden",
    "Villa mới xây, phòng nào cũng có máy lạnh và toilet riêng, view nhà lồng lung linh về đêm.": "A newly built villa. Every room has air conditioning and a private bathroom, with views of the greenhouse lights at night.",
    "Sân thượng BBQ": "BBQ rooftop", "Bồn tắm": "Bathtub",
    "Cách trung tâm 5 phút, gần chợ đêm và quảng trường Lâm Viên, nội thất cao cấp tông ấm.": "5 minutes from the centre, near the night market and Lam Vien Square, with warm, high-end interiors.",
    "Thang máy": "Lift", "Quản gia 24/7": "24/7 butler",
    "Phong cách Bắc Âu, lò sưởi 3D, bồn tắm cao cấp, sáng ngắm sương tối ngắm đèn nhà lồng.": "Nordic style with a 3D fireplace and a luxury bathtub. Morning mist and greenhouse lights at night.",
    "BBQ ngoài trời": "Outdoor BBQ", "Villa chuẩn Bắc Âu giữa rừng thông, có karaoke, bida và sân vườn BBQ rộng.": "A Nordic-style villa in the pine forest, with karaoke, billiards and a large BBQ garden.",
    "Hồ bơi mini": "Mini pool", "Xông hơi": "Sauna",
    // Điều kiện lưu trú
    "Nhận phòng, trả phòng và điều kiện": "Check-in, check-out and conditions",
    "Nhận phòng": "Check-in",
    "Trả phòng": "Check-out",
    "Phụ thu giường phụ": "Extra bed charges",
    "Mùa thường (tháng 4 đến 10/2027)": "Regular season (April to October 2027)",
    "Mùa cao (tháng 1 đến 3 và 11 đến 12/2027)": "High season (January to March and November to December 2027)",
    "Lễ Tết (1–5/1, 5–14/2, 30/4–2/5, 1–3/9, 23–31/12/2027)": "Peak holidays (1–5 Jan, 5–14 Feb, 30 Apr–2 May, 1–3 Sep, 23–31 Dec 2027)",
    "Giá đã gồm": "Included",
    "Ăn sáng cho 2 người, nước chào mừng và trái cây khi đến, nước suối hằng ngày, phòng tập gym và wifi toàn khu. Giá đã gồm phí dịch vụ và VAT.": "Breakfast for 2, a welcome drink and fresh fruit on arrival, daily bottled water, the fitness centre and resort-wide wifi. Prices include service charge and VAT.",
    "Quyền lợi theo hạng phòng": "Benefits by room type",
    "Grand Premium: quà chào mừng, dịch vụ dọn phòng buổi tối cao cấp, quà khi về. Private Pool Suite: thêm quản gia riêng, minibar miễn phí 1 lần, 1 lần trà chiều hoặc rượu nổi trên hồ bơi, ủi đồ miễn phí 2 món mỗi người. Presidential Suite: quản gia riêng, minibar hằng ngày, ăn sáng tại phòng (tùy chọn), 1 lần spa hoặc trị liệu âm thanh 60 phút, 1 lần trà chiều, 1 lần bồn tắm hoa, trang trí giường chào mừng.": "Grand Premium: welcome amenity, premium turndown and a farewell gift. Private Pool Suite: also a personal concierge, a one-time free minibar, one floating wine or high tea, and free ironing of 2 pieces per person. Presidential Suite: personal concierge, daily minibar, optional in-room breakfast, one 60-minute spa treatment or sound healing session, one high tea, one flower bath and welcome bed decoration.",
    "Nhận phòng sớm, trả phòng muộn": "Early check-in and late check-out",
    "Tùy tình trạng phòng. Nhận phòng trước 9:00 tính 100% giá phòng, sau 9:00 tính 50%. Trả phòng muộn trước 18:00 tính 50%, sau 18:00 tính 100%.": "Subject to availability. Check-in before 9:00 costs 100% of the room rate, after 9:00 it costs 50%. Late check-out before 18:00 costs 50%, after 18:00 it costs 100%.",
    "Số khách và trẻ em": "Guests and children",
    "Tối đa 2 người lớn mỗi phòng. 1 trẻ dưới 6 tuổi ở miễn phí và ăn sáng miễn phí khi ngủ chung giường với bố mẹ, không thêm giường phụ. Trẻ từ 6 tuổi trở lên cần giường phụ. Nôi cho bé dưới 1 tuổi miễn phí, báo trước khi đến.": "Up to 2 adults per room. One child under 6 stays and has breakfast free when sharing the parents' bed with no extra bed. Children 6 and over need an extra bed. Cots for babies under 1 are free on request before arrival.",
    "Giường phụ": "Extra beds",
    "Chỉ có ở Grand Premium Room, Private Pool Suite và Presidential Suite, tối đa 1 giường mỗi phòng, đã gồm ăn sáng và quyền lợi theo hạng phòng.": "Only in the Grand Premium Room, Private Pool Suite and Presidential Suite, at most 1 per room, including breakfast and the room type's benefits.",
    "Hủy phòng": "Cancellation",
    "Thời gian thường: hủy miễn phí trước ngày đến 3 ngày. Mùa lễ Tết: hủy miễn phí trước ngày đến 30 ngày. Hủy sau thời hạn hoặc không đến tính 100% tiền phòng. Giá không hoàn hủy không được hoàn tiền, đổi ngày hay hủy.": "Normal periods: free cancellation up to 3 days before arrival. Peak holidays: free cancellation up to 30 days before arrival. Later cancellations or no-shows are charged 100%. Non-refundable rates cannot be refunded, changed or cancelled.",
    "Khi nhận phòng": "At check-in",
    "Xuất trình giấy tờ tùy thân có ảnh. Đặt cọc 1.000.000đ phòng hư hại, hoàn lại khi trả phòng.": "Show a photo ID. A 1,000,000đ damage deposit is required and returned at check-out.",
    "Quy định khác": "Other rules",
    "Không mang thú cưng (trừ chó dẫn đường), không mang đồ ăn uống từ ngoài vào. Resort không hút thuốc, chỉ hút ở khu vực ngoài trời được chỉ định, vi phạm phạt 3.500.000đ phí vệ sinh. Hồ bơi biển mở 6:00 đến 21:00, hồ bơi trung tâm 9:00 đến 21:00.": "No pets (except guide dogs) and no outside food or drink. The resort is non-smoking except in marked outdoor areas, with a 3,500,000đ cleaning fee for breaches. The beach pool is open 6:00 to 21:00 and the central pool 9:00 to 21:00.",
    "Phụ thu trẻ em và giường phụ": "Children and extra bed charges",
    "miễn phí": "free",
    "Ngày thường (Chủ nhật đến thứ 5)": "Weekdays (Sunday to Thursday)",
    "Cuối tuần (thứ 6, thứ 7)": "Weekends (Friday, Saturday)",
    "Tết Dương lịch (31/12/2026 đến 4/1/2027)": "New Year (31 Dec 2026 to 4 Jan 2027)",
    "Tết Âm lịch (6/2 đến 11/2/2027)": "Lunar New Year (6 to 11 Feb 2027)",
    "Sau Tết (12/2 đến 15/2/2027)": "After Lunar New Year (12 to 15 Feb 2027)",
    "View trực diện biển tầng 1, hồ ngâm riêng lớn, bồn ngâm trong phòng tắm, 1 giường lớn 1m8 x 2m, máy chiếu. Diện tích 85 m².": "Ground floor, directly facing the sea, large private plunge pool, bathtub, 1 large bed 1.8 x 2 m, projector. 85 m².",
    "View biển tầng 1 và tầng 2, hồ ngâm lớn lộ thiên (bồn tròn hoặc vuông), bồn ngâm trong phòng tắm, 1 giường lớn 1m8 x 2m, máy chiếu. Diện tích 55 m².": "Sea view on the 1st or 2nd floor, large open-air plunge pool (round or square), bathtub, 1 large bed 1.8 x 2 m, projector. 55 m².",
    "View hồ bơi, tầng trệt, có bồn ngâm hoặc sàn gỗ trước phòng, 1 giường lớn 1m8 x 2m, máy chiếu. Diện tích 35 m².": "Pool view, ground floor, with a plunge tub or wooden deck in front, 1 large bed 1.8 x 2 m, projector. 35 m².",
    "View hồ bơi, tầng 1, bồn ngâm lộ thiên, 1 giường lớn 1m8 x 2m, máy chiếu. Diện tích 35 m².": "Pool view, 1st floor, open-air plunge tub, 1 large bed 1.8 x 2 m, projector. 35 m².",
    "Trẻ dưới 8 tuổi": "Children under 8",
    "Trẻ từ 8 đến 12 tuổi": "Children 8 to 12",
    "Giường phụ cho khách từ 12 tuổi": "Extra bed, guests 12 and over",
    "Thuế, phí phục vụ, nước chào mừng tại sảnh, ăn sáng buffet, nước suối chai thủy tinh, trà, cà phê, wifi, hồ bơi, bãi đậu xe và bãi biển riêng.": "Taxes, service charge, welcome drink in the lobby, breakfast buffet, bottled water in glass bottles, tea, coffee, wifi, pool, parking and the private beach.",
    "Số khách": "Guests",
    "Mỗi phòng 2 người lớn và tối đa 2 trẻ em. Giá tính cho một đêm theo số khách của phòng.": "2 adults and up to 2 children per room. Prices are per night for the room's guests.",
    "Trả phòng muộn": "Late check-out",
    "Tùy tình trạng phòng. Trả phòng sau 12:00 phụ thu 50% tiền phòng, sau 18:00 phụ thu 100%.": "Subject to availability. Check-out after 12:00 costs 50% of the room rate, after 18:00 it costs 100%.",
    "Thanh toán và hủy phòng": "Payment and cancellation",
    "Thanh toán 100% tiền phòng khi đặt. Hủy trước ngày nhận phòng từ 7 ngày trở lên: miễn phí. Hủy trước 4 đến 6 ngày: phí 50%. Hủy trong vòng 3 ngày: phí 100%. Hỗ trợ dời ngày 1 lần nếu báo trước ngày nhận phòng 5 ngày.": "Pay 100% when booking. Cancel 7 or more days before check-in: free. 4 to 6 days before: 50% fee. Within 3 days: 100% fee. Dates can be changed once if you tell us 5 days before check-in.",
    "Xuất trình CCCD hoặc giấy tờ tùy thân.": "Show your ID card or another photo ID.",
    "Không hút thuốc trong phòng, không mang vật nuôi, không mang dụng cụ nấu nướng dễ cháy nổ vào phòng. Mặc đồ bơi khi xuống hồ bơi. Không tổ chức ăn uống, hát hò gây ồn. Nhóm chụp ảnh không quá 2 người.": "No smoking in rooms, no pets, and no flammable cooking equipment in rooms. Wear swimwear in the pool. No loud parties or singing. Photo crews of at most 2 people.",
    "Mùa cao (tháng 11 đến tháng 3)": "High season (November to March)",
    "Lễ Tết (1–4/1, 5–14/2, 30/4–2/5, 1–3/9, 23–31/12/2027)": "Peak holidays (1–4 Jan, 5–14 Feb, 30 Apr–2 May, 1–3 Sep, 23–31 Dec 2027)",
    "Trẻ dưới 4 tuổi ngủ chung giường (kèm ăn sáng)": "Children under 4 sharing a bed (with breakfast)",
    "Trẻ từ 4 đến 11 tuổi ngủ chung giường (kèm ăn sáng)": "Children 4 to 11 sharing a bed (with breakfast)",
    "Ăn sáng cho 2 người, nước chào mừng và trái cây khi đến, minibar mỗi ngày 1 nước ngọt và 1 bia mỗi người, nước suối hằng ngày, phòng tập gym và wifi toàn khu. Hạng Suite và Presidential Suite có thêm máy pha cà phê trong phòng và 1 lần massage 30 phút. Giá đã gồm phí dịch vụ và VAT.": "Breakfast for 2, a welcome drink and fresh fruit on arrival, a daily minibar with 1 soft drink and 1 local beer per person, daily bottled water, the fitness centre and resort-wide wifi. Suites and Presidential Suites also get an in-room coffee machine and one 30-minute massage. Prices include service charge and VAT.",
    "Tối đa 2 người lớn mỗi phòng. 1 trẻ dưới 4 tuổi ở và ăn sáng miễn phí khi ngủ chung giường với bố mẹ. Resort không có giường phụ. Trẻ 0 đến 3 tuổi được ăn miễn phí thực đơn trẻ em khi ăn cùng bố mẹ.": "Up to 2 adults per room. One child under 4 stays and has breakfast free when sharing the parents' bed. The resort has no extra beds. Children 0 to 3 eat free from the kids' menu when dining with their parents.",
    "Lưu trú tối thiểu": "Minimum stay",
    "Ở tối thiểu 2 đêm vào các dịp 1–4/1, 5–14/2, 30/4–2/5, 1–3/9 và 23–31/12/2027.": "A minimum stay of 2 nights on 1–4 Jan, 5–14 Feb, 30 Apr–2 May, 1–3 Sep and 23–31 Dec 2027.",
    "Tiệc tối bắt buộc": "Compulsory dinners",
    "Đêm Giáng sinh 24/12/2026 và đêm Giao thừa 31/12/2026 có tiệc tối bắt buộc cho khách lưu trú, trẻ 4 đến 11 tuổi tính 50%. Nhắn Dyego Travel để biết giá.": "Christmas Eve (24 Dec 2026) and New Year's Eve (31 Dec 2026) have a compulsory gala dinner for staying guests. Children 4 to 11 pay 50%. Message Dyego Travel for the price.",
    "Hủy và đổi phòng": "Cancellation and changes",
    "Ngày thường: hủy miễn phí trước 7 ngày, trước dưới 7 ngày phí 50%, trong ngày đến phí 100%. Mùa cao: miễn phí trước 10 ngày, dưới 10 ngày phí 50%, dưới 5 ngày phí 100%. Lễ Tết: miễn phí trước 45 ngày, dưới 45 ngày phí 50%, dưới 30 ngày phí 100%. Không đến, về sớm hoặc rút ngắn kỳ nghỉ tính 100%. Dời ngày trong thời hạn trên được tính như hủy phòng.": "Regular season: free up to 7 days before, 50% within 7 days, 100% on the day. High season: free up to 10 days before, 50% within 10 days, 100% within 5 days. Peak holidays: free up to 45 days before, 50% within 45 days, 100% within 30 days. No-shows, early departures and shortened stays are charged 100%. Date changes within these periods count as cancellations.",
    "Xe đưa đón": "Transfers",
    "Có xe Limousine 9 chỗ riêng của resort từ TP.HCM và sân bay Tân Sơn Nhất, đặt trước theo tình trạng xe.": "The resort's private 9-seat limousine runs from Ho Chi Minh City and Tan Son Nhat airport. Book ahead, subject to availability.",
    "38 đến 50 m², 2 người lớn và 1 trẻ em.": "38 to 50 m², 2 adults and 1 child.",
    "39 đến 47 m², view vườn, 2 người lớn và 1 trẻ em.": "39 to 47 m², garden view, 2 adults and 1 child.",
    "39 đến 48 m², view biển, 2 người lớn và 1 trẻ em.": "39 to 48 m², sea view, 2 adults and 1 child.",
    "39 đến 40 m², sát biển, 2 người lớn và 1 trẻ em.": "39 to 40 m², oceanfront, 2 adults and 1 child.",
    "49 đến 50 m², 2 người lớn và 1 trẻ em.": "49 to 50 m², 2 adults and 1 child.",
    "40 đến 44 m², view vườn, 2 người lớn và 1 trẻ em.": "40 to 44 m², garden view, 2 adults and 1 child.",
    "49 m², view biển, 2 người lớn và 1 trẻ em.": "49 m², sea view, 2 adults and 1 child.",
    "44 đến 54 m², sát biển, 2 người lớn và 1 trẻ em.": "44 to 54 m², oceanfront, 2 adults and 1 child.",
    "72 m², 2 người lớn và 1 trẻ em.": "72 m², 2 adults and 1 child.",
    "97 m², 2 người lớn và 1 trẻ em.": "97 m², 2 adults and 1 child.",
    "Giường phụ cho khách từ 12 tuổi (kèm ăn sáng)": "Extra bed, guests 12 and over (with breakfast)",
    "Giường phụ cho trẻ 6 đến dưới 12 tuổi (kèm ăn sáng)": "Extra bed, children 6 to under 12 (with breakfast)",
    "1/1 đến 31/3 và 1/11 đến 27/12/2027, mọi ngày": "1 Jan to 31 Mar and 1 Nov to 27 Dec 2027, every day",
    "Tháng 4 đến 10/2027, Chủ nhật đến thứ 5 (1 đêm · từ 2 đêm)": "April to October 2027, Sunday to Thursday (1 night · 2+ nights)",
    "Tháng 4 đến 10/2027, thứ 6 và thứ 7 (1 đêm · từ 2 đêm)": "April to October 2027, Friday and Saturday (1 night · 2+ nights)",
    "Tết: 30/12/2026 đến 2/1/2027 và 7 đến 13/2/2027 (2 đêm · từ 3 đêm)": "Tet: 30 Dec 2026 to 2 Jan 2027 and 7 to 13 Feb 2027 (2 nights · 3+ nights)",
    "Lễ 16 đến 17/4 và 30/4 đến 2/5/2027 (1 đêm · 2 đêm)": "Holidays 16 to 17 Apr and 30 Apr to 2 May 2027 (1 night · 2 nights)",
    "Lễ 2/9: 2 đến 3/9/2027 (1 đêm · từ 2 đêm)": "2 Sep holiday: 2 to 3 Sep 2027 (1 night · 2+ nights)",
    "Phòng khách sạn 30 m², ban công hướng biển, 1 giường đôi 1m8 hoặc 2 giường đơn 1m2. Tiêu chuẩn 2 người lớn, tối đa 3 người lớn.": "30 m² hotel room with a sea-view balcony, 1 double bed 1.8 m or 2 single beds 1.2 m. For 2 adults, up to 3 adults.",
    "Villa 1 phòng ngủ có hồ bơi riêng, 100 m² gồm hồ bơi, nhìn ra vườn hoặc biển, cách biển 30 đến 70 m. Tiêu chuẩn 2 người lớn.": "1-bedroom villa with a private pool, 100 m² including the pool, garden or sea view, 30 to 70 m from the beach. For 2 adults.",
    "Villa 1 phòng ngủ có hồ bơi riêng, 100 m² gồm hồ bơi, sát biển, cách biển 20 đến 30 m. Tiêu chuẩn 2 người lớn.": "1-bedroom villa with a private pool, 100 m² including the pool, beachfront, 20 to 30 m from the sea. For 2 adults.",
    "Villa 3 phòng ngủ riêng (2 phòng giường đôi, 1 phòng 2 giường đơn), hồ bơi riêng, 200 m², hướng vườn, cách biển 70 đến 100 m. Tiêu chuẩn 6 người lớn, tối đa 8 người lớn.": "Villa with 3 separate bedrooms (2 with a double bed, 1 with 2 single beds), private pool, 200 m², garden view, 70 to 100 m from the beach. For 6 adults, up to 8 adults.",
    "Giường phụ ngày thường": "Extra bed, regular days",
    "Giường phụ tháng 4 đến 10, Chủ nhật đến thứ 5": "Extra bed, April to October, Sunday to Thursday",
    "Giường phụ dịp Tết và lễ 30/4": "Extra bed, Tet and 30 April holidays",
    "Giường phụ dịp lễ 2/9": "Extra bed, 2 September holiday",
    "Trẻ 5 đến 11 tuổi ngày thường": "Children 5 to 11, regular days",
    "Trẻ 5 đến 11 tuổi dịp Tết và lễ 30/4": "Children 5 to 11, Tet and 30 April holidays",
    "Trẻ 5 đến 11 tuổi dịp lễ 2/9": "Children 5 to 11, 2 September holiday",
    "Ăn sáng, VAT và phí phục vụ. Miễn phí wifi, hồ bơi, bãi biển riêng, phòng gym, sân tennis và pickleball (7:00 đến 17:00). Xe đưa đón từ ngã ba Trường Đại học Phan Thiết đến resort và ngược lại. Tặng bánh kem nếu khách có sinh nhật trong kỳ nghỉ.": "Breakfast, VAT and service charge. Free wifi, pool, private beach, gym, tennis and pickleball courts (7:00 to 17:00). Shuttle between the Phan Thiet University junction and the resort. A birthday cake if you celebrate a birthday during your stay.",
    "Phòng tiêu chuẩn 2 người lớn, Family Villa 6 người lớn. Trẻ dưới 5 tuổi ở miễn phí (Family Villa miễn phí 2 trẻ). Người thứ 3 và trẻ từ 12 tuổi phải kê giường phụ. Mỗi phòng tối đa 1 giường phụ, Family Villa tối đa 2.": "Standard rooms are for 2 adults, the Family Villa for 6. Children under 5 stay free (2 children free in the Family Villa). A 3rd person or a child 12 or over needs an extra bed. At most 1 extra bed per room, 2 in the Family Villa.",
    "Giá lễ Tết áp dụng 30/12/2026 đến 2/1/2027, 7 đến 13/2/2027, 16 đến 17/4/2027, 30/4 đến 2/5/2027 và 2 đến 3/9/2027, thay cho giá ngày thường. Dịp Tết Dương lịch và Tết Âm lịch đặt tối thiểu 2 đêm.": "Holiday prices apply on 30 Dec 2026 to 2 Jan 2027, 7 to 13 Feb 2027, 16 to 17 Apr 2027, 30 Apr to 2 May 2027 and 2 to 3 Sep 2027, instead of the regular prices. A minimum of 2 nights at New Year and Lunar New Year.",
    "Người nhận phòng từ 18 tuổi. Không mang thú cưng, không hút thuốc trong phòng.": "The guest checking in must be 18 or over. No pets and no smoking in rooms.",
    "Giá lễ Tết": "Holiday prices",
    "Chủ nhật đến thứ 5": "Sunday to Thursday", "Thứ 6, thứ 7": "Friday, Saturday", "Lễ Tết 31/12/2026 đến 2/1/2027": "New Year holiday, 31 Dec 2026 to 2 Jan 2027",
    "Thêm người": "Extra guests", "Điều kiện": "Conditions", "Phụ thu 200.000đ/người khi vượt số khách tiêu chuẩn.": "200,000đ per person above the standard number of guests.",
    // Tìm phòng, bộ lọc, chọn phòng
    "Ngày nhận phòng": "Check-in date", "Số đêm": "Nights", "Người lớn": "Adults", "Trẻ em": "Children", "Số phòng": "Rooms",
    "Xóa ngày": "Clear date", "Chọn ngày để xem giá theo ngày": "Pick a date to see prices for that day",
    "Tìm theo tên hoặc khu vực": "Search by name or area", "Mọi mức giá": "Any price", "Dưới 1 triệu": "Under 1 million",
    "1 – 3 triệu": "1 – 3 million", "3 – 6 triệu": "3 – 6 million", "Trên 6 triệu": "Over 6 million",
    "Mọi hạng sao": "Any rating", "5 sao": "5-star", "4 sao": "4-star", "3 sao trở xuống": "3-star and below",
    "Giá cao nhất": "Highest price", "Tên A – Z": "Name A – Z",
    "Không có nơi nào hợp bộ lọc. Thử bỏ bớt điều kiện, hoặc nhắn Zalo để Dyego tìm giúp.": "Nothing matches these filters. Try removing some, or message us on Zalo and Dyego will find one for you.",
    "Giá đúng ngày bạn chọn: nhắn Zalo để Dyego báo": "For the price on your dates, message Dyego on Zalo",
    "Nơi này chưa có bảng giá theo ngày trên web. Chọn ngày và số khách, Dyego sẽ báo giá đúng ngày qua Zalo.": "This place has no day-by-day prices on the web yet. Pick your dates and guests and Dyego will send the exact price on Zalo.",
    "Chưa chọn phòng": "No room selected", "Chạm 1 hạng phòng để chọn": "Tap a room type to select it",
    "Gửi yêu cầu": "Send request", "Nhắn Zalo giữ phòng": "Hold on Zalo",
    "Đã chép nội dung giữ phòng. Dán vào khung chat Zalo để gửi.": "Booking details copied. Paste them into the Zalo chat to send.",
    "Mã số thuế:": "Tax code:", "Mã số thuế": "Tax code", "CÔNG TY TNHH THƯƠNG MẠI VÀ DU LỊCH DYEGO TRAVEL": "Dyego Travel Trade and Tourism Company Limited",
    "Tìm theo tên hoặc khu vực, ví dụ Mũi Né": "Search by name or area, e.g. Mui Ne", "Tìm phòng": "Find rooms",
    "Chưa có nơi nào khớp. Nhắn Zalo để Dyego tìm giúp.": "No matches yet. Message us on Zalo and Dyego will find one for you.",
    "Xem phòng và giá": "See rooms and prices",
    "Villa hồ bơi riêng, spa và bãi biển yên tĩnh ở Hàm Tiến.": "Private pool villas, a spa and a quiet beach in Ham Tien.",
    "Resort sát biển Mũi Né, giá đã gồm ăn sáng cho 2 người.": "A beachfront resort in Mui Ne, with breakfast for 2 included.",
    "Resort sát biển Bãi Dài, Cam Ranh, nhiều hồ bơi cho cả gia đình.": "A beachfront resort on Bai Dai, Cam Ranh, with many pools for the whole family.",
    "Villa riêng tư bên vịnh Ninh Vân, Khánh Hòa.": "Private villas on Ninh Van Bay, Khanh Hoa.",
    "Villa hồ bơi riêng bên bãi biển hoang sơ Phú Yên.": "Private pool villas by an unspoilt beach in Phu Yen.",
    "Resort ven biển Quy Nhơn, yên tĩnh và riêng tư.": "A quiet, private seaside resort in Quy Nhon.",
    "Giá từ 3/1/2027 tạm tính theo bảng giá tháng 12/2026, Dyego xác nhận lại qua Zalo.": "Prices from 3 Jan 2027 are estimated from the December 2026 price list. Dyego will confirm on Zalo.",
    "Vé vui chơi": "Theme park tickets",
    "Vé vui chơi theo tỉnh": "Theme park tickets by area",
    "Vé các công viên NovaDreams ở Phan Thiết, Hồ Tràm và Đà Lạt, bán đúng giá công bố. Dyego Travel giữ vé qua Zalo.": "NovaDreams park tickets in Phan Thiet, Ho Tram and Da Lat at the official published price. Dyego Travel holds your tickets via Zalo.",
    "Đặt vé qua Zalo": "Book via Zalo",
    "Ngày đi": "Visit date",
    "Trẻ em, NCT, NKT": "Child, senior, disabled",
    "Thấp điểm": "Low season",
    "Cao điểm, Lễ Tết": "Peak and holidays",
    "Ngày này tính giá Cao điểm và Lễ Tết.": "This date uses the peak and holiday price.",
    "Ngày này tính giá Thấp điểm.": "This date uses the low-season price.",
    "Quy định vé": "Ticket rules",
    "Giờ hoạt động": "Opening hours",
    "Vé công viên NovaDreams Phan Thiết, Hồ Tràm, Đà Lạt theo giá công bố.": "NovaDreams park tickets in Phan Thiet, Ho Tram and Da Lat at published prices.",
    "Phan Thiết": "Phan Thiet",
    "Hồ Tràm": "Ho Tram",
    "Đà Lạt": "Da Lat",
    "Khu vui chơi chủ đề rạp xiếc ngay biển, có vòng quay lớn, mở đến 21:00, hợp đi buổi tối.": "Circus-themed seaside park with a big Ferris wheel, open until 9 pm, great for evenings.",
    "Gửi email qua Gmail": "Email us via Gmail",
    "Tìm phòng": "Search", "Xem giá": "See prices", "Xóa bộ lọc": "Clear filters",
    "Vé máy bay và tour trọn gói": "Flights and package tours",
    "Điền yêu cầu một lần, Dyego Travel báo giá và giữ chỗ cho bạn qua Zalo.": "Fill in your request once and Dyego Travel will quote and hold your booking via Zalo.",
    "Chuyến bay": "Flight",
    "Khứ hồi": "Round trip",
    "Một chiều": "One way",
    "Điểm đi *": "From *",
    "Điểm đến *": "To *",
    "Ngày đi *": "Departure date *",
    "Ngày về *": "Return date *",
    "Người lớn (từ 12 tuổi)": "Adults (12+)",
    "Trẻ em (2 đến 11 tuổi)": "Children (2 to 11)",
    "Em bé (dưới 2 tuổi)": "Infants (under 2)",
    "Hạng ghế": "Cabin class",
    "Hãng bay mong muốn": "Preferred airline",
    "Hành lý ký gửi": "Checked baggage",
    "Giờ bay mong muốn": "Preferred time",
    "Khởi hành từ": "Departing from",
    "Ngày khởi hành *": "Start date *",
    "Số ngày": "Days",
    "Loại tour": "Tour type",
    "Phương tiện": "Transport",
    "Ngân sách mỗi người": "Budget per person",
    "Thông tin liên hệ": "Contact details",
    "Họ và tên *": "Full name *",
    "Số điện thoại hoặc Zalo *": "Phone or Zalo *",
    "Ghi chú, yêu cầu đặc biệt": "Notes and special requests",
    "Gửi yêu cầu qua Zalo": "Send request via Zalo",
    "Nội dung sẽ được chép sẵn, bạn chỉ cần dán vào khung chat Zalo và bấm gửi.": "Your request will be copied for you. Just paste it into the Zalo chat and press send.",
    "Còn 1 bước: dán và gửi trên Zalo": "One more step: paste and send on Zalo",
    "Mở Zalo Dyego Travel": "Open Dyego Travel on Zalo",
    "Chép lại nội dung": "Copy again",
    "Gửi bằng email": "Send by email",
    "Tour": "Tour",
    "Vé máy bay trong nước và quốc tế": "Domestic and international flights",
    "Tour trọn gói theo yêu cầu": "Tailor-made package tours",
    "Bay khắp nơi, đặt vé một lần": "Fly anywhere, book once",
    "Thiết kế hành trình riêng cho bạn": "A journey designed just for you",
    "Dyego Travel đặt vé Vietnam Airlines, Vietjet, Bamboo và các hãng quốc tế, báo giá nhanh qua Zalo.": "Dyego Travel books Vietnam Airlines, Vietjet, Bamboo and international airlines, with quick quotes on Zalo.",
    "Hạ Long, Hội An, Sa Pa, Phú Quốc đến Thái Lan, Singapore, Hàn Quốc. Điền yêu cầu, Dyego Travel lên lịch trình và báo giá.": "From Ha Long, Hoi An, Sa Pa and Phu Quoc to Thailand, Singapore and Korea. Send your request and Dyego Travel plans the itinerary and quotes it.",
    "Hãng bay đối tác": "Partner airlines",
    "Trong nước": "Domestic",
    "Quốc tế": "International",
    "Các hãng khác Dyego hỗ trợ đặt vé": "Other airlines Dyego can book",
    "Gợi ý điểm đến": "Destination ideas",
    "Chạm vào một điểm đến để điền nhanh vào form.": "Tap a destination to fill it into the form.",
    "Nguồn ảnh và giấy phép": "Photo credits and licenses",
    "Cầu Vàng, Đà Nẵng": "Golden Bridge, Da Nang",
    "Tràng An, Ninh Bình": "Trang An, Ninh Binh",
    "Hội An": "Hoi An",
    "Sa Pa": "Sa Pa",
    "Phú Quốc": "Phu Quoc",
    "Nha Trang": "Nha Trang",
    "Mũi Né": "Mui Ne",
    "Nội dung yêu cầu đã được chép. Khi Zalo mở ra, chạm giữ vào ô chat, chọn Dán rồi bấm Gửi.": "Your request has been copied. When Zalo opens, press and hold the chat box, choose Paste, then press Send.",
    "Nội dung yêu cầu đã được chép. Khi Zalo mở ra, chạm giữ vào ô chat, chọn Dán rồi bấm Gửi. Yêu cầu chỉ đến Dyego Travel sau khi bạn bấm Gửi trong Zalo.": "Your request has been copied. When Zalo opens, press and hold the chat box, choose Paste, then press Send. Dyego Travel only receives it after you press Send in Zalo.",
    "Máy chưa cho chép tự động. Bạn bấm Chép lại nội dung, hoặc tự chọn và chép đoạn bên dưới, rồi dán vào Zalo và bấm Gửi.": "Your device did not allow automatic copying. Press Copy again, or select and copy the text below, then paste it into Zalo and press Send.",
    "Đã chép": "Copied",
    "Chưa chép được": "Could not copy",
    "Tiện ích và dịch vụ": "Facilities and services",
    "Tiện ích và dịch vụ trong villa": "Villa facilities and services",
    "Lưu ý khi thuê": "House rules",
    "5 phòng ngủ, phòng nào cũng có toilet riêng, 3 phòng có bồn tắm": "5 bedrooms, each with its own bathroom, 3 with a bathtub",
    "Tiêu chuẩn 10 khách (hoặc 8 người lớn và 5 trẻ em)": "Standard 10 guests (or 8 adults and 5 children)",
    "Máy lạnh trong từng phòng ngủ": "Air conditioning in every bedroom",
    "Phòng khách và bếp hiện đại": "Modern living room and kitchen",
    "Sân thượng rộng cho tiệc BBQ ngoài trời": "Large rooftop for outdoor BBQ",
    "Máy giặt và máy sấy cho khách ở dài ngày": "Washer and dryer for long stays",
    "Đường lớn, ô tô vào tận nơi, chỗ đậu xe rộng cho xe 7 đến 29 chỗ": "Wide road access, parking for 7 to 29 seat vehicles",
    "View nhà lồng lung linh về đêm": "View of glowing greenhouses at night",
    "4 phòng ngủ, 5 phòng vệ sinh khép kín": "4 bedrooms, 5 private bathrooms",
    "Tiêu chuẩn 8 khách, tối đa 10 khách (kê nệm phụ, có phụ phí)": "Standard 8 guests, up to 10 (extra mattress, surcharge applies)",
    "Điều hòa 2 chiều ở tất cả các phòng": "Heating and cooling in every room",
    "Thang máy, tiện cho gia đình có người lớn tuổi": "Elevator, convenient for elderly guests",
    "Bếp đầy đủ: lò nướng, lò vi sóng, máy rửa chén, dụng cụ nấu ăn": "Full kitchen: oven, microwave, dishwasher, cookware",
    "Máy giặt, máy sấy, máy pha cà phê": "Washer, dryer, coffee machine",
    "Sân BBQ ngoài trời với lò nướng than": "Outdoor BBQ yard with charcoal grill",
    "Lò sưởi 3D và bồn tắm cao cấp": "3D fireplace and premium bathtubs",
    "Bãi đỗ xe rộng cho xe 4 đến 50 chỗ": "Parking for 4 to 50 seat vehicles",
    "View nhà lồng đặc trưng Đà Lạt": "Classic Da Lat greenhouse view",
    "Không dùng karaoke hoặc loa kéo": "No karaoke or loudspeakers",
    "Không nhận thú cưng": "No pets",
    "6 phòng ngủ đơn, tiêu chuẩn 10 đến 12 khách. Thêm 1 phòng nội bộ (có phụ thu), tối đa 14 khách": "6 bedrooms for 10 to 12 guests, plus 1 extra room (surcharge), up to 14 guests",
    "Phòng nào cũng có nhà vệ sinh riêng, 5 phòng có bồn tắm": "Every room has its own bathroom, 5 with a bathtub",
    "Phòng khách rộng có smart TV, bếp và bàn ăn đầy đủ dụng cụ, có lò nướng": "Large living room with smart TV, fully equipped kitchen and dining table, oven",
    "Máy giặt và máy sấy cho khách ở nhiều ngày": "Washer and dryer for longer stays",
    "Sân thượng rộng, view nhà lồng quanh villa": "Large rooftop, greenhouse views around the villa",
    "Quản gia hỗ trợ khách 24/7": "Housekeeper on hand 24/7",
    "Bãi đậu xe 4 đến 29 chỗ": "Parking for 4 to 29 seat vehicles",
    "Cách trung tâm 5 phút, gần chợ đêm và quảng trường Lâm Viên": "5 minutes from the centre, near the night market and Lam Vien Square",
    "5 phòng ngủ đơn, toilet riêng từng phòng, phòng tắm có bồn tắm": "5 bedrooms, each with its own bathroom and bathtub",
    "Tiêu chuẩn 10 khách, tối đa 12 khách (kê thêm nệm, phụ thu 500.000đ/người/đêm)": "Standard 10 guests, up to 12 (extra mattress, 500,000 VND per person per night)",
    "Hồ bơi mini riêng ngoài trời": "Private outdoor mini pool",
    "Điều hòa từng phòng": "Air conditioning in every room",
    "Sân vườn BBQ rộng": "Large BBQ garden",
    "Phòng xông hơi": "Sauna",
    "Karaoke và bida": "Karaoke and billiards",
    "Bếp: máy rửa chén, máy pha cà phê, lò vi sóng, lò nướng": "Kitchen: dishwasher, coffee machine, microwave, oven",
    "Máy giặt, máy sấy miễn phí": "Free washer and dryer",
    "Chỗ đậu 5 đến 7 xe": "Parking for 5 to 7 cars",
    "View rừng thông": "Pine forest view",
    "Giá đã gồm ăn sáng hằng ngày tại nhà hàng Natura": "Daily breakfast at Natura restaurant included",
    "Trẻ em dưới 12 tuổi ngủ chung giường với bố mẹ miễn phí, tối đa 2 trẻ mỗi phòng ngủ": "Children under 12 sharing parents' bed stay free, up to 2 per bedroom",
    "Giá đã gồm ăn sáng, thuế và phí dịch vụ": "Breakfast, taxes and service charges included",
    "Có phòng nội bộ cho tài xế, hướng dẫn viên (đăng ký trước)": "Rooms for drivers and guides (book ahead)",
    "Hỗ trợ nhận phòng sớm, trả phòng trễ tùy tình trạng phòng trống": "Early check-in and late check-out subject to availability",
    "Giá đã gồm ăn sáng gọi món": "À la carte breakfast included",
    "Bungalow gỗ hướng hồ bơi rộng": "Wooden bungalows facing a large pool",
    "Gần biển Cà Ná": "Near Ca Na beach",
    "Mỗi phòng miễn phí 1 bé dưới 6 tuổi": "One child under 6 stays free per room",
    "Nguyên căn 5 phòng ngủ": "Whole villa, 5 bedrooms",
    "Nguyên căn 4 phòng ngủ": "Whole villa, 4 bedrooms",
    "Nguyên căn 6 phòng ngủ": "Whole villa, 6 bedrooms",
    // Tên album ảnh thường gặp
    "Nhà hàng": "Restaurant", "Hình Nhà Hàng": "Restaurant", "Phòng hội nghị": "Meeting room", "Hội nghị": "Meetings", "Hội Nghị": "Meetings",
    "Ngoại cảnh": "Exterior", "Tiệc ngoài trời": "Outdoor dining", "Sảnh": "Lobby", "Sảnh Tiệc": "Banquet hall",
    "Buffet sáng": "Breakfast buffet", "Buffet Sáng": "Breakfast buffet", "Hồ bơi": "Swimming pool", "Hồ Bơi": "Swimming pool",
    "Khuôn viên": "Grounds", "Món Ăn": "Dishes", "Ẩm thực": "Cuisine", "Cảnh quang": "Landscape", "Cảnh Quan Resort": "Resort landscape",
    "Hình Lễ Tân": "Reception", "Bãi biển": "Beach", "Khu vui chơi trẻ em": "Kids' play area", "Trà Chiều": "Afternoon tea",
    "Phòng Karaoke": "Karaoke room", "Khu vực chung": "Public areas", "Sân pickleball": "Pickleball court", "Hành lang phòng": "Corridor"
  };
  const RULES = [
    [/^(\d+) ảnh$/, "$1 photos"],
    [/^(\d) sao · (.+)$/, "$1-star · $2"], [/^(\d) sao$/, "$1-star"],
    [/^Giá tham khảo từ (.+)\/đêm$/, "Reference price from $1/night"],
    [/^Từ (.+)\/đêm$/, "From $1/night"], [/^Giá tham khảo từ$/, "Reference price from"], [/^Từ (.+)$/, "From $1"],
    [/^Tham khảo từ$/, "Reference from"],
    [/^← Tất cả (.+)$/, "← All $1s"],
    [/^Còn (\d+) ngày$/, "$1 days left"], [/^Áp dụng đến (.+)$/, "Valid until $1"],
    [/^Xem ảnh (\d+)$/, "View photo $1"],
    [/^Cảm ơn bạn! Dyego Travel sẽ liên hệ lại sớm\. Cần gấp, hãy gọi (.+) hoặc nhắn Zalo\.$/, "Thank you! Dyego Travel will contact you soon. If it is urgent, call $1 or message us on Zalo."],
    [/^(\d+) phòng ngủ$/, "$1 bedrooms"], [/^([\d-]+) khách$/, "$1 guests"],
    [/^Thứ 6, thứ 7: (.+)\/đêm\.$/, "Friday and Saturday: $1/night."],
    [/^\/đêm$/, "/night"], [/^(Resort|Khách sạn|Villa nguyên căn|Villa)( \d sao)?( tại [^.]+)?\.( .*)?$/, null, null, m => {
      const kind = { "Resort": "Resort", "Khách sạn": "Hotel", "Villa nguyên căn": "Private villa", "Villa": "Villa" }[m[1]];
      const fac = { "hồ bơi vô cực": "infinity pool", "hồ bơi": "pool", "spa": "spa", "phòng gym": "gym", "nhà hàng": "restaurant", "quầy bar": "bar", "bãi biển": "beach", "khu vui chơi trẻ em": "kids club", "yoga": "yoga", "sân pickleball": "pickleball court", "sân tennis": "tennis court", "sân golf": "golf course", "lớp nấu ăn": "cooking class", "thể thao dưới nước": "water sports", "phòng hội nghị, tiệc": "meeting and event rooms", "sân vườn": "garden" };
      let out = (m[2] ? m[2].trim().replace(" sao", "-star") + " " + kind.toLowerCase() : kind) + (m[3] ? " in " + m[3].replace(" tại ", "") : "") + ".";
      if (out[0] !== out[0].toUpperCase()) out = out[0].toUpperCase() + out.slice(1);
      let rest = m[4] || "";
      rest = rest.replace(/Có (\d+) hạng phòng, từ (.+?) đến (.+?)\./, "$1 room types, from $2 to $3.").replace(/Hạng phòng: (.+?)\./, "Room type: $1.")
        .replace(/Tiện ích: ([^.]+)\./, (a, b) => "Facilities: " + b.split(/, (?!tiệc)/).map(x => fac[x] || x).join(", ") + ".")
        .replace(/(\d+) phòng ngủ, (\d+) phòng tắm, (\d+) giường, view ([^.]+)\./, (a, p, w, g, v) => p + " bedrooms, " + w + " bathrooms, " + g + " beds, " + (v === "nội khu, sân vườn" ? "garden view" : v === "hồ bơi" ? "pool view" : "inner view") + ".")
        .replace(/Tiêu chuẩn (\d+) người lớn và (\d+) trẻ em\./, "Standard $1 adults and $2 children.");
      if (/Nổi bật:/.test(rest)) rest = rest.replace(/Nổi bật: (.+)\.$/, (a, b) => "Highlights: " + b.split("; ").map(x => EN[x[0].toUpperCase() + x.slice(1)] || x).join("; ") + ".");
      return out + rest;
    }], [/^Tìm thấy (\d+) nơi lưu trú(?: cho “(.+)”)?(, giá theo ngày bạn chọn\.|\.)$/, null, null, m => "Found " + m[1] + " places" + (m[2] ? " for “" + m[2] + "”" : "") + (m[3].length > 1 ? ", priced for your dates." : ".")], [/^Không tìm thấy nơi nào(?: cho “(.+)”)?\. Thử từ khóa khác hoặc nhắn Zalo để Dyego tìm giúp\.$/, null, null, m => "No places found" + (m[1] ? " for “" + m[1] + "”" : "") + ". Try another keyword or message us on Zalo."], [/^Resort yêu cầu ở tối thiểu (\d+) đêm cho ngày này\.$/, "The resort requires a minimum stay of $1 nights for this date."], [/^Tối thiểu (\d+) đêm$/, "Minimum $1 nights"],
    [/^(\d+) đêm$/, "$1 night(s)"], [/^(\d+) người lớn$/, "$1 adult(s)"], [/^(\d+) trẻ em$/, "$1 child(ren)"], [/^(\d+) phòng$/, "$1 room(s)"],
    [/^(\d+) nơi lưu trú$/, "$1 places"], [/^Còn (\d+) nơi khác\. Bấm Tìm phòng để xem tất cả\.$/, "$1 more places. Press Find rooms to see them all."], [/^(Resort|Hotel|Villa)( · (\d) sao)?( · (.+))?$/, null, null, m => m[1] + (m[3] ? " · " + m[3] + "-star" : "") + (m[5] ? " · " + m[5] : "")], [/^Giá đêm (.+)$/, "Night of $1"], [/^Đêm (\d\d\/\d\d): (.+)$/, "Night of $1: $2"], [/^Tạm tính (\d[\d.]*đ)$/, "Estimate $1"], [/^(CN|T[2-7]) (\d\d\/\d\d)$/, null, null, m => ({ CN: "Sun", T2: "Mon", T3: "Tue", T4: "Wed", T5: "Thu", T6: "Fri", T7: "Sat" })[m[1]] + " " + m[2]],
    [/^Tạm tính (\d+) đêm × (\d+) phòng$/, "Estimate: $1 night(s) × $2 room(s)"],
    [/^Cuối tuần này · (.+)$/, null, null, m => "This weekend · " + m[1].replace(/^T(\d)/, (x, k) => ["", "", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][k]).replace(/^CN/, "Sun")],
    [/^Tết Nguyên đán · mùng 1 (.+)$/, "Lunar New Year · day 1, $1"],
    [/^Nhận phòng (\S+) (\S+) · trả phòng (\S+) (\S+) · (\d+) đêm$/, null, null, m => { const w = x => ({ CN: "Sun", T2: "Mon", T3: "Tue", T4: "Wed", T5: "Thu", T6: "Fri", T7: "Sat" })[x] || x; return "Check-in " + w(m[1]) + " " + m[2] + " · check-out " + w(m[3]) + " " + m[4] + " · " + m[5] + " night(s)"; }],
    [/^(Đã chọn|Chưa chọn phòng) · (.+)$/, null, null, m => (m[1] === "Đã chọn" ? "Selected" : "No room selected") + " · " + m[2].replace(/^Nhận phòng (\S+), (\d+) đêm, /, "Check-in $1, $2 night(s), ").replace(/(\d+) người lớn/, "$1 adult(s)").replace(/(\d+) trẻ em/, "$1 child(ren)").replace(/(\d+) phòng$/, "$1 room(s)")],
    [/^(.+) · từ (.+)\/đêm$/, "$1 · from $2/night"], [/^Nguyên căn (\d+) phòng ngủ$/, "Whole villa, $1 bedrooms"],
    [/^(\d+) phòng ngủ(?:, (\d+) phòng tắm)?, (\d+) giường, view (nội khu, sân vườn|hồ bơi|nội khu)\. Tiêu chuẩn (\d+) người lớn và (\d+) trẻ em\.$/, null, null, (m) => `${m[1]} bedrooms${m[2] ? ", " + m[2] + " bathrooms" : ""}, ${m[3]} beds, ${({"nội khu, sân vườn": "internal and garden view", "hồ bơi": "pool view", "nội khu": "internal view"})[m[4]]}. For ${m[5]} adults and ${m[6]} children.`], [/^(.+): (.+)\/người\/đêm$/, null, "$2/person/night"], [/^(.+): miễn phí$/, null, "free"], [/^Giường phụ cho khách từ 12 tuổi \(kèm ăn sáng\): (.+)\/người\/đêm$/, "Extra bed, guests 12 and over (with breakfast): $1/person/night"], [/^Giường phụ cho trẻ 6 đến dưới 12 tuổi \(kèm ăn sáng\): (.+)\/người\/đêm$/, "Extra bed, children 6 to under 12 (with breakfast): $1/person/night"], [/^(.+) \| Dyego Travel$/, null]
  ];
  const tr = s => {
    const k = s.trim(); if (!k) return s;
    let out = EN[k];
    if (out === undefined) for (const [re, rep, tail, fn] of RULES) if (re.test(k)) { out = fn ? fn(k.match(re)) : tail ? (EN[k.replace(re, "$1")] || k.replace(re, "$1")) + ": " + k.replace(re, tail) : rep === null ? (EN[k.replace(re, "$1")] || k.replace(re, "$1")) + " | Dyego Travel" : k.replace(re, rep); break; }
    return out === undefined ? s : s.replace(k, out);
  };

  const ORIG = new WeakMap(), ATTR = ["placeholder", "aria-label", "title"];
  let lang = new URLSearchParams(location.search).get("lang") || localStorage.getItem("lang") || "vi";
  let busy = false, titleVi = document.title;

  const doNode = n => {
    if (n.nodeType === 3) {
      if (!n.nodeValue.trim() || /^(SCRIPT|STYLE)$/.test(n.parentNode && n.parentNode.nodeName)) return;
      if (!ORIG.has(n)) ORIG.set(n, n.nodeValue);
      const vi = ORIG.get(n), want = lang === "en" ? tr(vi) : vi;
      if (n.nodeValue !== want) n.nodeValue = want;
      return;
    }
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(n.nodeName)) return;
    if (n.nodeName === "OPTION" && !n.hasAttribute("value")) n.setAttribute("value", n.textContent);
    const o = ORIG.get(n) || {}; let changed = false;
    ATTR.forEach(a => { if (n.hasAttribute(a)) { if (!(a in o)) { o[a] = n.getAttribute(a); changed = true; } const w = lang === "en" ? tr(o[a]) : o[a]; if (n.getAttribute(a) !== w) n.setAttribute(a, w); } });
    if (changed) ORIG.set(n, o);
    n.childNodes.forEach(doNode);
  };
  const apply = () => {
    busy = true;
    document.documentElement.lang = lang;
    doNode(document.body);
    document.title = lang === "en" ? tr(titleVi) : titleVi;
    document.querySelectorAll(".lang-sw button").forEach(b => b.classList.toggle("on", b.dataset.l === lang));
    busy = false;
  };

  // Nút VI / EN trên thanh menu
  const nav = document.querySelector(".nav");
  if (nav) {
    const sw = document.createElement("div"); sw.className = "lang-sw"; sw.setAttribute("role", "group");
    ["vi", "en"].forEach(l => {
      const b = document.createElement("button"); b.type = "button"; b.dataset.l = l; b.textContent = l.toUpperCase();
      b.setAttribute("aria-label", l === "vi" ? "Tiếng Việt" : "English");
      b.addEventListener("click", () => { lang = l; localStorage.setItem("lang", l); apply(); });
      sw.append(b);
    });
    const burger = document.getElementById("burger");
    burger ? nav.insertBefore(sw, burger) : nav.append(sw);
  }

  // Nội dung thêm sau (thẻ, ảnh, giá) cũng được dịch
  new MutationObserver(ms => {
    if (busy) return; busy = true;
    ms.forEach(m => {
      if (m.type === "characterData") { if (lang === "en" && m.target.nodeValue !== tr(ORIG.get(m.target) || "")) { ORIG.set(m.target, m.target.nodeValue); doNode(m.target); } }
      else m.addedNodes.forEach(doNode);
    });
    busy = false;
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
  new MutationObserver(() => { if (busy) return; if (lang === "en" && document.title !== tr(titleVi)) { busy = true; titleVi = document.title; document.title = tr(titleVi); busy = false; } else if (lang === "vi") titleVi = document.title; })
    .observe(document.querySelector("title") || document.head, { childList: true, characterData: true, subtree: true });

  apply();
})();

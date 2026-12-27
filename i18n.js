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
    [/^Từ (.+)\/đêm$/, "From $1/night"], [/^Từ (.+)$/, "From $1"],
    [/^Tham khảo từ$/, "Reference from"],
    [/^← Tất cả (.+)$/, "← All $1s"],
    [/^Còn (\d+) ngày$/, "$1 days left"], [/^Áp dụng đến (.+)$/, "Valid until $1"],
    [/^Xem ảnh (\d+)$/, "View photo $1"],
    [/^Cảm ơn bạn! Dyego Travel sẽ liên hệ lại sớm\. Cần gấp, hãy gọi (.+) hoặc nhắn Zalo\.$/, "Thank you! Dyego Travel will contact you soon. If it is urgent, call $1 or message us on Zalo."],
    [/^(\d+) phòng ngủ$/, "$1 bedrooms"], [/^([\d-]+) khách$/, "$1 guests"],
    [/^Thứ 6, thứ 7: (.+)\/đêm\.$/, "Friday and Saturday: $1/night."],
    [/^\/đêm$/, "/night"], [/^(.+) \| Dyego Travel$/, null]
  ];
  const tr = s => {
    const k = s.trim(); if (!k) return s;
    let out = EN[k];
    if (out === undefined) for (const [re, rep] of RULES) if (re.test(k)) { out = rep === null ? (EN[k.replace(re, "$1")] || k.replace(re, "$1")) + " | Dyego Travel" : k.replace(re, rep); break; }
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

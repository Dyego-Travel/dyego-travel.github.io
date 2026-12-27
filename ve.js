// Vé vui chơi theo tỉnh. Giá công bố NovaDreams 2026 (đã gồm VAT).
// gia: { thap: [người lớn, trẻ em/NCT/NKT], cao: [...] }  ("cao" = Cao điểm & Lễ Tết)
const TH = id => "https://drive.google.com/thumbnail?id=" + id + "&sz=w1280";
const VE = [
  { tinh: "Phan Thiết", noi: "NovaWorld Phan Thiết", khu: [
    { ten: "Wonderland Water Park", mota: "Công viên nước với hồ tạo sóng, sông lười và nhiều đường trượt cho cả nhà.", anh: TH("1hOfyYu1PVZckam-HHmCJ8YURbxwqAvuO"), gia: { thap: [315000, 235000], cao: [370000, 280000] } },
    { ten: "Safari Café", mota: "Cà phê giữa vườn thú, cho thú ăn và đi xe kéo tham quan.", anh: TH("17R_cvgBh-kwLM1aKToQCz-khFZGtJWJr"), gia: { thap: [135000, 100000], cao: [160000, 120000] } },
    { ten: "Dino Park", mota: "Công viên khủng long mô phỏng như thật, các bé rất thích.", anh: TH("1JtgMsUJ04quLEoWoS4BlHWBXTu_OFE9k"), gia: { thap: [105000, 80000], cao: [125000, 95000] } },
    { ten: "Circus Land (Wonderland Park)", mota: "Khu vui chơi chủ đề rạp xiếc ngay biển, có vòng quay lớn, mở đến 21:00, hợp đi buổi tối.", anh: "https://novadreams.com.vn/storage/upload/media/viber-image-2026-01-08-11-15-41-801.jpg", gia: { thap: [105000, 80000], cao: [125000, 95000] } },
    { ten: "Wonder Hill", mota: "Đồi ngắm biển với đường đi bộ vòng xoắn và nhiều góc chụp ảnh.", anh: TH("1dh4cYYqPmUlggUiBL5rvpiVQGOTD6bi8"), gia: { thap: [105000, 80000], cao: [125000, 95000] } },
    { ten: "Combo 1: 2 công viên khô bất kỳ", mota: "Chọn 2 trong Safari Café, Dino Park, Circus Land, Wonder Hill.", combo: [TH("1JtgMsUJ04quLEoWoS4BlHWBXTu_OFE9k"), TH("1dh4cYYqPmUlggUiBL5rvpiVQGOTD6bi8")], tag: "2 công viên", gia: { thap: [195000, 145000], cao: [230000, 175000] } },
    { ten: "Combo 2: Wonderland Water Park và 1 công viên khô", mota: "Công viên nước cộng 1 công viên khô bất kỳ.", combo: [TH("1hOfyYu1PVZckam-HHmCJ8YURbxwqAvuO"), "https://novadreams.com.vn/storage/upload/media/viber-image-2026-01-08-11-15-41-801.jpg"], tag: "Nước + khô", gia: { thap: [390000, 295000], cao: [460000, 345000] } }
  ] },
  { tinh: "Hồ Tràm", noi: "NovaWorld Hồ Tràm", khu: [
    { ten: "Tropicana Park", mota: "Công viên ven biển Hồ Tràm với khu trò chơi nước, trò chơi ngoài trời và khu ăn uống.", anh: "https://novadreams-cms.3forcom.com/storage/upload/media/4-3-2.png", gia: { thap: [170000, 130000], cao: [200000, 150000] } },
    { ten: "Wonder Museum", mota: "Bảo tàng nghệ thuật tương tác, chụp ảnh vui cho cả nhà.", anh: TH("1Rr772LsY_70oF83cIXQDUeKb-V4uH6sv"), gia: { thap: [90000, 70000], cao: [105000, 80000] } },
    { ten: "Combo 3: Wonder Museum và Tropicana Park", mota: "Vào cả 2 công viên ở Hồ Tràm.", combo: [TH("1Rr772LsY_70oF83cIXQDUeKb-V4uH6sv"), "https://novadreams-cms.3forcom.com/storage/upload/media/4-3-2.png"], tag: "2 công viên", gia: { thap: [225000, 170000], cao: [265000, 200000] } }
  ] },
  { tinh: "Đà Lạt", noi: "NovaWorld Đà Lạt (Cầu Đất)", khu: [
    { ten: "Royal Garden (Euro Garden cũ)", mota: "Vườn hoa phong cách châu Âu giữa đồi chè Cầu Đất.", anh: "https://novadreams.com.vn/storage/upload/media/viber-image-2026-01-08-15-05-33-315.jpg", gia: { thap: [70000, 55000], cao: [85000, 65000] } }
  ] }
];
// Lễ Tết 2026 tính giá cao điểm
const LE = [["2026-01-01","2026-01-01"],["2026-02-16","2026-02-21"],["2026-04-26","2026-04-27"],["2026-04-30","2026-05-03"],["2026-09-01","2026-09-02"],["2026-12-31","2026-12-31"]];
(function () {
  const vnd = n => n.toLocaleString("vi-VN") + "đ";
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const tabs = document.getElementById("veTinh"), list = document.getElementById("veList"), dIn = document.getElementById("veNgay");
  const q = new URLSearchParams(location.search);
  let cur = Math.max(0, VE.findIndex(v => v.tinh === q.get("tinh")));
  dIn.value = q.get("ngay") || iso(new Date()); dIn.min = iso(new Date());
  const mua = s => { const m = +s.slice(5, 7); return (m >= 6 && m <= 8) || LE.some(([a, b]) => s >= a && s <= b) ? "cao" : "thap"; };
  function draw() {
    tabs.innerHTML = ""; list.innerHTML = "";
    VE.forEach((v, i) => { const b = el("button", "chip" + (i === cur ? " on" : ""), v.tinh); b.type = "button"; b.onclick = () => { cur = i; draw(); }; tabs.append(b); });
    const v = VE[cur], day = dIn.value, ss = mua(day);
    const lb = document.getElementById("veMua");
    lb.textContent = (ss === "cao" ? "Ngày này tính giá Cao điểm và Lễ Tết" : "Ngày này tính giá Thấp điểm") + (day > "2026-12-31" ? ". Đang dùng bảng giá 2026, Dyego xác nhận lại giá khi đặt." : ".");
    list.append(el("h2", "ve-h", v.noi));
    const g = el("div", "resorts");
    v.khu.forEach(k => {
      const a = el("div", "card ve-card");
      const im = el("div", "img");
      if (k.combo) {
        im.classList.add("ve-combo");
        k.combo.forEach(u => { const h = el("i"); h.style.backgroundImage = "url('" + u + "')"; im.append(h); });
        im.append(el("b", "ve-plus", "+"), el("span", "ve-tag", "COMBO · " + k.tag));
      } else if (k.anh) im.style.backgroundImage = "url('" + k.anh + "')";
      else im.classList.add("ve-noimg"), im.append(el("span", "ve-ph", k.ten));
      const b = el("div", "body");
      b.append(el("div", "place", v.noi), el("h3", "", k.ten), el("p", "", k.mota));
      const t = el("table", "ve-gia");
      t.innerHTML = "<tr><th></th><th>Người lớn</th><th>Trẻ em, NCT, NKT</th></tr>";
      [["thap", "Thấp điểm"], ["cao", "Cao điểm, Lễ Tết"]].forEach(([key, name]) => {
        const tr = el("tr", key === ss ? "now" : ""); tr.append(el("td", "", name), el("td", "", vnd(k.gia[key][0])), el("td", "", vnd(k.gia[key][1]))); t.append(tr);
      });
      const z = el("a", "btn btn-main ve-zalo", "Đặt vé qua Zalo"); z.href = "#"; z.target = "_blank"; z.rel = "noopener";
      z.addEventListener("click", e => {
        const msg = "Chào Dyego Travel, mình muốn đặt vé " + k.ten + " (" + v.noi + ") ngày " + day.split("-").reverse().join("/") + ". Giá công bố: người lớn " + vnd(k.gia[ss][0]) + ", trẻ em " + vnd(k.gia[ss][1]) + ".";
        try { navigator.clipboard.writeText(msg); } catch (_) {}
        z.href = document.querySelector("[data-link=zalo]").href;
      });
      b.append(t, z); a.append(im, b); g.append(a);
    });
    list.append(g);
  }
  dIn.addEventListener("change", draw);
  draw();
})();

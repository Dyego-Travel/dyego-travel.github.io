/* Khung tìm phòng trên trang chủ: tìm chung resort, hotel và villa. */
(() => {
  const box = document.getElementById("homeFind"); if (!box || typeof DP === "undefined") return;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const vnd = n => Number(n).toLocaleString("vi-VN") + "đ";
  const fold = t => (t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();
  const TEN = { resort: "Resort", hotel: "Hotel", villa: "Villa" };
  DP.bar(box);
  const row = el("div", "dp-filter");
  let kind = "all", all = [];
  const tabs = el("div", "dp-chips");
  [["all", "Tất cả"], ["resort", "Resort"], ["hotel", "Hotel"], ["villa", "Villa"]].forEach(([v, t]) => {
    const b = el("button", "chip sm" + (v === kind ? " on" : ""), t); b.type = "button";
    b.addEventListener("click", () => { kind = v; tabs.querySelectorAll(".chip").forEach(x => x.classList.toggle("on", x === b)); show(); });
    tabs.append(b);
  });
  const s = el("input", "dp-search"); s.type = "search"; s.placeholder = "Tìm theo tên hoặc khu vực, ví dụ Mũi Né"; s.setAttribute("aria-label", "Tìm theo tên hoặc khu vực");
  const go = el("button", "btn btn-main dp-go", "Tìm phòng"); go.type = "button";
  row.append(tabs, s, go);
  const res = el("div", "dp-res"); res.hidden = true;
  box.append(row, res);
  const match = () => { const q = fold(s.value.trim()); return all.filter(d => (kind === "all" || d.loai === kind) && (!q || fold(d.ten + " " + d.khuVuc + " " + (d.diaChi || "")).includes(q))); };
  const show = () => {
    res.replaceChildren();
    if (!s.value.trim()) { res.hidden = true; return; }
    const m = match(); res.hidden = false;
    if (!m.length) { res.append(el("p", "dp-none", "Chưa có nơi nào khớp. Nhắn Zalo để Dyego tìm giúp.")); return; }
    m.slice(0, 8).forEach(d => {
      const a = el("a", "dp-hit"); a.href = "chi-tiet.html?l=" + d.loai + "&p=" + encodeURIComponent(d.id) + DP.qs();
      const t = el("span", "t"); t.append(el("b", "", d.ten), el("small", "", [TEN[d.loai], d.sao ? d.sao + " sao" : "", d.khuVuc].filter(Boolean).join(" · ")));
      const g = typeof GM !== "undefined" && GM[d.loai + "/" + d.id];
      const sy = g && DP.st.d ? g.phong.map(r => DP.stay(g, r[1])).filter(x => x && !x.ask).sort((x, y) => x.total - y.total)[0] : null;
      a.append(t, el("span", "p", sy ? (DP.st.n > 1 || DP.st.r > 1 ? "Tạm tính " + vnd(sy.total) : "Đêm " + DP.dm(sy.nights[0].t) + ": " + vnd(sy.total)) : d.giaUuDai ? (d.thamKhao ? "Tham khảo từ " : "Từ ") + vnd(d.giaUuDai) : "Liên hệ"));
      res.append(a);
    });
    if (m.length > 8) res.append(el("p", "dp-more", "Còn " + (m.length - 8) + " nơi khác. Bấm Tìm phòng để xem tất cả."));
  };
  s.addEventListener("input", show);
  s.addEventListener("keydown", e => { if (e.key === "Enter") go.click(); });
  go.addEventListener("click", () => {
    const m = match();
    const cnt = k => m.filter(d => d.loai === k).length;
    const page = kind !== "all" ? kind : ["resort", "hotel", "villa"].sort((a, b) => cnt(b) - cnt(a))[0];
    location.href = page + ".html?q=" + encodeURIComponent(s.value.trim()) + DP.qs() + "#danh-sach";
  });
  DP.on(show);
  Promise.all(["resort", "hotel", "villa"].map(k => fetch(k + ".js?v=20261231m").then(r => r.text()).then(t => (new Function(t + ";return DEALS;"))().map(d => ({ ...d, loai: k }))).catch(() => [])))
    .then(l => { all = l.flat().filter(d => d && d.id); show(); featured(); });
  // Resort nổi bật ở trang chủ, bấm vào là mở trang riêng
  const FEAT = [
    ["centara-mui-ne", ""],
    ["radisson-blu-cam-ranh", "Phòng nhìn ra biển Cam Ranh, có biệt thự 1 và 2 phòng ngủ kèm hồ bơi."],
    ["marriott-nha-trang", "Nằm trên đảo Hòn Tre, có phòng hướng vườn, hướng biển và villa 2 đến 4 phòng ngủ."],
    ["wyndham-grand-phu-quoc", "Phòng hướng vườn, hồ bơi hoặc biển, có villa 2 và 3 phòng ngủ cho gia đình."],
    ["melia-ho-tram", "Phòng hướng biển và villa hồ bơi riêng từ 1 đến 4 phòng ngủ ở Hồ Tràm."],
    ["movenpick-resort-phan-thiet", ""],
    ["novotel-phu-quoc", "Phòng hướng hồ bơi hoặc hướng biển, có bungalow riêng ở Phú Quốc."],
    ["holiday-inn-ho-tram", "Phòng hướng rừng hoặc hướng biển, có suite gia đình giường tầng cho bé."],
    ["movenpick-resort-cam-ranh", "Tất cả phòng hướng biển, có villa hồ bơi riêng từ 1 đến 3 phòng ngủ."],
    ["the-anam-mui-ne", "Resort sát biển Mũi Né, giá đã gồm ăn sáng cho 2 người."],
    ["anantara-mui-ne", "Villa hồ bơi riêng, spa và bãi biển yên tĩnh ở Hàm Tiến."],
    ["ke-ga-bay-resort-spa", ""]
  ];
  const PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
  function featured() {
    const box = document.getElementById("featured"); if (!box) return;
    FEAT.forEach(([id, line]) => {
      const d = all.find(x => x.loai === "resort" && x.id === id); if (!d) return;
      const a = el("a", "card"); a.href = "chi-tiet.html?l=resort&p=" + encodeURIComponent(id);
      const im = el("div", "img"); if (d.anh) im.style.backgroundImage = `url("${encodeURI(d.anh)}"), linear-gradient(135deg,#29b6d8,#0a5c96)`;
      if (d.sao) im.append(el("span", "stars", "★".repeat(Math.min(5, d.sao))));
      const b = el("div", "body");
      const pl = el("span", "place"); pl.innerHTML = PIN; pl.append(d.khuVuc || ""); b.append(pl);
      b.append(el("h3", "", d.ten));
      const txt = line || d.ghiChu || (d.uuDai || []).join(", "); if (txt) b.append(el("p", "", txt));
      if (d.giaUuDai) { const pr = el("p", "fprice"); pr.append(el("small", "", d.thamKhao ? "Giá tham khảo từ " : "Từ "), el("b", "", vnd(d.giaUuDai)), el("small", "", d.donVi || "/đêm")); b.append(pr); }
      const m = el("span", "more", "Xem phòng và giá "); m.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'); b.append(m);
      a.append(im, b); box.append(a);
    });
  }
})();

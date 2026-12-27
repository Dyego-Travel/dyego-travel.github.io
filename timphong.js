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
      a.append(t, el("span", "p", d.giaUuDai ? "Từ " + vnd(d.giaUuDai) : "Liên hệ"));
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
  Promise.all(["resort", "hotel", "villa"].map(k => fetch(k + ".js?v=20261227w").then(r => r.text()).then(t => (new Function(t + ";return DEALS;"))().map(d => ({ ...d, loai: k }))).catch(() => [])))
    .then(l => { all = l.flat().filter(d => d && d.id); show(); });
})();

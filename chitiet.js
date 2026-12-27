/* Trang chi tiết của từng resort, hotel, villa. Không cần sửa file này.
   Dữ liệu: danh sách ở resort.js / hotel.js / villa.js, hạng phòng và ảnh ở data/<loại>-ct.js */
(() => {
  const q = new URLSearchParams(location.search);
  const loai = ["resort", "hotel", "villa"].includes(q.get("l")) ? q.get("l") : "resort";
  const slug = q.get("p") || "";
  const TEN = { resort: "Resort", hotel: "Hotel", villa: "Villa" };
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const vnd = n => Number(n).toLocaleString("vi-VN") + "đ";
  const thumb = (id, w) => `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${w}`;
  const pic = (a, w) => /^https?:/.test(a) ? a : thumb(a, w);
  const load = src => new Promise(ok => { const s = document.createElement("script"); s.src = src; s.onload = s.onerror = ok; document.body.append(s); });

  document.querySelectorAll('.menu a[href="' + loai + '.html"]').forEach(a => a.setAttribute("aria-current", "page"));
  $("ctBack").href = loai + ".html";
  $("ctBack").textContent = "← Tất cả " + TEN[loai];

  Promise.all([load(loai + ".js?v=20261226j"), load("data/" + loai + "-ct.js?v=20261226j")]).then(() => {
    const list = typeof DEALS === "undefined" ? [] : DEALS;
    const ct = typeof CT === "undefined" ? {} : CT;
    const d = list.find(x => x.id === slug);
    if (!d) { $("ctName").textContent = "Không tìm thấy nơi lưu trú"; $("ctLine").textContent = "Nhắn Dyego Travel để được tư vấn nơi phù hợp."; return; }
    const x = ct[slug] || {};
    document.title = d.ten + " | Dyego Travel";
    $("ctName").textContent = d.ten;
    $("ctLine").textContent = [d.sao ? d.sao + " sao" : "", d.khuVuc].filter(Boolean).join(" · ") || TEN[loai];

    // Ảnh đầu trang tự đổi
    const photos = (x.anh || []).slice();
    if (d.anh && !photos.some(p => d.anh.includes(p))) photos.unshift(d.anh);
    const top = [d.anh || photos[0], ...photos.filter(p => !(d.anh || "").includes(p))].filter(Boolean).slice(0, 6);
    const slides = top.map((p, i) => { const e = el("i", i ? "" : "on"); e.style.backgroundImage = `url("${pic(p, 1920)}")`; return e; });
    $("ctSlides").append(...slides);
    if (slides.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let n = 0; setInterval(() => { slides[n].classList.remove("on"); n = (n + 1) % slides.length; slides[n].classList.add("on"); }, 3000);
    }

    // Thông tin
    const info = $("ctInfo");
    if (d.diaChi) info.append(el("p", "addr", d.diaChi));
    if (d.uuDai && d.uuDai.length) { const ul = el("ul", "perks"); d.uuDai.forEach(t => ul.append(el("li", "", t))); info.append(ul); }
    if (d.ghiChu) info.append(el("p", "note", d.ghiChu));

    // Hạng phòng
    const rooms = x.phong || [];
    const box = $("ctRooms");
    if (rooms.length) {
      rooms.forEach(([name, price]) => {
        const r = el("div", "ct-room");
        r.append(el("span", "rn", name));
        const p = el("span", "rp");
        if (price) { p.append(el("small", "", "Từ ")); p.append(el("b", "", vnd(price))); p.append(el("small", "", d.donVi || "/đêm")); }
        else p.append(el("b", "ask", "Liên hệ"));
        r.append(p); box.append(r);
      });
    } else {
      const r = el("div", "ct-room");
      r.append(el("span", "rn", "Giá từng hạng phòng"));
      const p = el("span", "rp"); p.append(el("b", "ask", "Liên hệ")); r.append(p); box.append(r);
    }
    const from = d.giaUuDai || Math.min(...rooms.map(r => r[1]).filter(Boolean));
    $("ctFrom").textContent = isFinite(from) && from ? "Từ " + vnd(from) + (d.donVi || "/đêm") : "Liên hệ để nhận giá tốt nhất";
    $("ctBook").href = "./?loai=" + loai + "&resort=" + encodeURIComponent(d.ten + (d.khuVuc ? " (" + d.khuVuc + ")" : "")) + "#lien-he";

    // Thư viện ảnh
    const gal = $("ctGal");
    const startGallery = () => {
    if (!photos.length) { $("ctGalH").hidden = true; gal.hidden = true; return; }
    // Hiện dần ảnh khi cuộn xuống, mỗi lần 24 ảnh
    let shown = 0;
    const more = () => {
      photos.slice(shown, shown + 24).forEach((p, j) => {
        const i = shown + j;
        const b = el("button", "ct-ph"); b.type = "button"; b.setAttribute("aria-label", "Xem ảnh " + (i + 1));
        const im = el("img"); im.loading = "lazy"; im.alt = d.ten; im.src = pic(p, 600);
        im.onerror = () => b.remove();
        b.append(im); b.addEventListener("click", () => open(i)); gal.append(b);
      });
      shown = Math.min(shown + 24, photos.length);
      if (shown >= photos.length) io.disconnect();
    };
    const end = el("div", "ct-end"); gal.after(end);
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) more(); }, { rootMargin: "600px" });
    $("ctGalN").textContent = photos.length > 1 ? photos.length + " ảnh" : "";
    more(); io.observe(end);
    };
    // Toàn bộ album ảnh của nơi này (đã lược ảnh trùng)
    fetch("data/anh/" + loai + "-" + encodeURIComponent(slug) + ".json?v=20261227a")
      .then(r => r.ok ? r.json() : [])
      .then(a => a.forEach(id => { if (!photos.includes(id)) photos.push(id); }))
      .catch(() => {})
      .finally(startGallery);

    // Xem ảnh lớn
    let cur = 0;
    const lb = $("lb"), lbI = $("lbI");
    const show = i => { cur = (i + photos.length) % photos.length; lbI.src = pic(photos[cur], 1600); };
    const open = i => { show(i); lb.hidden = false; document.body.style.overflow = "hidden"; };
    const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
    $("lbX").addEventListener("click", close);
    $("lbP").addEventListener("click", () => show(cur - 1));
    $("lbN").addEventListener("click", () => show(cur + 1));
    lb.addEventListener("click", e => { if (e.target === lb) close(); });
    addEventListener("keydown", e => { if (lb.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); });
  });
})();

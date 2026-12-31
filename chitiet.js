/* Trang chi tiết của từng resort, hotel, villa. Không cần sửa file này.
   Dữ liệu: danh sách ở resort.js / hotel.js / villa.js, hạng phòng và ảnh ở data/<loại>-ct.js */
(() => {
  const q = new URLSearchParams(location.search);
  // Nơi đã chuyển giữa mục Resort và mục Hotel: đường dẫn cũ vẫn mở đúng trang
  const SANG_HOTEL = ["mandala-cham-bay-mui-ne", "star-city-bayfront-nha-trang", "citadines-bayfront-nha-trang", "mandala-tuy-hoa", "sandals-everyday-phu-yen", "malibu-vung-tau", "the-malibu-hotel-vung-tau", "vipol-mui-ne", "emerald-bay-hotel-nha-trang", "emerald-bay-nha-trang", "seashells-phu-quoc", "tui-blue-tuy-hoa"];
  const SANG_RESORT = ["lcv-mui-ne", "de-tuva-mui-ne", "vinpearl-melia-cam-ranh", "terracotta-da-lat", "worldhotels-long-beach-phu-quoc", "sai-gon-ninh-chu-hotel-resort", "shilla-monogram-da-nang", "seaside-quy-nhon", "casa-quy-nhon", "maia-quy-nhon", "marriott-nha-trang", "legacy-mekong-can-tho"];
  const loai = SANG_HOTEL.includes(q.get("p")) ? "hotel" : SANG_RESORT.includes(q.get("p")) ? "resort" : ["resort", "hotel", "villa"].includes(q.get("l")) ? q.get("l") : "resort";
  // Đường dẫn cũ của nơi đã gộp vào mục khác
  const GOP = { "cesar-mui-ne": "3b-maison", "hon-rom-1": "hon-rom-central-beach-resort", "azerai-ke-ga-bay": "ke-ga-bay-resort-spa", "premier-vung-tau": "premier-pearl-hotel-vung-tau", "terracotta-da-lat": "terracotta-resort-da-lat", "emerald-bay-hotel-nha-trang": "emerald-bay-nha-trang", "fusion-vung-tau": "fusion-suites-vung-tau", "malibu-vung-tau": "the-malibu-hotel-vung-tau" };
  const slug = GOP[q.get("p")] || q.get("p") || "";
  const TEN = { resort: "Resort", hotel: "Hotel", villa: "Villa" };
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const vnd = n => Number(n).toLocaleString("vi-VN") + "đ";
  const thumb = (id, w) => `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${w}`;
  const bk = (a, w) => { const [, id, k] = a.split(":"); return "https://cf.bstatic.com/xdata/images/hotel/" + (w <= 600 ? "max500" : "max1280x900") + "/" + id + ".jpg?k=" + k + "&o="; };
  const pic = (a, w) => /^https?:/.test(a) ? a : a.startsWith("bk:") ? bk(a, w) : thumb(a, w);
  const load = src => new Promise(ok => { const s = document.createElement("script"); s.src = src; s.onload = s.onerror = ok; document.body.append(s); });

  document.querySelectorAll('.menu a[href="' + loai + '.html"]').forEach(a => a.setAttribute("aria-current", "page"));
  $("ctBack").href = loai + ".html";
  $("ctBack").textContent = "← Tất cả " + TEN[loai];

  Promise.all([load(loai + ".js?v=20261231m"), load("data/" + loai + "-ct.js?v=20261231m")]).then(() => {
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
    if (d.moTa) info.append(el("p", "ct-gt", d.moTa));

    // Hạng phòng, chọn ngày và chọn phòng
    const rooms = x.phong || [];
    const roomRows = []; let chosen = null;
    const gm = typeof GM !== "undefined" && GM[loai + "/" + slug];
    const label = () => d.ten + (d.khuVuc ? " (" + d.khuVuc + ")" : "");
    const paint = () => {
      const has = typeof DP !== "undefined" && DP.st.d;
      roomRows.forEach(o => {
        const on = chosen === o; o.r.classList.toggle("on", on); o.r.setAttribute("aria-checked", on ? "true" : "false");
        const sy = has && gm && o.mua ? DP.stay(gm, o.mua) : null;
        o.sum.hidden = !sy; o.sum.replaceChildren();
        if (o.ul) o.ul.querySelectorAll("li").forEach((li, i) => li.classList.toggle("now", !!sy && sy.nights.some(n => n.i === i)));
        if (sy && sy.ask) {
          o.sum.append(el("small", "dp-est", "Hạng phòng này chưa có giá cho ngày bạn chọn. Dyego báo giá qua Zalo."));
          o.total = 0;
        } else if (sy) {
          o.sum.append(el("span", "", "Tạm tính " + DP.st.n + " đêm × " + DP.st.r + " phòng"), el("b", "", vnd(sy.total)));
          // Giá từng đêm
          const ul = el("ul", "dp-nights");
          sy.nights.forEach(n => { const li = el("li"); li.append(el("span", "", DP.THU[n.t.getDay()] + " " + DP.dm(n.t)), el("b", "", vnd(n.p))); ul.append(li); });
          o.sum.append(ul);
          if (sy.est && gm.ghi) o.sum.append(el("small", "dp-est", gm.ghi));
          if (sy.need) o.sum.append(el("small", "dp-est", "Resort yêu cầu ở tối thiểu " + sy.need + " đêm cho ngày này."));
          o.total = sy.total;
        } else o.total = 0;
      });
      const bar = $("dpSel"); bar.hidden = !roomRows.length;
      $("dpSelK").textContent = chosen ? "Đã chọn · " + DP.summary() : "Chưa chọn phòng · " + DP.summary();
      $("dpSelR").textContent = chosen ? chosen.name + (chosen.total ? " · " + vnd(chosen.total) : chosen.price ? " · từ " + vnd(chosen.price) + "/đêm" : "") : "Chạm 1 hạng phòng để chọn";
      $("dpSelForm").href = "./?loai=" + loai + "&resort=" + encodeURIComponent(label()) + (chosen ? "&phong=" + encodeURIComponent(chosen.name) : "") + "&ngay=" + encodeURIComponent(DP.summary()) + "#lien-he";
      $("ctBook").href = $("dpSelForm").href;
    };
    const message = () => "Chào Dyego Travel, tôi muốn giữ phòng: " + label() + (chosen ? ", hạng " + chosen.name : "") + ". " + DP.summary() + "." + (chosen && chosen.total ? " Tạm tính " + vnd(chosen.total) + "." : "");
    $("dpSelZalo").addEventListener("click", async () => {
      const m = message(); let ok = false;
      try { await navigator.clipboard.writeText(m); ok = true; } catch (e) {}
      const t = $("dpToast"); t.textContent = ok ? "Đã chép nội dung giữ phòng. Dán vào khung chat Zalo để gửi." : m; t.hidden = false;
      setTimeout(() => { t.hidden = true; }, 6000);
      window.open(links.zalo, "_blank", "noopener");
    });
    if (typeof DP !== "undefined") { DP.bar($("ctDp"), { compact: true, go: { label: "Xem giá", fn: () => { const r = document.querySelector(".ct-room"); if (r) r.scrollIntoView({ behavior: "smooth", block: "center" }); } } }); DP.on(paint); }
    if (!gm) $("ctDp").append(el("p", "dp-note", "Nơi này chưa có bảng giá theo ngày trên web. Chọn ngày và số khách, Dyego sẽ báo giá đúng ngày qua Zalo."));
    const box = $("ctRooms");
    if (rooms.length) {
      rooms.forEach(([name, price, mua]) => {
        const r = el("div", "ct-room pick");
        r.tabIndex = 0; r.setAttribute("role", "radio"); r.setAttribute("aria-checked", "false"); r.dataset.name = name;
        const dot = el("span", "dot"); r.append(dot);
        const rn = el("span", "rn", name);
        if (x.mota && x.mota[name]) rn.append(el("small", "rd", x.mota[name]));
        // Giá theo mùa (khi có bảng giá đối tác theo mùa)
        let ul = null;
        if (mua && x.mua) { ul = el("ul", "ct-mua"); mua.forEach((v, i) => { const li = el("li"); li.append(el("span", "", x.mua[i]), el("b", "", v ? [].concat(v).map(vnd).join(" · ") : "Liên hệ")); ul.append(li); }); }
        r.append(rn);
        const p = el("span", "rp");
        if (price) { p.append(el("small", "", d.thamKhao ? "Tham khảo từ " : "Từ ")); p.append(el("b", "", vnd(price))); p.append(el("small", "", d.donVi || "/đêm")); }
        else p.append(el("b", "ask", "Liên hệ"));
        const sum = el("div", "dp-sum"); sum.hidden = true;
        r.append(p); if (ul) r.append(ul); r.append(sum); box.append(r);
        roomRows.push({ r, name, price, mua, p, ul, sum });
        const choose = () => { chosen = chosen && chosen.name === name ? null : roomRows.find(o => o.name === name); paint(); };
        r.addEventListener("click", e => { if (!e.target.closest("a")) choose(); });
        r.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(); } });
      });
    } else {
      const r = el("div", "ct-room");
      r.append(el("span", "rn", "Giá từng hạng phòng"));
      const p = el("span", "rp"); p.append(el("b", "ask", "Liên hệ")); r.append(p); box.append(r);
    }
    paint();
    // Giá tham khảo, cho nơi chưa có bảng giá của những ngày này
    const gw = typeof GW !== "undefined" ? GW[loai + "/" + slug] : null;
    if (gw) {
      const w = $("ctWeb"); w.hidden = false;
      w.append(el("h3", "ct-h3", "Giá tham khảo theo ngày"));
      const sc = el("div", "ct-web-s"), t = el("table"), h = el("tr"); h.append(el("th", "", "Hạng phòng"));
      gw.ng.forEach(n => h.append(el("th", "", n))); const th = el("thead"); th.append(h); t.append(th);
      const tb = el("tbody");
      gw.r.forEach(([name, bua, ...ps]) => {
        const tr = el("tr"), n = el("th", "", name); if (bua) n.append(el("small", "", bua)); tr.append(n);
        ps.forEach(p => tr.append(el("td", p ? "" : "no", p ? vnd(p) : "Không thấy giá"))); tb.append(tr);
      });
      t.append(tb); sc.append(t); w.append(sc);
      w.append(el("p", "ct-note", "Giá 1 phòng 1 đêm cho 2 người lớn, đã gồm thuế phí, cập nhật ngày " + gw.xem + "."));
      w.append(el("p", "ct-note", gw.ghi || "Giá có thể đổi, Dyego báo lại giá chính xác qua Zalo."));
    }
    // Tiện ích, dịch vụ khách được dùng và lưu ý của nơi lưu trú
    if (x.ti) {
      const w = $("ctTi"); w.hidden = false;
      if (loai === "villa") w.querySelector("h2").textContent = "Tiện ích và dịch vụ trong villa";
      const ul = el("ul", "ct-tl"); (x.ti.co || []).forEach(t => ul.append(el("li", "", t))); w.append(ul);
      if (x.ti.quanh && x.ti.quanh.length) { w.append(el("h3", "ct-h3", "Xung quanh")); const u3 = el("ul", "ct-tl"); x.ti.quanh.forEach(t => u3.append(el("li", "", t))); w.append(u3); }
      if (x.ti.luu && x.ti.luu.length) { w.append(el("h3", "ct-h3", "Lưu ý khi thuê")); const u2 = el("ul", "ct-tl no"); x.ti.luu.forEach(t => u2.append(el("li", "", t))); w.append(u2); }
      if (x.ti.dc) w.append(el("p", "ct-dc", "Địa chỉ: " + x.ti.dc));
    }
    // Giờ nhận, trả phòng và điều kiện của nơi lưu trú
    if (x.dk) {
      const w = $("ctDk"); w.hidden = false;
      if (!x.dk.nhan && !x.dk.tra) w.querySelector("h2").textContent = "Điều kiện";
      const t = el("div", "ct-time");
      [["Nhận phòng", x.dk.nhan], ["Trả phòng", x.dk.tra]].forEach(([a, b]) => { if (b) { const c = el("div"); c.append(el("small", "", a), el("b", "", b)); t.append(c); } });
      w.append(t);
      const dl = el("dl", "ct-dl");
      x.dk.ds.forEach(([a, b]) => { dl.append(el("dt", "", a), el("dd", "", b)); });
      if (x.phu && x.phu.length) { dl.append(el("dt", "", "Phụ thu trẻ em và giường phụ")); x.phu.forEach(([a, b]) => dl.append(el("dd", "", a + ": " + (b ? vnd(b) + "/người/đêm" : "miễn phí")))); }
      w.append(dl);
    }
    const from = d.giaUuDai || Math.min(...rooms.map(r => r[1]).filter(Boolean));
    $("ctFrom").textContent = isFinite(from) && from ? (d.thamKhao ? "Giá tham khảo từ " : "Từ ") + vnd(from) + (d.donVi || "/đêm") : "Liên hệ để nhận giá tốt nhất";

    // Thư viện ảnh, chia theo album (tên thư mục ảnh: hạng phòng, sảnh, hồ bơi, nhà hàng...)
    const gal = $("ctGal"), tabs = $("ctTabs");
    let view = [], io = null;
    const render = list => {
      view = list; gal.replaceChildren(); if (io) io.disconnect();
      let shown = 0;
      const more = () => {
        view.slice(shown, shown + 24).forEach((p, j) => {
          const i = shown + j;
          const b = el("button", "ct-ph"); b.type = "button"; b.setAttribute("aria-label", "Xem ảnh " + (i + 1));
          const im = el("img"); im.loading = "lazy"; im.alt = d.ten; im.src = pic(p, 600);
          im.onerror = () => b.remove();
          b.append(im); b.addEventListener("click", () => open(i)); gal.append(b);
        });
        shown = Math.min(shown + 24, view.length);
        if (shown >= view.length) io.disconnect();
      };
      io = new IntersectionObserver(es => { if (es[0].isIntersecting) more(); }, { rootMargin: "600px" });
      $("ctGalN").textContent = view.length > 1 ? view.length + " ảnh" : "";
      more(); io.observe(end);
    };
    const end = el("div", "ct-end"); gal.after(end);
    const startGallery = groups => {
      const seen = new Set(), all = [], albums = [], lead = [];
      const key = id => id.startsWith("bk:") ? id.split(":")[1] : (id.match(/bstatic\.com\/.*\/(\d+)\.jpg/) || [])[1] || id;
      const add = (arr, id) => { const k = key(id); if (!seen.has(k)) { seen.add(k); arr.push(id); all.push(id); } };
      // Ảnh bìa đứng đầu mục "Tất cả"; ảnh nào đã thuộc một album thì vẫn nằm trong album đó
      const named = new Set(groups.filter(g => g[0]).flatMap(g => g.slice(1).map(key)));
      const first = []; photos.forEach(id => { if (named.has(key(id))) { if (!lead.some(x => key(x) === key(id))) lead.push(id); } else add(first, id); });
      let other = first;
      groups.forEach(([name, ...ids]) => {
        if (!name) { ids.forEach(id => add(other, id)); return; }
        const a = []; ids.forEach(id => add(a, id)); if (a.length) albums.push([name, a]);
      });
      if (lead.length) { const k = new Set(lead.map(key)), rest = all.filter(id => !k.has(key(id))); all.splice(0, all.length, ...lead, ...rest); }
      if (!all.length) { $("ctGalH").hidden = true; gal.hidden = true; return; }
      if (albums.length) {
        const list = [["Tất cả", all]].concat(albums);
        if (other.length && albums.length) list.push(["Hình ảnh khác", other]);
        list.forEach(([name, ids], k) => {
          const t = el("button", "ct-tab" + (k ? "" : " on"), name); t.type = "button";
          t.append(el("small", "", " " + ids.length));
          t.addEventListener("click", () => {
            tabs.querySelectorAll(".on").forEach(x => x.classList.remove("on")); t.classList.add("on");
            render(ids); $("ctGalH").scrollIntoView({ block: "start", behavior: "smooth" });
          });
          tabs.append(t);
        });
      } else tabs.hidden = true;
      render(all);
    };
    // Toàn bộ album ảnh của nơi này (đã lược ảnh trùng)
    fetch("data/anh/" + loai + "-" + encodeURIComponent(slug) + ".json?v=20261231m")
      .then(r => r.ok ? r.json() : [])
      .then(g => startGallery(Array.isArray(g) ? g : []))
      .catch(() => startGallery([]));

    // Xem ảnh lớn
    let cur = 0;
    const lb = $("lb"), lbI = $("lbI");
    const show = i => { cur = (i + view.length) % view.length; lbI.src = pic(view[cur], 1600); };
    const open = i => { show(i); lb.hidden = false; document.body.style.overflow = "hidden"; };
    const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
    $("lbX").addEventListener("click", close);
    $("lbP").addEventListener("click", () => show(cur - 1));
    $("lbN").addEventListener("click", () => show(cur + 1));
    lb.addEventListener("click", e => { if (e.target === lb) close(); });
    addEventListener("keydown", e => { if (lb.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); });
  });
})();

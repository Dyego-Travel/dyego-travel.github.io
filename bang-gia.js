// Danh sách và trang chi tiết có bảng giá. Dữ liệu: DS (danh sách), MUC (chữ hiển thị của mục).
(() => {
  const $ = id => document.getElementById(id);
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const vnd = n => n.toLocaleString("vi-VN") + "đ";
  const pic = (a, w) => /^https?:/.test(a) ? a : "https://drive.google.com/thumbnail?id=" + encodeURIComponent(a) + "&sz=w" + w;
  const KIEU = MUC.kieu || {};
  const here = location.pathname.split("/").pop() || MUC.trang;
  const link = d => here + "?p=" + d.id;
  const d = DS.find(x => x.id === new URLSearchParams(location.search).get("p"));
  const from = x => { const p = el("p", "bg-tu"); if (x.tu) p.append(el("small", "", "Từ "), el("b", "", vnd(x.tu)), el("small", "", "/" + x.dv)); else p.append(el("b", "", "Liên hệ")); return p; };
  const slides = list => {
    const w = $("bgSlides"), it = list.map((u, i) => { const e = el("i", i ? "" : "on"); e.style.backgroundImage = `url("${u}")`; return e; });
    w.replaceChildren(...it);
    if (it.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) { let n = 0; setInterval(() => { it[n].classList.remove("on"); n = (n + 1) % it.length; it[n].classList.add("on"); }, 3000); }
  };

  if (!d) {
    // Danh sách
    slides(DS.filter(x => x.anh).slice(0, 40).filter((x, i, a) => i % Math.ceil(a.length / 6) === 0).map(x => pic(x.anh, 1920)));
    const st = { vung: "", kieu: "" }, q = $("bgTim"), list = $("bgList");
    const chips = (box, key, vals) => vals.forEach(([v, t]) => {
      const b = el("button", "chip" + (v ? "" : " on"), t); b.type = "button"; b.setAttribute("aria-pressed", v ? "false" : "true");
      b.addEventListener("click", () => { st[key] = v; [...box.children].forEach(c => { c.classList.toggle("on", c === b); c.setAttribute("aria-pressed", c === b); }); draw(); });
      box.append(b);
    });
    chips($("bgVung"), "vung", [["", "Tất cả"], ...[...new Set(DS.map(x => x.vung))].map(v => [v, v])]);
    const ks = [...new Set(DS.map(x => x.kieu).filter(Boolean))];
    if (ks.length > 1) chips($("bgKieu"), "kieu", [["", "Mọi loại"], ...ks.map(k => [k, KIEU[k] || k])]); else $("bgKieu").hidden = true;
    const kd = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();
    const draw = () => {
      const t = kd(q.value.trim());
      const a = DS.filter(x => (!st.vung || x.vung === st.vung) && (!st.kieu || x.kieu === st.kieu) && (!t || kd([x.ten, x.vung, x.khu].join(" ")).includes(t)));
      list.replaceChildren(...a.map(x => {
        const c = el("a", "card bg-card"); c.href = link(x);
        const im = el("div", "img");
        if (x.anh) { im.style.backgroundImage = `url("${pic(x.anh, 800)}")`; } else { im.classList.add("ve-noimg"); im.append(el("span", "ve-ph", x.ten)); }
        if (x.sao) im.append(el("span", "stars", "★".repeat(x.sao)));
        const b = el("div", "body");
        b.append(el("div", "place", x.khu || x.vung), el("h3", "", x.ten));
        const tg = el("div", "bg-tag");
        if (KIEU[x.kieu]) tg.append(el("span", "", KIEU[x.kieu]));
        if (x.cabin) tg.append(el("span", "", x.cabin + " cabin"));
        if (x.nhan) tg.append(el("span", "", x.nhan));
        if (tg.children.length) b.append(tg);
        if (x.moTa) b.append(el("p", "", x.moTa));
        b.append(from(x), el("span", "more", MUC.xem)); c.append(im, b); return c;
      }));
      $("bgSo").textContent = a.length ? a.length + " " + MUC.dem : MUC.trong;
    };
    q.addEventListener("input", draw); draw();
    return;
  }

  // Trang chi tiết
  $("bgDs").hidden = true; $("bgCt").hidden = false;
  document.title = d.ten + " | Dyego Travel";
  $("bgH1").textContent = d.ten; $("bgP").replaceChildren(...[d.sao ? d.sao + " sao" : "", d.khu || d.vung].filter(Boolean).flatMap((t, i) => i ? [" · ", el("span", "", t)] : [el("span", "", t)]));
  $("bgBack").href = here;
  const info = $("bgInfo");
  if (d.moTa) info.append(el("p", "ct-gt", d.moTa));
  const pk = el("ul", "perks");
  [KIEU[d.kieu], d.cabin && d.cabin + " cabin", d.khach && "Tối đa " + d.khach + " khách", d.nhan].filter(Boolean).forEach(t => pk.append(el("li", "", t)));
  if (pk.children.length) info.append(pk);
  if (d.cang) { const p = el("p", "addr"); p.append(el("b", "", "Điểm đón:"), " ", el("span", "", d.cang)); info.append(p); }
  const sel = $("bgChon"), tb = $("bgBang");
  d.bang.forEach((b, bi) => {
    const s = el("div", "bg-khoi"); s.append(el("h3", "", b.t));
    if (b.cu) s.append(el("p", "bg-cu", MUC.cu));
    const w = el("div", "bg-cuon"), t = el("table", "bg-gia"), h = el("tr"); w.tabIndex = 0;
    h.append(el("th", "", MUC.cot[b.dv] || "Hạng phòng")); b.cot.forEach(c => h.append(el("th", "", c)));
    const th = el("thead"); th.append(h); const bd = el("tbody");
    b.r.forEach((r, ri) => {
      const tr = el("tr"), n = el("td"); n.append(el("b", "", r[0])); if (r[1]) n.append(el("small", "", r[1])); tr.append(n);
      r.slice(2).forEach((v, i) => { const c = el("td", "", v ? vnd(v) : "–"); c.dataset.c = b.cot[i]; tr.append(c); });
      bd.append(tr);
      if (![...sel.options].some(o => o.value === r[0])) { const o = el("option", "", r[0]); o.value = r[0]; sel.append(o); }
    });
    t.append(th, bd); w.append(t); s.append(w);
    s.append(el("p", "ct-note", MUC.dv[b.dv] || "")); if (b.them) s.append(el("p", "ct-note", b.them));
    tb.append(s);
  });
  if (d.ghi) tb.append(el("p", "bg-cu", d.ghi));
  const more = $("bgThem");
  [["lich", "Lịch trình"], ["bao", "Giá đã gồm"], ["chua", "Giá chưa gồm"], ["tre", "Trẻ em và giường phụ"], ["phu", "Phụ thu và lưu ý"]].forEach(([k, t]) => {
    if (!d[k] || !d[k].length) return;
    more.append(el("h2", "ct-h", t)); const u = el("ul", "ct-tl" + (k === "chua" ? " no" : "")); d[k].forEach(x => u.append(el("li", "", x))); more.append(u);
  });
  $("bgTu").append(...from(d).childNodes);
  const day = $("bgNgay"), now = new Date(); day.min = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
  $("bgZalo").addEventListener("click", async () => {
    const m = "Chào Dyego Travel, tôi muốn đặt " + MUC.goi + " " + d.ten + " (" + (d.khu || d.vung) + ")" + (sel.value ? ", " + sel.value : "") + (day.value ? ", ngày " + day.value.split("-").reverse().join("/") : "") + ", " + $("bgKhach").value + " khách.";
    let ok = false; try { await navigator.clipboard.writeText(m); ok = true; } catch (e) {}
    const t = $("bgToast"); t.textContent = ok ? "Đã chép nội dung đặt chỗ. Dán vào khung chat Zalo để gửi." : m; t.hidden = false; setTimeout(() => { t.hidden = true; }, 6000);
    window.open(links.zalo, "_blank", "noopener");
  });

  // Ảnh theo album
  const gal = $("bgGal"), tabs = $("bgTabs"); let view = [], cur = 0;
  const lb = $("lb"), show = i => { cur = (i + view.length) % view.length; $("lbI").src = pic(view[cur], 1600); };
  const render = a => {
    view = a.slice(); $("bgGalN").textContent = a.length + " ảnh";
    gal.replaceChildren(...a.map((p, i) => { const b = el("button", "ct-ph"); b.type = "button"; b.setAttribute("aria-label", "Xem ảnh " + (i + 1)); const im = el("img"); im.loading = "lazy"; im.alt = d.ten; im.src = pic(p, 600); im.onerror = () => b.remove(); b.append(im); b.addEventListener("click", () => { show(i); lb.hidden = false; }); return b; }));
  };
  $("lbX").onclick = () => { lb.hidden = true; }; $("lbP").onclick = () => show(cur - 1); $("lbN").onclick = () => show(cur + 1);
  lb.addEventListener("click", e => { if (e.target === lb) lb.hidden = true; });
  addEventListener("keydown", e => { if (lb.hidden) return; if (e.key === "Escape") lb.hidden = true; if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); });
  const src = d.album || (d.anh ? MUC.album + d.id : "");
  if (d.anh) slides([pic(d.anh, 1920)]);
  if (!src) { $("bgGalH").hidden = true; $("bgKhongAnh").hidden = false; return; }
  fetch("data/anh/" + src + ".json?v=20261231h").then(r => r.ok ? r.json() : []).catch(() => []).then(g => {
    g = (g || []).filter(a => a.length > 1);
    const all = [...new Set([d.anh, ...g.flatMap(a => a.slice(1))].filter(Boolean))];
    if (!all.length) { $("bgGalH").hidden = true; $("bgKhongAnh").hidden = false; return; }
    slides(all.slice(0, 6).map(u => pic(u, 1920)));
    const named = g.filter(a => a[0]);
    if (named.length > 1) [["Tất cả", all], ...named.map(a => [a[0], a.slice(1)])].forEach(([n, a], k) => {
      const t = el("button", "ct-tab" + (k ? "" : " on"), n); t.type = "button"; t.append(el("small", "", " " + a.length));
      t.addEventListener("click", () => { tabs.querySelectorAll(".on").forEach(x => x.classList.remove("on")); t.classList.add("on"); render(a); }); tabs.append(t);
    });
    render(all);
  });
})();

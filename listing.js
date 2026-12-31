/* Hiển thị danh sách giảm giá cho các trang Resort, Hotel, Villa. Không cần sửa file này. */
/* Nút lọc theo vùng: mỗi vùng gồm các khu vực (khuVuc) bên dưới. */
const REGIONS = [
  ["Phan Thiết - Mũi Né", ["Phan Thiết", "Mũi Né", "Hàm Tiến", "Tiến Thành", "Kê Gà", "Hàm Thạnh"]],
  ["Nha Trang - Cam Ranh", ["Nha Trang", "Cam Ranh", "Ninh Vân", "Vân Phong"]],
  ["Đà Lạt", ["Đà Lạt"]],
  ["Hồ Tràm - Vũng Tàu", ["Hồ Tràm", "Vũng Tàu", "Long Hải"]],
  ["Ninh Thuận", ["Ninh Thuận", "Ninh Chữ", "Cà Ná", "Vĩnh Hy"]],
  ["Phú Yên", ["Phú Yên"]],
  ["Quy Nhơn", ["Quy Nhơn"]],
  ["Đà Nẵng", ["Đà Nẵng"]],
  ["Phú Quốc", ["Phú Quốc"]],
];
const region = k => (REGIONS.find(r => r[1].includes(k)) || ["Nơi khác"])[0];
REGIONS.push(["Nơi khác", []]);
const PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
const vnd = n => Number(n).toLocaleString("vi-VN") + "đ";
const today = new Date(); today.setHours(0, 0, 0, 0);
const endOf = d => { const t = new Date(d + "T23:59:59"); return isNaN(t) ? null : t; };
const live = (typeof DEALS === "undefined" ? [] : DEALS).filter(d => d && d.ten && (!d.hanDen || !endOf(d.hanDen) || endOf(d.hanDen) >= today))
  .map(d => ({ ...d, off: d.giaGoc > d.giaUuDai ? Math.round((1 - d.giaUuDai / d.giaGoc) * 100) : 0 }));

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
let area = "Tất cả";
/* Ảnh trên thẻ tự đổi 5 giây một lần, mọi thẻ đổi cùng lúc. Chỉ tải ảnh cho thẻ đang thấy trên màn hình. */
const onScreen = new Set();
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { onScreen.add(e.target); preload(e.target); } else onScreen.delete(e.target);
}), { rootMargin: "200px" });
let step = 0;
const picsOf = e => JSON.parse(e.dataset.pics);
const preload = e => { const p = picsOf(e); new Image().src = p[(step + 1) % p.length]; };
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => {
  step++;
  onScreen.forEach(e => {
    const p = picsOf(e), [a, b] = e.querySelectorAll(".fade");
    if (!e.isConnected || !b) return;
    const show = step % 2 ? a : b, hide = step % 2 ? b : a;
    show.style.backgroundImage = `url("${p[step % p.length]}")`;
    show.classList.add("on"); hide.classList.remove("on");
    preload(e);
  });
}, 5000);

const LOAI = (location.pathname.match(/(hotel|villa|resort)\.html/) || [,"resort"])[1];

function card(d) {
  const c = el("article", "deal rv");
  const img = el("div", "img");
  if (!d.anh) img.classList.add("noimg");
  if (d.anh) img.style.backgroundImage = `url("${encodeURI(d.anh)}"), linear-gradient(135deg,#dcecf4,#c9dfea)`;
  if (d.anh && d.anhs && d.anhs.length) {
    img.dataset.pics = JSON.stringify([d.anh, ...d.anhs.map(i => /^https?:/.test(i) ? i : i.startsWith("bk:") ? "https://cf.bstatic.com/xdata/images/hotel/max1024x768/" + i.split(":")[1] + ".jpg?k=" + i.split(":")[2] + "&o=" : "https://drive.google.com/thumbnail?id=" + encodeURIComponent(i) + "&sz=w800")].slice(0, 5));
    img.append(el("i", "fade"), el("i", "fade"));
  }
  if (d.sao) img.append(el("span", "stars", "★".repeat(Math.min(5, d.sao))));
  if (d.off) img.append(el("span", "off", "-" + d.off + "%"));
  const end = d.hanDen && endOf(d.hanDen);
  if (end) { const left = Math.ceil((end - today) / 864e5) - 1; if (left <= 7) img.append(el("span", "soon", left <= 0 ? "Hết hạn hôm nay" : "Còn " + left + " ngày")); }
  const page = d.id ? "chi-tiet.html?l=" + LOAI + "&p=" + encodeURIComponent(d.id) + (typeof DP !== "undefined" ? DP.qs() : "") : "";
  if (page) img.addEventListener("click", () => { location.href = page; });
  const b = el("div", "body");
  if (d.khuVuc) { const p = el("span", "place"); p.innerHTML = PIN; p.append(d.khuVuc); b.append(p); }
  const h = el("h3");
  if (page) { const a = el("a", "", d.ten); a.href = page; h.append(a); } else h.textContent = d.ten;
  b.append(h);
  if (d.diaChi) b.append(el("p", "addr", d.diaChi));
  if (d.uuDai && d.uuDai.length) { const ul = el("ul", "perks"); d.uuDai.forEach(x => ul.append(el("li", "", x))); b.append(ul); }
  if (d.ghiChu) b.append(el("p", "note", d.ghiChu));
  else if (d.moTa) b.append(el("p", "note mota", d.moTa));
  const gm = typeof GM !== "undefined" && GM[LOAI + "/" + d.id];
  const sy = gm && typeof DP !== "undefined" && DP.st.d ? gm.phong.map(r => DP.stay(gm, r[1])).filter(x => x && !x.ask).sort((x, y) => x.total - y.total)[0] : null;
  const pr = el("div", d.off ? "price" : "price from");
  if (sy) {
    pr.append(el("small", "", DP.st.n > 1 || DP.st.r > 1 ? "Tạm tính " + DP.st.n + " đêm × " + DP.st.r + " phòng" : "Giá đêm " + DP.dm(sy.nights[0].t)));
    pr.append(el("b", "", vnd(sy.total)));
    b.append(pr);
    if (sy.est && gm.ghi) b.append(el("p", "dp-note", gm.ghi));
    if (sy.need) b.append(el("p", "dp-note", "Tối thiểu " + sy.need + " đêm"));
  } else {
  if (d.off) pr.append(el("s", "", vnd(d.giaGoc)));
  if (d.giaUuDai) { if (!d.off) pr.append(el("small", "", d.thamKhao ? "Giá tham khảo từ" : "Từ")); pr.append(el("b", "", vnd(d.giaUuDai))); pr.append(el("small", "", d.donVi || "")); }
  else pr.append(el("span", "ask", "Liên hệ báo giá"));
  b.append(pr);
  if (typeof DP !== "undefined" && DP.st.d && d.giaUuDai) b.append(el("p", "dp-note", "Giá đúng ngày bạn chọn: nhắn Zalo để Dyego báo"));
  }
  if (page) { const m = el("a", "more-link", "Xem hạng phòng và hình ảnh →"); m.href = page; b.append(m); }
  if (end) b.append(el("div", "until", "Áp dụng đến " + end.toLocaleDateString("vi-VN")));
  const acts = el("div", "acts");
  const hold = el("a", "btn btn-main", d.off ? "Giữ giá" : d.giaUuDai ? "Đặt phòng" : "Nhận báo giá");
  hold.href = "./?loai=" + (location.pathname.match(/(hotel|villa|resort)\.html/) || [,"resort"])[1] + "&resort=" + encodeURIComponent(d.ten + (d.khuVuc ? " (" + d.khuVuc + ")" : "")) + (typeof DP !== "undefined" ? "&ngay=" + encodeURIComponent(DP.summary()) : "") + "#lien-he";
  const z = el("a", "btn zalo", "Zalo"); z.href = links.zalo; z.target = "_blank"; z.rel = "noopener";
  acts.append(hold, z); b.append(acts);
  c.append(img, b);
  return c;
}

/* Lọc theo tên, khoảng giá, hạng sao */
let find = new URLSearchParams(location.search).get("q") || "", band = "all", star = 0;
const fold = t => (t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();
const BANDS = [["all", "Mọi mức giá", 0, 9e15], ["1", "Dưới 1 triệu", 0, 1e6], ["3", "1 – 3 triệu", 1e6, 3e6], ["6", "3 – 6 triệu", 3e6, 6e6], ["9", "Trên 6 triệu", 6e6, 9e15]];
const priceOf = d => d.giaUuDai || 0;
const keep = d => {
  if (area !== "Tất cả" && region(d.khuVuc) !== area) return false;
  if (find && !fold(d.ten + " " + d.khuVuc + " " + (d.diaChi || "")).includes(fold(find))) return false;
  const bd = BANDS.find(x => x[0] === band);
  if (band !== "all" && !(priceOf(d) >= bd[2] && priceOf(d) < bd[3])) return false;
  if (star && (star === 3 ? (d.sao || 0) > 3 : d.sao !== star)) return false;
  return true;
};
function render() {
  const sort = document.getElementById("sort").value;
  const list = live.filter(keep).sort((a, b) =>
    sort === "price" ? (a.giaUuDai || 9e15) - (b.giaUuDai || 9e15) :
    sort === "pricedown" ? (b.giaUuDai || 0) - (a.giaUuDai || 0) :
    sort === "name" ? a.ten.localeCompare(b.ten, "vi") :
    sort === "star" ? (b.sao || 0) - (a.sao || 0) || !!b.anh - !!a.anh :
    sort === "end" ? (endOf(a.hanDen) || 9e15) - (endOf(b.hanDen) || 9e15) : b.off - a.off || !!b.anh - !!a.anh);
  const box = document.getElementById("deals");
  box.replaceChildren(...list.map(card));
  const cnt = document.getElementById("dpCount"); if (cnt) cnt.textContent = list.length + " nơi lưu trú";
  if (!list.length) {
    const e = el("div", "dp-none"); e.append(el("p", "", "Không có nơi nào hợp bộ lọc. Thử bỏ bớt điều kiện, hoặc nhắn Zalo để Dyego tìm giúp."));
    const rb = el("button", "btn btn-main", "Xóa bộ lọc"); rb.type = "button";
    rb.addEventListener("click", () => { find = ""; band = "all"; star = 0; area = "Tất cả"; document.querySelectorAll(".dp-search").forEach(x => x.value = ""); document.querySelectorAll(".dp-chips").forEach(g => g.querySelectorAll(".chip").forEach((x, i) => x.classList.toggle("on", i === 0))); document.querySelectorAll("#chips .chip").forEach((x, i) => x.classList.toggle("on", i === 0)); const m = document.getElementById("dpMsg"); if (m) m.hidden = true; render(); });
    e.append(rb); box.append(e);
  }
  box.querySelectorAll(".img[data-pics]").forEach(e => seen.observe(e));
  reveal(box);
}

if (!live.length) {
  document.getElementById("tools").hidden = true;
  document.getElementById("empty").hidden = false;
} else {
  const areas = ["Tất cả", ...REGIONS.map(r => r[0]).filter(r => live.some(d => region(d.khuVuc) === r))];
  const chips = document.getElementById("chips");
  areas.forEach(a => {
    const b = el("button", "chip" + (a === area ? " on" : ""), a); b.type = "button";
    b.addEventListener("click", () => { area = a; chips.querySelectorAll(".chip").forEach(x => x.classList.toggle("on", x === b)); render(); });
    chips.append(b);
  });
  if (areas.length < 3) chips.hidden = true;
  const sortEl = document.getElementById("sort");
  if (!live.some(d => d.giaUuDai)) sortEl.hidden = true;
  else if (!live.some(d => d.off)) { sortEl.querySelector('[value="off"]').remove(); sortEl.querySelector('[value="end"]').remove(); sortEl.insertAdjacentHTML("afterbegin", '<option value="star">Hạng sao cao nhất</option>'); sortEl.value = "star"; }
  sortEl.insertAdjacentHTML("beforeend", '<option value="pricedown">Giá cao nhất</option><option value="name">Tên A – Z</option>');
  document.getElementById("sort").addEventListener("change", render);
  // Thanh tìm phòng và bộ lọc
  const tools = document.getElementById("tools");
  const sb = el("div", "dp-box");
  const go = () => {
    find = s1.value.trim(); render();
    const n = live.filter(keep).length, msg = document.getElementById("dpMsg");
    msg.textContent = n ? "Tìm thấy " + n + " nơi lưu trú" + (find ? " cho “" + find + "”" : "") + (DP && DP.st.d ? ", giá theo ngày bạn chọn." : ".") : "Không tìm thấy nơi nào" + (find ? " cho “" + find + "”" : "") + ". Thử từ khóa khác hoặc nhắn Zalo để Dyego tìm giúp.";
    msg.hidden = false;
    document.getElementById("deals").scrollIntoView({ behavior: "smooth", block: "start" });
  };
  if (typeof DP !== "undefined") { DP.bar(sb, { go: { label: "Tìm phòng", fn: go } }); DP.on(render); }
  const fl = el("div", "dp-filter");
  const s1 = el("input", "dp-search"); s1.type = "search"; s1.placeholder = "Tìm theo tên hoặc khu vực"; s1.setAttribute("aria-label", "Tìm theo tên hoặc khu vực");
  s1.value = find;
  s1.addEventListener("input", () => { find = s1.value.trim(); render(); });
  s1.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); go(); } });
  const grp = (items, get, setv) => { const g = el("div", "dp-chips"); items.forEach(([v, label]) => { const b = el("button", "chip sm" + (get() === v ? " on" : ""), label); b.type = "button"; b.addEventListener("click", () => { setv(v); g.querySelectorAll(".chip").forEach(x => x.classList.toggle("on", x === b)); render(); }); g.append(b); }); return g; };
  fl.append(s1);
  if (live.some(d => d.giaUuDai)) fl.append(grp(BANDS.map(x => [x[0], x[1]]), () => band, v => { band = v; }));
  if (LOAI !== "villa" && live.some(d => d.sao)) fl.append(grp([[0, "Mọi hạng sao"], [5, "5 sao"], [4, "4 sao"], [3, "3 sao trở xuống"]], () => star, v => { star = v; }));
  fl.append(el("span", "dp-count", "")); fl.lastChild.id = "dpCount";
  sb.append(fl);
  const msg = el("p", "dp-msg"); msg.id = "dpMsg"; msg.hidden = true; msg.setAttribute("role", "status"); sb.append(msg);
  tools.before(sb);
  render();
}


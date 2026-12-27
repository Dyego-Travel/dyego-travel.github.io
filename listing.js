/* Hiển thị danh sách giảm giá cho các trang Resort, Hotel, Villa. Không cần sửa file này. */
/* Nút lọc theo vùng: mỗi vùng gồm các khu vực (khuVuc) bên dưới. */
const REGIONS = [
  ["Phan Thiết - Mũi Né", ["Phan Thiết", "Mũi Né", "Hàm Tiến", "Tiến Thành", "Kê Gà"]],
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
  const page = d.id ? "chi-tiet.html?l=" + LOAI + "&p=" + encodeURIComponent(d.id) : "";
  if (page) img.addEventListener("click", () => { location.href = page; });
  const b = el("div", "body");
  if (d.khuVuc) { const p = el("span", "place"); p.innerHTML = PIN; p.append(d.khuVuc); b.append(p); }
  const h = el("h3");
  if (page) { const a = el("a", "", d.ten); a.href = page; h.append(a); } else h.textContent = d.ten;
  b.append(h);
  if (d.diaChi) b.append(el("p", "addr", d.diaChi));
  if (d.uuDai && d.uuDai.length) { const ul = el("ul", "perks"); d.uuDai.forEach(x => ul.append(el("li", "", x))); b.append(ul); }
  if (d.ghiChu) b.append(el("p", "note", d.ghiChu));
  const pr = el("div", d.off ? "price" : "price from");
  if (d.off) pr.append(el("s", "", vnd(d.giaGoc)));
  if (d.giaUuDai) { if (!d.off) pr.append(el("small", "", d.thamKhao ? "Giá tham khảo từ" : "Từ")); pr.append(el("b", "", vnd(d.giaUuDai))); pr.append(el("small", "", d.donVi || "")); }
  else pr.append(el("span", "ask", "Liên hệ để nhận giá tốt nhất"));
  b.append(pr);
  if (page) { const m = el("a", "more-link", "Xem hạng phòng và hình ảnh →"); m.href = page; b.append(m); }
  if (end) b.append(el("div", "until", "Áp dụng đến " + end.toLocaleDateString("vi-VN")));
  const acts = el("div", "acts");
  const hold = el("a", "btn btn-main", d.off ? "Giữ giá" : d.giaUuDai ? "Đặt phòng" : "Nhận báo giá");
  hold.href = "./?loai=" + (location.pathname.match(/(hotel|villa|resort)\.html/) || [,"resort"])[1] + "&resort=" + encodeURIComponent(d.ten + (d.khuVuc ? " (" + d.khuVuc + ")" : "")) + "#lien-he";
  const z = el("a", "btn zalo", "Zalo"); z.href = links.zalo; z.target = "_blank"; z.rel = "noopener";
  acts.append(hold, z); b.append(acts);
  c.append(img, b);
  return c;
}

function render() {
  const sort = document.getElementById("sort").value;
  const list = live.filter(d => area === "Tất cả" || region(d.khuVuc) === area).sort((a, b) =>
    sort === "price" ? (a.giaUuDai || 9e15) - (b.giaUuDai || 9e15) :
    sort === "star" ? (b.sao || 0) - (a.sao || 0) || !!b.anh - !!a.anh :
    sort === "end" ? (endOf(a.hanDen) || 9e15) - (endOf(b.hanDen) || 9e15) : b.off - a.off || !!b.anh - !!a.anh);
  const box = document.getElementById("deals");
  box.replaceChildren(...list.map(card));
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
  document.getElementById("sort").addEventListener("change", render);
  render();
}


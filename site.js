/* ===== THÔNG TIN LIÊN HỆ: sửa ở đây ===== */
const CONTACT = {
  phone:    "0368.624.868",                 // Hotline hiển thị
  zalo:     "0368624868",                   // Số Zalo (viết liền)
  email:    "dyegotravel@gmail.com",
  company:  "CÔNG TY TNHH THƯƠNG MẠI VÀ DU LỊCH DYEGO TRAVEL",
  mst:      "3401270150",                   // Mã số thuế
  address:  "Số 296 Nguyễn Thông, Phường Phú Thủy, Tỉnh Lâm Đồng", // Địa chỉ văn phòng (để trống thì ẩn)
  hours:    "",                             // Giờ làm việc (để trống thì ẩn)
  facebook: "https://www.facebook.com/profile.php?id=61576778100566"
};
/* ======================================== */

document.querySelectorAll("[data-c]").forEach(el => {
  const v = CONTACT[el.dataset.c] || "";
  el.textContent = v;
  if (!v) (el.closest("li") || el).hidden = true;
});
const tel = "tel:" + CONTACT.phone.replace(/[^\d+]/g, "");
const links = { tel, zalo: "https://zalo.me/" + CONTACT.zalo.replace(/\D/g, ""), facebook: CONTACT.facebook };
// Gmail: điện thoại mở ứng dụng email (mailto), máy tính mở trang soạn thư Gmail
const mailSub = "Yêu cầu tư vấn từ website Dyego Travel";
links.gmail = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
  ? "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent(mailSub)
  : "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(CONTACT.email) + "&su=" + encodeURIComponent(mailSub);
document.querySelectorAll("[data-link]").forEach(a => { a.href = links[a.dataset.link]; });
document.getElementById("year").textContent = new Date().getFullYear();

// Logo: nếu không tải được ảnh thì hiện chữ
const logoImg = document.getElementById("logoImg");
const logo = document.getElementById("logo");
const useLogo = () => logo.classList.add("has-img");
const noLogo = () => logo.querySelectorAll("img").forEach(i => i.remove());
if (logoImg.complete) { logoImg.naturalWidth ? useLogo() : noLogo(); }
else { logoImg.addEventListener("load", useLogo); logoImg.addEventListener("error", noLogo); }

// Header đổi nền khi cuộn
const header = document.getElementById("top");
const onScroll = () => header.classList.toggle("solid", scrollY > 40 || menu.classList.contains("open"));
const menu = document.getElementById("menu");
addEventListener("scroll", onScroll, { passive: true }); onScroll();

// Menu điện thoại
document.getElementById("burger").addEventListener("click", () => { menu.classList.toggle("open"); onScroll(); });
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); onScroll(); }));

// Hiệu ứng xuất hiện (gọi lại sau khi thêm nội dung mới)
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
function reveal(root = document) { root.querySelectorAll(".rv:not(.in)").forEach(el => io.observe(el)); }
reveal();

/* Ảnh nền đầu trang tự chuyển mỗi 3 giây */
(() => {
  const s = document.querySelectorAll(".hero-slides i"); let n = 0;
  if (s.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setInterval(() => { s[n].classList.remove("on"); n = (n + 1) % s.length; s[n].classList.add("on"); }, 3000);
})();

// Ảnh mờ tự đổi mỗi 3 giây phía sau thanh menu và phần liên hệ
(() => {
  const pics = [5, 6, 1, 2, 3, 4].map(n => `images/hero/hotel-${n}.jpg`);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const add = (host, start, max = 6) => {
    if (!host) return;
    const box = document.createElement("div"); box.className = "bgs"; box.setAttribute("aria-hidden", "true");
    const order = pics.slice(start).concat(pics.slice(0, start)).slice(0, max);
    const layers = order.map((p, i) => { const e = document.createElement("i"); e.style.backgroundImage = `url('${p}')`; if (!i) e.className = "on"; return e; });
    box.append(...layers); host.prepend(box);
    if (calm) return;
    let n = 0;
    setInterval(() => { layers[n].classList.remove("on"); n = (n + 1) % layers.length; layers[n].classList.add("on"); }, 3000);
  };
  add(document.querySelector("header"), 0);
  add(document.getElementById("lien-he"), 2);
  // Thêm ảnh resort của trang (ảnh lớn đầu trang) để mỗi phần có nền khác nhau
  document.querySelectorAll(".hero-slides i").forEach(i => { const m = /url\(['"]?([^'")]+)/.exec(i.getAttribute("style") || ""); if (m && !pics.includes(m[1])) pics.push(m[1]); });
  let k = 3;
  document.querySelectorAll("#dich-vu, #resort, #vi-sao, .deals-sec, section.ct").forEach(sec => { sec.classList.add("has-bgs"); add(sec, (k += 3) % pics.length, 4); });
})();

// Vé máy bay và tour: mở form trong khung nổi ngay trên trang đang xem, không chuyển trang
(function () {
  if (/yeu-cau\.html$/.test(location.pathname)) return;
  let ov = null, fr = null;
  const close = () => { if (!ov || ov.hidden) return; ov.hidden = true; document.body.classList.remove("yc-lock"); fr.src = "about:blank"; if (history.state && history.state.yc) history.back(); };
  const open = href => {
    if (!ov) {
      ov = document.createElement("div"); ov.className = "yc-ov"; ov.hidden = true;
      ov.innerHTML = '<div class="yc-box" role="dialog" aria-modal="true" aria-label="Yêu cầu vé máy bay và tour"><button type="button" class="yc-x" aria-label="Đóng">×</button><iframe title="Yêu cầu vé máy bay và tour"></iframe></div>';
      document.body.append(ov); fr = ov.querySelector("iframe");
      ov.querySelector(".yc-x").addEventListener("click", close);
      ov.addEventListener("click", e => { if (e.target === ov) close(); });
      document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
      addEventListener("popstate", () => { if (ov && !ov.hidden) { ov.hidden = true; document.body.classList.remove("yc-lock"); fr.src = "about:blank"; } });
    }
    fr.src = href + (href.includes("?") ? "&" : "?") + "embed=1";
    ov.hidden = false; document.body.classList.add("yc-lock");
    history.pushState({ yc: 1 }, "", location.pathname + location.search + "#yeu-cau");
    ov.querySelector(".yc-x").focus();
  };
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="yeu-cau.html"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); open(a.getAttribute("href"));
  });
})();

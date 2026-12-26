/* ===== THÔNG TIN LIÊN HỆ: sửa ở đây ===== */
const CONTACT = {
  phone:    "0368.624.868",                 // Hotline hiển thị
  zalo:     "0368624868",                   // Số Zalo (viết liền)
  email:    "dyegotravel@gmail.com",
  address:  "",                             // Địa chỉ văn phòng (để trống thì ẩn)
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

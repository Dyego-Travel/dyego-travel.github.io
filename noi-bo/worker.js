// Chặn toàn bộ web bằng một mật khẩu chung, kiểm tra trên máy chủ Cloudflare.
// Mật khẩu nằm trong secret MAT_KHAU của Worker, không bao giờ ghi vào kho mã này.
// Đổi MAT_KHAU thì mọi người đang đăng nhập đều phải nhập lại.

const COOKIE = "__Host-dyego";
const SO_NGAY = 30;
const DAI_TOI_THIEU = 10;
const DANG_NHAP = "/dang-nhap";
const DANG_XUAT = "/dang-xuat";
const CONG_KHAI = new Set(["/images/logo.png"]);

const enc = new TextEncoder();

async function ky(khoa, noiDung) {
  const key = await crypto.subtle.importKey("raw", enc.encode(khoa), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const buf = await crypto.subtle.sign("HMAC", key, enc.encode(noiDung));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}

function bangNhau(a, b) {
  if (a.length !== b.length) return false;
  let khac = 0;
  for (let i = 0; i < a.length; i++) khac |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return khac === 0;
}

async function daDangNhap(request, matKhau) {
  const cookie = (request.headers.get("Cookie") || "").split(/;\s*/).find(c => c.startsWith(COOKIE + "="));
  if (!cookie) return false;
  const [han, chuKy] = cookie.slice(COOKIE.length + 1).split(".");
  if (!/^\d+$/.test(han) || !chuKy || Number(han) < Date.now()) return false;
  return bangNhau(chuKy, await ky(matKhau, "phien:" + han));
}

// Chỉ cho quay lại một trang trong chính web này.
function trangTiep(giaTri, goc) {
  try {
    const u = new URL(giaTri || "/", goc);
    if (u.origin === goc && u.pathname !== DANG_NHAP && u.pathname !== DANG_XUAT) return u.pathname + u.search;
  } catch {}
  return "/";
}

const escapeHtml = s => s.replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");

function trangDangNhap(tiep, loi, status) {
  return new Response(`<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Đăng nhập | Dyego Travel</title><link rel="icon" href="/images/logo.png">
<style>
*{box-sizing:border-box;margin:0}
body{min-height:100vh;display:grid;place-items:center;padding:20px;background:#eef7fc;color:#0d2b40;font:16px/1.6 "Be Vietnam Pro",system-ui,-apple-system,sans-serif}
form{width:min(400px,100%);background:#fff;border-radius:18px;padding:32px;box-shadow:0 10px 30px rgba(10,92,150,.12)}
img{display:block;height:88px;margin:0 auto 20px}
h1{font-size:1.4rem;line-height:1.25;color:#073f68;margin-bottom:6px}
p{color:#4b6478;margin-bottom:20px}
label{display:block;font-weight:600;margin-bottom:6px}
input[type=password]{width:100%;padding:12px 14px;border:1px solid #9dbdd1;border-radius:10px;font:inherit}
input:focus-visible,button:focus-visible{outline:3px solid #22b8d6;outline-offset:2px}
button{width:100%;margin-top:16px;padding:13px;border:0;border-radius:999px;background:#0a5c96;color:#fff;font:inherit;font-weight:700;cursor:pointer}
button:hover{background:#073f68}
.loi{margin:10px 0 0;color:#b3261e;font-weight:600}
</style></head><body>
<form method="post" action="${DANG_NHAP}">
<img src="/images/logo.png" alt="Dyego Travel">
<h1>Trang nội bộ</h1><p>Dành cho nhân viên Dyego Travel.</p>
<input type="hidden" name="tiep" value="${escapeHtml(tiep)}">
<label for="mk">Mật khẩu</label>
<input id="mk" name="matkhau" type="password" autocomplete="current-password" required autofocus${loi ? ' aria-describedby="loi"' : ""}>
${loi ? `<p class="loi" id="loi" role="alert">${loi}</p>` : ""}
<button>Vào web</button>
</form></body></html>`, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "same-origin",
    },
  });
}

function chuyen(toi, cookie) {
  return new Response(null, {
    status: 303,
    headers: { Location: toi, "Set-Cookie": `${COOKIE}=${cookie}; Path=/; Secure; HttpOnly; SameSite=Lax`, "Cache-Control": "no-store" },
  });
}

async function xuLyDangNhap(request, env, url) {
  const ip = request.headers.get("CF-Connecting-IP") || "khong-ro";
  const { success } = await env.GIOI_HAN.limit({ key: ip });
  if (!success) return trangDangNhap("/", "Thử quá nhiều lần. Bạn đợi 1 phút rồi thử lại.", 429);

  let form;
  try { form = await request.formData(); } catch { return trangDangNhap("/", "Bạn nhập lại mật khẩu.", 400); }
  const tiep = trangTiep(String(form.get("tiep") || "/"), url.origin);
  const nhap = String(form.get("matkhau") || "").trim();
  const dung = bangNhau(await ky(env.MAT_KHAU, "nhap:" + nhap), await ky(env.MAT_KHAU, "nhap:" + env.MAT_KHAU));
  if (!dung) return trangDangNhap(tiep, "Mật khẩu chưa đúng.", 401);

  const han = String(Date.now() + SO_NGAY * 864e5);
  return chuyen(tiep, `${han}.${await ky(env.MAT_KHAU, "phien:" + han)}; Max-Age=${SO_NGAY * 86400}`);
}

export default {
  async fetch(request, env) {
    // Chưa đặt mật khẩu thì khóa hẳn, không để lộ web.
    if (!env.MAT_KHAU || env.MAT_KHAU.length < DAI_TOI_THIEU || env.MAT_KHAU !== env.MAT_KHAU.trim()) {
      return new Response("Web đang khóa vì chưa đặt mật khẩu hợp lệ.", {
        status: 503, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
      });
    }

    const url = new URL(request.url);
    if (url.pathname === DANG_XUAT) return chuyen(DANG_NHAP, "; Max-Age=0");
    if (url.pathname === DANG_NHAP && request.method === "POST") return xuLyDangNhap(request, env, url);

    if (!CONG_KHAI.has(url.pathname) && !(await daDangNhap(request, env.MAT_KHAU))) {
      const xemTrang = request.method === "GET" && (request.headers.get("Accept") || "").includes("text/html");
      if (xemTrang) return trangDangNhap(trangTiep(url.pathname + url.search, url.origin), "", 401);
      return new Response("Cần đăng nhập.", { status: 401, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
    }
    if (url.pathname === DANG_NHAP) return Response.redirect(url.origin + "/", 302);

    if (url.pathname.endsWith("/")) url.pathname += "index.html";
    const tep = await env.ASSETS.fetch(new Request(url, request));
    const res = new Response(tep.body, tep);
    // Trình duyệt phải hỏi lại máy chủ mỗi lần, để đăng xuất hoặc đổi mật khẩu có hiệu lực ngay.
    res.headers.set("Cache-Control", "private, no-cache");
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  },
};

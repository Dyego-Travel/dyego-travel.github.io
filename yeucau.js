// Form yêu cầu vé máy bay và tour trọn gói, gửi qua Zalo của Dyego
(function () {
  const f = document.getElementById("ycForm"), $ = id => document.getElementById(id);
  const fill = (name, a, b, d, unit) => { const s = f.elements[name]; for (let i = a; i <= b; i++) s.add(new Option(i + (unit || ""), i, i === d, i === d)); };
  fill("nl", 1, 30, 1); fill("te", 0, 20, 0); fill("eb", 0, 10, 0); fill("tsongay", 1, 15, 3, " ngày"); fill("tnl", 1, 50, 2); fill("tte", 0, 30, 0);
  const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const today = iso(new Date());
  f.querySelectorAll('input[type="date"]').forEach(i => i.min = today);
  const vn = s => s ? s.split("-").reverse().join("/") : "";
  const EMB = document.documentElement.classList.contains("embed");
  let dv = new URLSearchParams(location.search).get("dv") === "tour" ? "tour" : "ve-may-bay";
  const tabs = document.querySelectorAll(".yc-tabs .chip");
  const show = () => {
    tabs.forEach(t => t.classList.toggle("on", t.dataset.dv === dv));
    f.querySelectorAll("fieldset[data-for]").forEach(fs => { const on = fs.dataset.for === dv; fs.hidden = !on; fs.disabled = !on; });
    const one = f.elements.kieu.value === "Một chiều";
    f.querySelector(".yc-ve").hidden = one; f.elements.ngayve.disabled = one || dv !== "ve-may-bay";
    document.querySelectorAll("[data-t]").forEach(x => x.hidden = x.dataset.t !== dv);
    document.querySelector(".yc-bay").classList.toggle("on", dv !== "tour");
    document.querySelector(".yc-tour").classList.toggle("on", dv === "tour");
    history.replaceState(null, "", "?dv=" + dv + (EMB ? "&embed=1" : ""));
  };
  tabs.forEach(t => t.addEventListener("click", () => { dv = t.dataset.dv; $("ycErr").hidden = true; show(); }));
  f.querySelectorAll('input[name="kieu"]').forEach(r => r.addEventListener("change", show));
  f.elements.ngaydi.addEventListener("change", () => { f.elements.ngayve.min = f.elements.ngaydi.value || today; });
  show();
  // Ảnh máy bay tự chuyển ở đầu trang
  const sl = document.querySelectorAll(".yc-bay i"); let si = 0;
  if (sl.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => { if (dv === "tour") return; sl[si].classList.remove("on"); si = (si + 1) % sl.length; sl[si].classList.add("on"); }, 4000);
  // Chạm ảnh điểm đến để điền nhanh
  document.querySelectorAll(".yc-tile").forEach(b => b.addEventListener("click", () => {
    const i = f.elements.tden; i.value = b.dataset.den; i.classList.remove("yc-bad");
    f.scrollIntoView({ behavior: "smooth", block: "start" }); setTimeout(() => f.elements.tngay.focus({ preventScroll: true }), 500);
  }));
  f.addEventListener("input", e => e.target.classList.remove("yc-bad"));

  const msgOf = () => {
    const v = n => (f.elements[n].value || "").trim();
    const L = ["Chào Dyego Travel, mình cần " + (dv === "tour" ? "tư vấn tour trọn gói:" : "báo giá vé máy bay:")];
    if (dv === "tour") {
      L.push("- Điểm đến: " + v("tden"));
      if (v("tdi")) L.push("- Khởi hành từ: " + v("tdi"));
      L.push("- Ngày khởi hành: " + vn(v("tngay")) + ", " + v("tsongay") + " ngày");
      L.push("- Số khách: " + v("tnl") + " người lớn" + (+v("tte") ? ", " + v("tte") + " trẻ em" : ""));
      L.push("- Loại tour: " + v("tloai"), "- Khách sạn: " + v("tks"), "- Phương tiện: " + v("tpt"), "- Ngân sách mỗi người: " + v("tns"));
    } else {
      const one = v("kieu") === "Một chiều";
      L.push("- " + v("kieu") + ": " + v("di") + " → " + v("den"));
      L.push("- Ngày đi: " + vn(v("ngaydi")) + (one ? "" : ", ngày về: " + vn(v("ngayve"))));
      L.push("- Hành khách: " + v("nl") + " người lớn" + (+v("te") ? ", " + v("te") + " trẻ em" : "") + (+v("eb") ? ", " + v("eb") + " em bé" : ""));
      L.push("- Hạng ghế: " + v("hang"), "- Hãng bay: " + v("hangbay"), "- Hành lý ký gửi: " + v("hanhly"), "- Giờ bay: " + v("gio"));
    }
    L.push("- Họ tên: " + v("ten"), "- SĐT/Zalo: " + v("sdt"));
    if (v("email")) L.push("- Email: " + v("email"));
    if (v("ghichu")) L.push("- Yêu cầu đặc biệt: " + v("ghichu"));
    return L.join("\n");
  };
  const copy = t => { try { if (navigator.clipboard) return navigator.clipboard.writeText(t).then(() => true, () => fallback(t)); } catch (_) {} return Promise.resolve(fallback(t)); };
  const fallback = t => { const a = document.createElement("textarea"); a.value = t; a.style.position = "fixed"; a.style.opacity = "0"; document.body.append(a); a.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (_) {} a.remove(); return ok; };

  f.addEventListener("submit", e => {
    e.preventDefault();
    const bad = [...f.querySelectorAll("[required]")].filter(i => !i.disabled && !i.closest("[hidden]") && !i.value.trim());
    const err = $("ycErr");
    f.querySelectorAll(".yc-bad").forEach(x => x.classList.remove("yc-bad"));
    if (dv === "ve-may-bay" && !f.elements.ngayve.disabled && f.elements.ngayve.value && f.elements.ngayve.value < f.elements.ngaydi.value) bad.push(f.elements.ngayve);
    if (bad.length) {
      bad.forEach(i => i.classList.add("yc-bad"));
      err.textContent = "Bạn điền giúp các ô có dấu * còn trống hoặc chưa đúng: " + bad.map(i => i.parentElement.firstChild.textContent.replace("*", "").trim()).join(", ") + ".";
      err.hidden = false; bad[0].focus(); return;
    }
    err.hidden = true;
    const m = msgOf();
    $("ycMsg").textContent = m;
    const zalo = document.querySelector('[data-link="zalo"]').href;
    $("ycZalo").href = zalo;
    const mail = (typeof CONTACT !== "undefined" && CONTACT.email) || "dyegotravel@gmail.com";
    const sub = dv === "tour" ? "Yêu cầu tour trọn gói" : "Yêu cầu báo giá vé máy bay";
    $("ycMail").href = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ? "mailto:" + mail + "?subject=" + encodeURIComponent(sub) + "&body=" + encodeURIComponent(m) : "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(mail) + "&su=" + encodeURIComponent(sub) + "&body=" + encodeURIComponent(m);
    copy(m).then(ok => { $("ycCopied").textContent = ok ? "Nội dung yêu cầu đã được chép. Khi Zalo mở ra, chạm giữ vào ô chat, chọn Dán rồi bấm Gửi." : "Máy chưa cho chép tự động. Bạn bấm Chép lại nội dung, hoặc tự chọn và chép đoạn bên dưới, rồi dán vào Zalo và bấm Gửi."; });
    $("ycDone").hidden = false; $("ycZalo").focus();
  });
  $("ycCopy").addEventListener("click", () => copy($("ycMsg").textContent).then(ok => { $("ycCopy").textContent = ok ? "Đã chép" : "Chưa chép được"; setTimeout(() => $("ycCopy").textContent = "Chép lại nội dung", 1800); }));
  const close = () => { $("ycDone").hidden = true; };
  $("ycClose").addEventListener("click", close);
  $("ycDone").addEventListener("click", e => { if (e.target === $("ycDone")) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
})();

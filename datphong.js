/* Tìm phòng theo ngày: ngày nhận phòng, số đêm, số khách, số phòng.
   Dùng chung cho trang danh sách và trang chi tiết. Giá theo ngày lấy từ data/gia-mua.js (nếu nơi đó có bảng giá theo mùa). */
const DP = (() => {
  const KEY = "dp";
  const pad = n => String(n).padStart(2, "0");
  const iso = t => t.getFullYear() + "-" + pad(t.getMonth() + 1) + "-" + pad(t.getDate());
  const parse = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ""); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; };
  const addDays = (t, k) => { const x = new Date(t); x.setDate(x.getDate() + k); return x; };
  const dm = t => pad(t.getDate()) + "/" + pad(t.getMonth() + 1);
  const THU = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  const today = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };

  // Trạng thái: lấy từ địa chỉ trang trước, sau đó từ lần chọn gần nhất
  const q = new URLSearchParams(location.search);
  let saved = {}; try { saved = JSON.parse(sessionStorage.getItem(KEY) || "{}"); } catch (e) {}
  const num = (v, lo, hi, dflt) => { v = parseInt(v, 10); return isNaN(v) ? dflt : Math.min(hi, Math.max(lo, v)); };
  const st = {
    d: q.get("d") || saved.d || "",
    n: num(q.get("n") || saved.n, 1, 30, 1),
    a: num(q.get("a") || saved.a, 1, 40, 2),
    c: num(q.get("c") || saved.c, 0, 20, 0),
    r: num(q.get("r") || saved.r, 1, 20, 1)
  };
  if (st.d && (!parse(st.d) || parse(st.d) < today())) st.d = "";
  const subs = [];
  const set = o => { Object.assign(st, o); try { sessionStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} subs.forEach(f => f(st)); };
  const qs = () => st.d ? "&d=" + st.d + "&n=" + st.n + "&a=" + st.a + "&c=" + st.c + "&r=" + st.r : "";

  // Mùa giá của một đêm
  const inRange = (t, [a, b]) => t >= parse(a) && t <= parse(b);
  const season = (g, t) => {
    for (const [i, c] of g.lich) {
      if (c.d && !c.d.some(r => inRange(t, r))) continue;
      if (c.m && !c.m.includes(t.getMonth() + 1)) continue;
      if (c.w && !c.w.includes(t.getDay())) continue;
      return i;
    }
    return 0;
  };
  const pick = (g, v, i, n) => Array.isArray(v) ? (n >= ((g.nguong || [])[i] || 2) ? v[1] : v[0]) : v;
  // Giá từng đêm và tổng cho một hạng phòng (giá đã nhân số phòng)
  const stay = (g, prices) => {
    const t0 = parse(st.d); if (!g || !t0 || !prices) return null;
    const nights = [];
    let est = false;
    for (let k = 0; k < st.n; k++) {
      const t = addDays(t0, k), i = season(g, t), day = g.ngay && g.ngay[iso(t)];
      if ((g.ngay && !day) || (g.tu && iso(t) < g.tu) || (g.den && iso(t) > g.den) || (g.tam || []).some(([a, b]) => iso(t) >= a && iso(t) <= b)) est = true;
      nights.push({ t, i, p: day || pick(g, prices[i], i, st.n) });
    }
    // Số đêm tối thiểu: lấy mức cao nhất của các đêm trong kỳ
    let need = 0;
    if (g.minDem) nights.forEach(x => { const d = iso(x.t); let m = g.minDem.mac || 0; if ((g.minDem.w || []).includes(x.t.getDay())) m = Math.max(m, g.minDem.wn || 2); (g.minDem.ky || []).forEach(([a, b, n]) => { if (d >= a && d <= b) m = Math.max(m, n); }); need = Math.max(need, m); });
    return { nights, est, ask: nights.some(x => !x.p), need: need > st.n ? need : 0, total: nights.reduce((s, x) => s + x.p, 0) * st.r };
  };

  // Thanh tìm kiếm
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const opts = (sel, lo, hi, unit, v) => { for (let k = lo; k <= hi; k++) { const o = el("option", "", k + (unit ? " " + unit : "")); o.value = k; sel.append(o); } sel.value = v; };
  const field = (label, input) => { const f = el("label", "dp-f"); f.append(el("span", "", label), input); return f; };
  const bar = (box, { compact, go } = {}) => {
    const w = el("div", "dp-bar" + (compact ? " compact" : ""));
    const dIn = el("input"); dIn.type = "date"; dIn.min = iso(today()); dIn.value = st.d;
    const nS = el("select"); opts(nS, 1, 14, "đêm", st.n);
    const aS = el("select"); opts(aS, 1, 30, "người lớn", st.a);
    const cS = el("select"); opts(cS, 0, 10, "trẻ em", st.c);
    const rS = el("select"); opts(rS, 1, 10, "phòng", st.r);
    w.append(field("Ngày nhận phòng", dIn), field("Số đêm", nS), field("Người lớn", aS), field("Trẻ em", cS), field("Số phòng", rS));
    if (go) {
      const gb = el("button", "btn btn-main dp-go");
      gb.type = "button";
      gb.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
      gb.append(document.createTextNode(go.label || "Tìm phòng"));
      gb.addEventListener("click", go.fn);
      const f = el("label", "dp-f dp-gof"); f.append(el("span", "", "\u00a0"), gb); w.append(f);
    }
    const out = el("div", "dp-out");
    const quick = el("div", "dp-quick");
    const sat = (() => { const t = today(); const k = (6 - t.getDay() + 7) % 7; return addDays(t, k); })();
    const tet = parse("2027-02-06");
    const chip = (label, d, n) => { const b = el("button", "dp-q", label); b.type = "button"; b.addEventListener("click", () => set({ d: iso(d), n })); return b; };
    quick.append(chip("Cuối tuần này · " + THU[sat.getDay()] + " " + dm(sat), sat, 1));
    if (tet >= today()) quick.append(chip("Tết Nguyên đán · mùng 1 " + dm(tet), tet, 2));
    const clr = el("button", "dp-q clr", "Xóa ngày"); clr.type = "button"; clr.addEventListener("click", () => set({ d: "" }));
    quick.append(clr);
    const sync = () => {
      dIn.value = st.d; nS.value = st.n; aS.value = st.a; cS.value = st.c; rS.value = st.r;
      clr.hidden = !st.d;
      const t = parse(st.d);
      out.textContent = t ? "Nhận phòng " + THU[t.getDay()] + " " + dm(t) + " · trả phòng " + THU[addDays(t, st.n).getDay()] + " " + dm(addDays(t, st.n)) + " · " + st.n + " đêm" : "Chọn ngày để xem giá theo ngày";
    };
    dIn.addEventListener("change", () => set({ d: dIn.value }));
    nS.addEventListener("change", () => set({ n: +nS.value }));
    aS.addEventListener("change", () => set({ a: +aS.value }));
    cS.addEventListener("change", () => set({ c: +cS.value }));
    rS.addEventListener("change", () => set({ r: +rS.value }));
    subs.push(sync); sync();
    box.append(w, quick, out);
  };
  const summary = () => {
    const t = parse(st.d);
    const g = st.a + " người lớn" + (st.c ? ", " + st.c + " trẻ em" : "") + ", " + st.r + " phòng";
    return t ? "Nhận phòng " + dm(t) + "/" + t.getFullYear() + ", " + st.n + " đêm, " + g : g;
  };
  return { st, set, on: f => subs.push(f), qs, stay, season, bar, summary, parse, dm, THU, iso };
})();

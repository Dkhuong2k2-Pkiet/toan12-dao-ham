/* sinh-cau-hoi.js — Câu hỏi SINH NGẪU NHIÊN (Toán 12, Chương I). Đáp án tính bằng số nguyên/phân số chính xác. */
(function (root) {
  'use strict';
  const rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const nz = (a, b) => { let v; do v = rint(a, b); while (v === 0); return v; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; };
  /** phân số tối giản {n,d}, d > 0 */
  const fr = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; };
  const frS = f => f.d === 1 ? String(f.n) : f.n + '/' + f.d;
  const frL = f => f.d === 1 ? String(f.n) : (f.n < 0 ? '-' : '') + '\\dfrac{' + Math.abs(f.n) + '}{' + f.d + '}';
  /** đa thức từ [[hệ số, bậc], ...] → chuỗi LaTeX */
  function pol(cs) {
    let s = '';
    cs.forEach(([c, p]) => {
      if (!c) return;
      const a = Math.abs(c), body = p === 0 ? String(a) : (a === 1 ? '' : String(a)) + (p === 1 ? 'x' : 'x^' + p);
      s += (c < 0 ? '-' : (s ? '+' : '')) + body;
    });
    return s || '0';
  }
  /** 4 phương án: đáp án (đứng đầu, game sẽ xáo trộn) + nhiễu khác nhau; mỗi phần tử là chuỗi hiển thị */
  function opts(ans, cands, mk) {
    const out = [ans];
    cands.forEach(c => { if (out.length < 4 && !out.includes(c)) out.push(c); });
    for (let i = 1; out.length < 4 && mk && i < 30; i++) [i, -i].forEach(k => { const c = mk(k); if (out.length < 4 && !out.includes(c)) out.push(c); });
    return out;
  }
  let counter = 0;
  const id = g => 'G-' + g + '-' + Date.now().toString(36) + (counter++).toString(36);

  /** hàm bậc ba y = x^3 - 3s x^2 + 3pq x + d có y' = 3(x-p)(x-q), p < q cùng tính chẵn lẻ, s=(p+q)/2 */
  function bacBa(m) {
    const R = [2, 3, 4][m - 1];
    let p, q;
    do { p = rint(-R, R); q = rint(-R, R); } while (q - p < 2 || (q - p) % 2 !== 0);
    const s = (p + q) / 2, d = rint(-5, 5);
    const c = [[1, 3], [-3 * s, 2], [3 * p * q, 1], [d, 0]];
    const f = x => x * x * x - 3 * s * x * x + 3 * p * q * x + d;
    return { p, q, s, d, f, tex: pol(c) };
  }

  const MAU = {
    'cuc-tri-bac3': { vung: 1, dang: 'cuc-tri', tao(m, nhanh) {
      const h = bacBa(m), dai = Math.random() < .5, x0 = dai ? h.p : h.q, y0 = h.f(x0), ten = dai ? 'cực đại' : 'cực tiểu';
      const base = { loiGiai: ['$y\'=3(x-' + (h.p < 0 ? '(' + h.p + ')' : h.p) + ')(x-' + (h.q < 0 ? '(' + h.q + ')' : h.q) + ')$, nên $y\'=0\\Leftrightarrow x=' + h.p + '$ hoặc $x=' + h.q + '$.',
        'Hệ số của $x^3$ dương: $y\'$ mang dấu $+,-,+$ qua hai nghiệm, nên $x=' + h.p + '$ là điểm cực đại và $x=' + h.q + '$ là điểm cực tiểu.'] };
      if (nhanh || m === 1 || Math.random() < .5) {
        const o = opts('$x=' + x0 + '$', ['$x=' + (dai ? h.q : h.p) + '$', '$x=' + (-x0) + '$', '$x=0$', '$x=' + (x0 + 1) + '$', '$x=' + (x0 - 1) + '$']);
        return { loai: 'trac-nghiem', de: 'Hàm số $y=' + h.tex + '$ đạt ' + ten + ' tại', phuongAn: o, dapAn: 'A', ...base,
          loiSai: 'Nhầm điểm cực đại với điểm cực tiểu.' };
      }
      return { loai: 'dien', de: 'Tìm giá trị ' + ten + ' của hàm số $y=' + h.tex + '$.', dapAn: String(y0), ...base,
        loiGiai: base.loiGiai.concat(['Giá trị ' + ten + ': $y(' + x0 + ')=' + y0 + '$.']), loiSai: 'Tính giá trị tại điểm cực trị còn lại.' };
    } },

    'don-dieu-bac3': { vung: 1, dang: 'don-dieu', tao(m, nhanh) {
      const h = bacBa(m);
      const giam = '$(' + h.p + ';' + h.q + ')$';
      const base = { loiGiai: ['$y\'=3(x-' + (h.p < 0 ? '(' + h.p + ')' : h.p) + ')(x-' + (h.q < 0 ? '(' + h.q + ')' : h.q) + ')$ và $y\'<0\\Leftrightarrow ' + h.p + '<x<' + h.q + '$.', 'Hàm số nghịch biến trên khoảng ' + giam + '.'] };
      if (nhanh || Math.random() < .5) {
        const o = opts(giam, ['$(-\\infty;' + h.p + ')$', '$(' + h.q + ';+\\infty)$', '$(' + h.p + ';+\\infty)$', '$(-\\infty;' + h.q + ')$']);
        return { loai: 'trac-nghiem', de: 'Hàm số $y=' + h.tex + '$ nghịch biến trên khoảng', phuongAn: o, dapAn: 'A', ...base, loiSai: 'Nhầm khoảng đồng biến với khoảng nghịch biến.' };
      }
      return { loai: 'dien', de: 'Hàm số $y=' + h.tex + '$ nghịch biến trên khoảng $(a;b)$. Tính $b-a$.', dapAn: String(h.q - h.p), ...base };
    } },

    'gtln-doan': { vung: 2, dang: 'gtln-gtnn', tao(m, nhanh) {
      const h = bacBa(m);
      let lo, hi;
      do { lo = rint(-5, 3); hi = rint(lo + 1, lo + 5); } while (hi - lo < 2);
      const pts = [lo, hi].concat([h.p, h.q].filter(x => x > lo && x < hi));
      const vals = pts.map(h.f), lon = Math.random() < .5;
      const ans = lon ? Math.max(...vals) : Math.min(...vals);
      const ten = lon ? 'lớn nhất' : 'nhỏ nhất';
      const lg = ['$y\'=3(x-' + (h.p < 0 ? '(' + h.p + ')' : h.p) + ')(x-' + (h.q < 0 ? '(' + h.q + ')' : h.q) + ')=0\\Leftrightarrow x=' + h.p + '$ hoặc $x=' + h.q + '$; chỉ xét các nghiệm thuộc $[' + lo + ';' + hi + ']$.',
        'Tính giá trị tại đầu mút và các nghiệm thuộc đoạn: ' + pts.map((x, i) => '$y(' + x + ')=' + vals[i] + '$').join(', ') + '.', 'Giá trị ' + ten + ' là $' + ans + '$.'];
      const de = 'Tìm giá trị ' + ten + ' của hàm số $y=' + h.tex + '$ trên đoạn $[' + lo + ';' + hi + ']$.';
      if (nhanh || Math.random() < .4) {
        const khac = vals.filter(v => v !== ans).map(String);
        const o = opts(String(ans), khac.concat([String(-ans), String(ans + 1), String(ans - 1), String(ans + 2)]));
        return { loai: 'trac-nghiem', de, phuongAn: o, dapAn: 'A', loiGiai: lg, loiSai: 'Quên so sánh giá trị tại các đầu mút của đoạn.' };
      }
      return { loai: 'dien', de, dapAn: String(ans), loiGiai: lg, loiSai: 'Quên so sánh giá trị tại các đầu mút của đoạn.' };
    } },

    'gtln-parabol': { vung: 2, dang: 'gtln-gtnn', tao(m, nhanh) {
      const a = pick(m === 1 ? [1, -1] : [1, -1, 2, -2]), hh = nz(-4, 4), k = nz(-6, 6);
      const tex = pol([[a, 2], [-2 * a * hh, 1], [a * hh * hh + k, 0]]), nho = a > 0;
      const bt = a + '(x' + (hh < 0 ? '+' + (-hh) : '-' + hh) + ')^2' + (k < 0 ? k : '+' + k);
      const lg = ['Biến đổi: $y=' + (a === 1 ? '' : a === -1 ? '-' : a) + '(x' + (hh < 0 ? '+' + (-hh) : '-' + hh) + ')^2' + (k < 0 ? k : '+' + k) + '$.',
        nho ? 'Vì $a>0$ nên $y\\ge ' + k + '$, dấu bằng khi $x=' + hh + '$.' : 'Vì $a<0$ nên $y\\le ' + k + '$, dấu bằng khi $x=' + hh + '$.', 'Giá trị ' + (nho ? 'nhỏ' : 'lớn') + ' nhất là $' + k + '$.'];
      const de = 'Tìm giá trị ' + (nho ? 'nhỏ' : 'lớn') + ' nhất của hàm số $y=' + tex + '$ trên $\\mathbb{R}$.';
      void bt;
      if (nhanh || Math.random() < .5) {
        const o = opts(String(k), [String(hh), String(-k), String(a * hh * hh + k), String(k + 1), String(k - 1), String(k + 2)]);
        return { loai: 'trac-nghiem', de, phuongAn: o, dapAn: 'A', loiGiai: lg, loiSai: 'Nhầm giá trị của hàm số với giá trị của $x$ tại điểm cực trị.' };
      }
      return { loai: 'dien', de, dapAn: String(k), loiGiai: lg, loiSai: 'Nhầm giá trị của hàm số với giá trị của $x$ tại điểm cực trị.' };
    } },

    'tiem-can-phan-thuc': { vung: 3, dang: 'tiem-can', tao(m, nhanh) {
      let a, b, c, d;
      do { a = nz(-4, 4); b = rint(-5, 5); c = nz(-3, 3); d = nz(-5, 5); } while (a * d - b * c === 0);
      const de0 = '$y=\\dfrac{' + pol([[a, 1], [b, 0]]) + '}{' + pol([[c, 1], [d, 0]]) + '}$';
      const tcd = fr(-d, c), tcn = fr(a, c), ngang = Math.random() < .5;
      const lg = ['Mẫu bằng $0$ khi $x=' + frL(tcd) + '$, còn tử khác $0$ tại đó (vì $ad-bc\\ne 0$): tiệm cận đứng $x=' + frL(tcd) + '$.',
        '$\\lim_{x\\to\\pm\\infty}y=\\dfrac{' + a + '}{' + c + '}=' + frL(tcn) + '$: tiệm cận ngang $y=' + frL(tcn) + '$.'];
      const loiSai = 'Nhầm tiệm cận đứng với tiệm cận ngang.';
      if (ngang) {
        if (nhanh || Math.random() < .5) {
          const o = opts('$y=' + frL(tcn) + '$', ['$y=' + frL(tcd) + '$', '$y=' + frL(fr(-a, c)) + '$', '$y=' + frL(fr(d, c)) + '$', '$y=' + frL(fr(c, a)) + '$', '$y=' + frL(fr(tcn.n + tcn.d, tcn.d)) + '$'], k => '$y=' + frL(fr(tcn.n + k * tcn.d, tcn.d)) + '$');
          return { loai: 'trac-nghiem', de: 'Tiệm cận ngang của đồ thị hàm số ' + de0 + ' là', phuongAn: o, dapAn: 'A', loiGiai: lg, loiSai };
        }
        return { loai: 'dien', de: 'Đồ thị hàm số ' + de0 + ' có tiệm cận ngang $y=y_0$. Tìm $y_0$.', dapAn: frS(tcn), loiGiai: lg, loiSai };
      }
      if (nhanh || Math.random() < .5) {
        const o = opts('$x=' + frL(tcd) + '$', ['$x=' + frL(tcn) + '$', '$x=' + frL(fr(d, c)) + '$', '$x=' + frL(fr(-c, d || 1)) + '$', '$x=' + frL(fr(tcd.n + tcd.d, tcd.d)) + '$', '$x=' + frL(fr(tcd.n - tcd.d, tcd.d)) + '$'], k => '$x=' + frL(fr(tcd.n + k * tcd.d, tcd.d)) + '$');
        return { loai: 'trac-nghiem', de: 'Tiệm cận đứng của đồ thị hàm số ' + de0 + ' là', phuongAn: o, dapAn: 'A', loiGiai: lg, loiSai };
      }
      return { loai: 'dien', de: 'Đồ thị hàm số ' + de0 + ' có tiệm cận đứng $x=x_0$. Tìm $x_0$.', dapAn: frS(tcd), loiGiai: lg, loiSai };
    } },

    'tiem-can-xien': { vung: 3, dang: 'tiem-can', tao(m, nhanh) {
      const mm = nz(-4, 4), n = nz(-3, 3), r = nz(-4, 4);
      const tu = pol([[1, 2], [mm - n, 1], [-mm * n + r, 0]]), mau = pol([[1, 1], [-n, 0]]);
      const dx = x => 'y=x' + (x > 0 ? '+' + x : x < 0 ? String(x) : '');
      const lg = ['Chia đa thức: $x^2' + (mm - n === 0 ? '' : (mm - n > 0 ? '+' : '') + (mm - n === 1 ? '' : mm - n === -1 ? '-' : mm - n) + 'x') + (r - mm * n === 0 ? '' : (r - mm * n > 0 ? '+' : '') + (r - mm * n)) + '=(x' + (-n > 0 ? '+' + (-n) : '-' + n) + ')(x' + (mm > 0 ? '+' + mm : '-' + (-mm)) + ')' + (r > 0 ? '+' : '') + r + '$.',
        'Vậy $y=x' + (mm > 0 ? '+' + mm : '-' + (-mm)) + (r > 0 ? '+' : '-') + '\\dfrac{' + Math.abs(r) + '}{' + mau + '}$; phần phân thức tiến về $0$ khi $x\\to\\pm\\infty$.', 'Tiệm cận xiên: $' + dx(mm) + '$.'];
      const de0 = '$y=\\dfrac{' + tu + '}{' + mau + '}$';
      if (nhanh || Math.random() < .5) {
        const o = opts('$' + dx(mm) + '$', ['$' + dx(-mm) + '$', '$' + dx(n) + '$', '$' + dx(-n) + '$', '$' + dx(mm + 1) + '$', '$' + dx(mm - 1) + '$']);
        return { loai: 'trac-nghiem', de: 'Tiệm cận xiên của đồ thị hàm số ' + de0 + ' là', phuongAn: o, dapAn: 'A', loiGiai: lg, loiSai: 'Quên đổi dấu khi chia đa thức.' };
      }
      return { loai: 'dien', de: 'Tiệm cận xiên của đồ thị hàm số ' + de0 + ' có dạng $y=ax+b$. Tính $a+b$.', dapAn: String(1 + mm), loiGiai: lg, loiSai: 'Quên đổi dấu khi chia đa thức.' };
    } },

    'thuc-te-hop': { vung: 5, dang: 'thuc-te', tao(m, nhanh) {
      const k = rint(1, m + 2), a = 6 * k, x = k, V = 16 * k * k * k, tim = Math.random() < .5;
      const de0 = 'Từ một tấm tôn hình vuông cạnh $' + a + '$ cm, cắt bỏ bốn hình vuông nhỏ cạnh $x$ cm ở bốn góc rồi gập thành hộp không nắp. Thể tích hộp là $V(x)=x(' + a + '-2x)^2$ với $0<x<' + (a / 2) + '$. ';
      const lg = ['$V\'(x)=(' + a + '-2x)(' + a + '-6x)$, nên $V\'(x)=0\\Leftrightarrow x=' + k + '$ (loại $x=' + (a / 2) + '$).', '$V\'$ đổi dấu từ $+$ sang $-$ tại $x=' + k + '$ nên $V$ lớn nhất tại $x=' + k + '$.', 'Thể tích lớn nhất: $V(' + k + ')=' + k + '\\cdot ' + (a - 2 * k) + '^2=' + V + '$ (cm³).'];
      const ans = tim ? x : V, de = de0 + (tim ? 'Tìm $x$ để thể tích lớn nhất.' : 'Thể tích lớn nhất của hộp là bao nhiêu cm³?');
      const loiSai = 'Quên điều kiện của $x$ hoặc nhầm giá trị của $x$ với thể tích.';
      if (nhanh || Math.random() < .4) {
        const o = opts(String(ans), tim ? [String(a / 2), String(2 * k), String(V), String(k + 1), String(k + 2)] : [String(k), String(a * a / 4 * 0 + 2 * V), String(V + a), String(V - a), String(a * a * k)]);
        return { loai: 'trac-nghiem', de, phuongAn: o, dapAn: 'A', loiGiai: lg, loiSai };
      }
      return { loai: 'dien', de, dapAn: String(ans), donVi: tim ? 'cm' : 'cm³', loiGiai: lg, loiSai };
    } },

    'thuc-te-hang-rao': { vung: 5, dang: 'thuc-te', tao(m, nhanh) {
      const t = rint(5, 12 + 4 * m), L = 4 * t, S = t * t;
      const lg = ['Gọi chiều dài là $x$ thì chiều rộng là $' + (L / 2) + '-x$, với $0<x<' + (L / 2) + '$.', '$S(x)=x(' + (L / 2) + '-x)=-x^2+' + (L / 2) + 'x$, đạt lớn nhất tại $x=' + t * 2 / 2 * 1 + '$ ... ' ];
      lg[1] = '$S(x)=x(' + (L / 2) + '-x)=-x^2+' + (L / 2) + 'x$ đạt lớn nhất khi $x=' + (L / 4) + '$.';
      lg.push('$S(' + (L / 4) + ')=' + (L / 4) + '\\cdot ' + (L / 4) + '=' + S + '$ (m²).');
      const de = 'Bác An có $' + L + '$ m hàng rào, muốn rào một mảnh đất hình chữ nhật (dùng hết hàng rào). Diện tích lớn nhất của mảnh đất là bao nhiêu mét vuông?';
      const loiSai = 'Lấy diện tích hình chữ nhật có chiều dài bằng nửa chu vi.';
      if (nhanh || Math.random() < .4) {
        const o = opts(String(S), [String(L / 4), String(L * L / 8), String(L / 2), String(2 * S), String(S + 1)]);
        return { loai: 'trac-nghiem', de, phuongAn: o, dapAn: 'A', loiGiai: lg, loiSai };
      }
      return { loai: 'dien', de, dapAn: String(S), donVi: 'm²', loiGiai: lg, loiSai };
    } },

    'thuc-te-loi-nhuan': { vung: 5, dang: 'thuc-te', tao(m, nhanh) {
      const h = rint(5, 10 + 5 * m), c = rint(1, h * h - 1), P = h * h - c;
      const hs = String(2 * h);
      const de = 'Lợi nhuận của một cửa hàng khi bán $x$ sản phẩm là $P(x)=-x^2+' + hs + 'x' + (-c < 0 ? '-' + c : '+' + (-c)) + '$ (triệu đồng). Lợi nhuận lớn nhất là bao nhiêu triệu đồng?';
      const lg = ['$P\'(x)=-2x+' + hs + '=0\\Leftrightarrow x=' + h + '$.', '$P\'$ đổi dấu từ $+$ sang $-$ tại $x=' + h + '$.', '$P(' + h + ')=-' + h * h + '+' + 2 * h * h + '-' + c + '=' + P + '$ (triệu đồng).'];
      const loiSai = 'Lấy giá trị của $x$ làm lợi nhuận.';
      if (nhanh || Math.random() < .5) {
        const o = opts(String(P), [String(h), String(2 * h), String(P + c), String(P + 1), String(P - 1)]);
        return { loai: 'trac-nghiem', de, phuongAn: o, dapAn: 'A', loiGiai: lg, loiSai };
      }
      return { loai: 'dien', de, dapAn: String(P), donVi: 'triệu đồng', loiGiai: lg, loiSai };
    } }
  };

  /** Sinh một câu. vung: 1..5 (5 = trộn tất cả), muc 1..3, nhanh = chỉ trắc nghiệm (Đấu trí) */
  function sinh(vung, muc, nhanh, tenMau) {
    const ds = Object.keys(MAU).filter(k => tenMau ? k === tenMau : (vung === 5 || MAU[k].vung === vung));
    const ten = pick(ds), mau = MAU[ten];
    let q = mau.tao(muc, nhanh);
    if (nhanh && q.loai !== 'trac-nghiem') q = mau.tao(muc, true);
    return Object.assign({ id: id(ten), vung: mau.vung, dang: mau.dang, muc, sinh: ten }, q);
  }
  root.SINH_CAU_HOI = { sinh, MAU, danhSach: Object.keys(MAU) };
})(typeof window !== 'undefined' ? window : globalThis);

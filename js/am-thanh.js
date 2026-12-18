/* am-thanh.js — Âm thanh tổng hợp bằng Web Audio API (không cần file âm thanh).
   CHỈNH ÂM LƯỢNG: sửa hai số ngay bên dưới (1.0 = mức chuẩn; tăng lên để to hơn, ví dụ 2.0). */
(function (root) {
  'use strict';
  const AM_LUONG_CHUNG = 1.8;   // âm lượng tổng (hiệu ứng + nhạc)
  const AM_LUONG_NHAC  = 0.7;   // nhạc nền so với hiệu ứng (0.3 = nhỏ, 1.0 = to bằng hiệu ứng)

  /* HAI CÁCH PHÁT TIẾNG: cách 1 = Web Audio (mặc định); cách 2 = dự phòng (tạo sẵn tệp WAV rồi phát bằng thẻ audio).
     Nếu máy không nghe được cách 1, bấm nút 🔧 ở góc màn hình để thử và chuyển sang cách 2. */
  let ctx = null, master = null, musicGain = null, musicTimer = null, rec = null, nhac2 = null;
  const st = { tat: false, nhac: false, cach: 1 };
  try { const s = JSON.parse(localStorage.getItem('htq-am-thanh') || '{}'); st.tat = !!s.tat; st.nhac = !!s.nhac; st.cach = s.cach === 2 ? 2 : 1; } catch (e) {}
  const save = () => { try { localStorage.setItem('htq-am-thanh', JSON.stringify(st)); } catch (e) {} };

  function ac() {
    if (!ctx) {
      const AC = root.AudioContext || root.webkitAudioContext; if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = AM_LUONG_CHUNG;
      // bộ nén chống méo tiếng khi nhiều âm chồng lên nhau và khi tăng âm lượng
      const nen = ctx.createDynamicsCompressor();
      nen.threshold.value = -10; nen.knee.value = 12; nen.ratio.value = 10; nen.attack.value = 0.003; nen.release.value = 0.2;
      master.connect(nen); nen.connect(ctx.destination);
    }
    if (ctx.state !== 'running') { try { ctx.resume(); } catch (e) {} }
    return ctx;
  }
  /** một nốt: tần số, bắt đầu sau t giây, độ dài, kiểu sóng, âm lượng */
  function tone(f, t, len, type, vol, slideTo, dest) {
    if (rec) { rec.push({ k: 't', f, t: t || 0, len, type: type || 'sine', vol: (vol || 0.3) * (dest ? AM_LUONG_NHAC : 1), slide: slideTo }); return; }
    const c = ac(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + (t || 0);
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + len);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol || 0.3, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + len);
    o.connect(g); g.connect(dest || master); o.start(t0); o.stop(t0 + len + 0.05);
  }
  function noise(t, len, vol, hp) {
    if (rec) { rec.push({ k: 'n', t: t || 0, len, vol: vol || 0.2, hp: hp || 800 }); return; }
    const c = ac(); if (!c) return;
    const b = c.createBuffer(1, Math.floor(c.sampleRate * len), c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = c.createBufferSource(), g = c.createGain(), fl = c.createBiquadFilter();
    fl.type = 'highpass'; fl.frequency.value = hp || 800; s.buffer = b; g.gain.value = vol || 0.2;
    s.connect(fl); fl.connect(g); g.connect(master); s.start(c.currentTime + (t || 0));
  }
  const N = n => 440 * Math.pow(2, (n - 69) / 12); // số MIDI → Hz

  const SFX = {
    bam:     () => tone(660, 0, 0.06, 'triangle', 0.18),
    chon:    () => { tone(520, 0, 0.05, 'square', 0.08); tone(780, 0.04, 0.06, 'square', 0.06); },
    tha:     () => tone(330, 0, 0.08, 'triangle', 0.15, 440),
    dung:    () => { [72, 76, 79].forEach((n, i) => tone(N(n), i * 0.07, 0.18, 'triangle', 0.25)); },
    sai:     () => { tone(220, 0, 0.18, 'sawtooth', 0.12, 150); tone(160, 0.12, 0.25, 'sawtooth', 0.1, 110); },
    danh:    () => { noise(0, 0.12, 0.35, 1200); tone(180, 0, 0.12, 'square', 0.15, 80); },
    biDanh:  () => { noise(0, 0.2, 0.3, 300); tone(140, 0, 0.3, 'sawtooth', 0.15, 60); },
    xu:      () => { tone(N(88), 0, 0.07, 'square', 0.08); tone(N(93), 0.06, 0.16, 'square', 0.08); },
    combo:   () => { [76, 79, 83, 88].forEach((n, i) => tone(N(n), i * 0.05, 0.12, 'square', 0.09)); },
    lenCap:  () => { [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => tone(N(n), i * 0.07, 0.22, 'triangle', 0.22)); },
    sao:     () => tone(N(84), 0, 0.25, 'sine', 0.2, N(96)),
    moKhoa:  () => { tone(N(67), 0, 0.1, 'triangle', 0.2); tone(N(74), 0.08, 0.1, 'triangle', 0.2); tone(N(79), 0.16, 0.3, 'triangle', 0.2); },
    hoiMau:  () => { [67, 71, 74, 79].forEach((n, i) => tone(N(n), i * 0.06, 0.2, 'sine', 0.2)); },
    tichTac: () => tone(1200, 0, 0.03, 'square', 0.05),
    hetGio:  () => { tone(440, 0, 0.15, 'square', 0.12); tone(330, 0.15, 0.15, 'square', 0.12); tone(220, 0.3, 0.4, 'square', 0.12); },
    thang:   () => { [60, 64, 67, 72, 67, 72, 76, 79, 84].forEach((n, i) => tone(N(n), i * 0.09, 0.3, 'triangle', 0.22)); },
    thangBoss: () => {
      [[60, 64, 67], [65, 69, 72], [67, 71, 74], [72, 76, 79, 84]].forEach((ch, i) => ch.forEach(n => tone(N(n), i * 0.28, i === 3 ? 0.9 : 0.3, 'triangle', 0.13)));
      noise(1.0, 0.5, 0.15, 3000);
    },
    thua:    () => { [67, 63, 60, 55].forEach((n, i) => tone(N(n), i * 0.18, 0.3, 'triangle', 0.18)); },
    bossVao: () => { tone(N(40), 0, 0.8, 'sawtooth', 0.15, N(35)); tone(N(47), 0.1, 0.7, 'sawtooth', 0.1, N(42)); noise(0, 0.6, 0.15, 200); },
    trang:   () => tone(500, 0, 0.12, 'sine', 0.08, 800),
    huyHieu: () => { [79, 84, 88, 91].forEach((n, i) => tone(N(n), i * 0.08, 0.3, 'sine', 0.18)); }
  };

  /* Nhạc nền nhẹ (tuỳ chọn) — vòng giai điệu ngũ cung */
  const MELODY = [72, 74, 76, 79, 76, 74, 72, 69, 67, 69, 72, 74, 76, 74, 72, 72];
  const BASS = [48, 48, 45, 45, 41, 41, 43, 43];
  function startMusic() {
    if (st.tat || !st.nhac) return;
    if (st.cach === 2) return batNhac2();
    if (musicTimer || !ac()) return;
    musicGain = ctx.createGain(); musicGain.gain.value = AM_LUONG_NHAC; musicGain.connect(master);
    let i = 0;
    const step = () => {
      tone(N(MELODY[i % MELODY.length]), 0, 0.28, 'triangle', 0.3, null, musicGain);
      if (i % 2 === 0) tone(N(BASS[(i / 2) % BASS.length]), 0, 0.5, 'sine', 0.4, null, musicGain);
      i++;
    };
    step(); musicTimer = setInterval(step, 300);
  }
  function stopMusic() { clearInterval(musicTimer); musicTimer = null; if (musicGain) { try { musicGain.disconnect(); } catch (e) {} musicGain = null; } }


  /* ---------- Cách 2 (dự phòng): dựng tệp WAV bằng JavaScript rồi phát bằng thẻ audio ---------- */
  const wavCache = {};
  function dungWav(events, dur) {
    const sr = 22050, n = Math.ceil(sr * dur), out = new Float32Array(n);
    events.forEach(e => {
      const s0 = Math.floor(e.t * sr), m = Math.floor(e.len * sr);
      if (e.k === 't') {
        let ph = 0;
        for (let i = 0; i < m && s0 + i < n; i++) {
          const t = i / sr, f = e.slide ? e.f * Math.pow(e.slide / e.f, t / e.len) : e.f; ph += f / sr; const p = ph % 1;
          const w = e.type === 'square' ? (p < 0.5 ? 1 : -1) : e.type === 'sawtooth' ? 2 * p - 1 : e.type === 'triangle' ? 4 * Math.abs(p - 0.5) - 1 : Math.sin(2 * Math.PI * p);
          const a = t < 0.012 ? e.vol * t / 0.012 : e.vol * Math.pow(0.0001 / e.vol, (t - 0.012) / (e.len - 0.012));
          out[s0 + i] += w * a;
        }
      } else {
        const a = Math.exp(-2 * Math.PI * e.hp / sr); let prev = 0, pin = 0;
        for (let i = 0; i < m && s0 + i < n; i++) { const x = (Math.random() * 2 - 1) * (1 - i / m), y = a * (prev + x - pin); pin = x; prev = y; out[s0 + i] += y * e.vol; }
      }
    });
    const buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf), w4 = (o, t) => { for (let i = 0; i < 4; i++) v.setUint8(o + i, t.charCodeAt(i)); };
    w4(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w4(8, 'WAVE'); w4(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w4(36, 'data'); v.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.round(Math.tanh(out[i] * AM_LUONG_CHUNG) * 32000), true);
    return { url: URL.createObjectURL(new Blob([buf], { type: 'audio/wav' })), buf };
  }
  function ghi(fn, dur) { rec = []; try { fn(); } finally { const r = rec; rec = null; return dungWav(r, dur); } }
  function wavSfx(ten) {
    if (!wavCache[ten]) { let r; rec = []; try { SFX[ten](); } catch (e) {} const ev = rec; rec = null;
      const dur = Math.max(0.2, ev.reduce((m, e) => Math.max(m, e.t + e.len), 0) + 0.1); wavCache[ten] = dungWav(ev, dur).url; }
    return wavCache[ten];
  }
  function phat2(ten) { try { const a = new Audio(wavSfx(ten)); a.volume = 1; const p = a.play(); if (p && p.catch) p.catch(e => console.warn('Am thanh (cach 2) bi chan:', e && e.message)); } catch (e) { console.warn('Am thanh (cach 2) loi:', e); } }
  function batNhac2() {
    if (nhac2) return;
    if (!wavCache.__nhac) {
      const ev = []; rec = ev;
      for (let i = 0; i < 16; i++) { tone(N(MELODY[i]), i * 0.3, 0.28, 'triangle', 0.3, null, 1); if (i % 2 === 0) tone(N(BASS[i / 2 % BASS.length]), i * 0.3, 0.5, 'sine', 0.4, null, 1); }
      rec = null; wavCache.__nhac = dungWav(ev, 4.9).url;
    }
    nhac2 = new Audio(wavCache.__nhac); nhac2.loop = true; nhac2.volume = 1;
    const p = nhac2.play(); if (p && p.catch) p.catch(e => { console.warn('Nhac (cach 2) bi chan:', e && e.message); nhac2 = null; });
  }
  function tatNhac2() { if (nhac2) { try { nhac2.pause(); } catch (e) {} nhac2 = null; } }

  root.AmThanh = {
    phat(ten) { if (st.tat || !SFX[ten]) return; if (st.cach === 2) return phat2(ten); try { SFX[ten](); } catch (e) { console.warn('Am thanh loi:', e); } },
    get tat() { return st.tat; },
    get nhac() { return st.nhac; },
    batTat() { st.tat = !st.tat; save(); if (st.tat) { stopMusic(); tatNhac2(); } else { startMusic(); this.phat('bam'); } return st.tat; },
    batTatNhac() { st.nhac = !st.nhac; save(); if (st.nhac) startMusic(); else { stopMusic(); tatNhac2(); } return st.nhac; },
    /** gọi sau lần chạm đầu tiên của người chơi (trình duyệt chỉ cho phát âm thanh sau thao tác) */
    moKhoa() { if (st.cach === 1) ac(); startMusic(); }
  };

  /* Mở khoá âm thanh ở mọi kiểu chạm (điện thoại cần 'touchend' hoặc 'click'); tự chuyển sang cách 2 nếu Web Audio không chạy được. */
  if (typeof document !== 'undefined') {
    const EV = ['pointerdown', 'touchend', 'click', 'keydown'];
    const bo = () => EV.forEach(ev => document.removeEventListener(ev, mo, true));
    function mo() {
      if (st.tat) return;
      if (st.cach === 2) { startMusic(); bo(); return; }
      ac(); startMusic();
      if (ctx && ctx.state === 'running') { bo(); return; }
      setTimeout(() => { // Web Audio vẫn chưa chạy sau thao tác của người dùng: chuyển sang cách 2
        if (st.cach === 1 && ctx && ctx.state !== 'running') { st.cach = 2; save(); stopMusic(); startMusic(); console.warn('Web Audio khong chay, chuyen sang cach 2'); }
      }, 700);
    }
    EV.forEach(ev => document.addEventListener(ev, mo, true));
    document.addEventListener('visibilitychange', () => { if (!document.hidden && ctx && ctx.state !== 'running') { try { ctx.resume(); } catch (e) {} } });

    /* ---------- Nút 🔧 kiểm tra âm thanh (góc trái, phía trên thanh điều hướng) ---------- */
    const dung = () => {
      if (document.getElementById('am-kt-nut')) return;
      const el = (tag, css, html) => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (html != null) e.innerHTML = html; return e; };
      const nut = el('button', 'position:fixed;left:8px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:80;width:38px;height:38px;border-radius:50%;border:2px solid #2b2350;background:#fff;font-size:18px;opacity:.75;cursor:pointer;padding:0', '🔧');
      nut.id = 'am-kt-nut'; nut.type = 'button'; nut.setAttribute('aria-label', 'Kiểm tra âm thanh'); nut.title = 'Kiểm tra âm thanh';
      document.body.appendChild(nut);
      nut.onclick = () => {
        const v = el('div', 'position:fixed;inset:0;z-index:90;background:rgba(28,22,54,.6);display:grid;place-items:center;padding:16px');
        const hop = el('div', 'background:#fffaf0;border:4px solid #2b2350;border-radius:20px;padding:16px;max-width:380px;width:100%;font:15px/1.5 Nunito,system-ui,sans-serif;color:#2b2350');
        const bt = (chu, fn) => { const b = el('button', 'font:inherit;font-weight:800;margin:4px 4px 0 0;padding:8px 12px;border:2px solid #2b2350;border-radius:10px;background:#ffc233;cursor:pointer', chu); b.type = 'button'; b.onclick = fn; return b; };
        const tt = el('p', 'margin:6px 0');
        const hien = () => { tt.innerHTML = 'Âm thanh: <b>' + (st.tat ? 'đang TẮT (bấm nút loa 🔊 ở đầu màn hình để bật)' : 'bật') + '</b><br>Nhạc nền: <b>' + (st.nhac ? 'bật' : 'tắt') + '</b><br>Cách đang dùng: <b>' + st.cach + '</b> ' + (st.cach === 1 ? '(Web Audio' + (ctx ? ', trạng thái: ' + ctx.state : '') + ')' : '(dự phòng)'); };
        hien();
        hop.appendChild(el('h3', 'margin:0 0 6px;font-size:18px', '🔧 Kiểm tra âm thanh'));
        hop.appendChild(tt);
        hop.appendChild(el('p', 'margin:6px 0;font-size:13px', 'Bấm hai nút thử bên dưới. Nút nào nghe được tiếng thì bấm "Dùng cách" tương ứng.'));
        hop.appendChild(bt('▶ Thử cách 1', () => { try { if (ac()) SFX.dung(); } catch (e) { console.warn(e); } hien(); }));
        hop.appendChild(bt('▶ Thử cách 2', () => { phat2('dung'); }));
        hop.appendChild(el('br'));
        hop.appendChild(bt('Dùng cách 1', () => { st.cach = 1; save(); tatNhac2(); stopMusic(); startMusic(); hien(); }));
        hop.appendChild(bt('Dùng cách 2', () => { st.cach = 2; save(); stopMusic(); startMusic(); hien(); }));
        hop.appendChild(el('p', 'margin:8px 0 0;font-size:12.5px;color:#6b6790', 'Vẫn không nghe: tăng âm lượng máy; kiểm tra tab trình duyệt có bị tắt tiếng (biểu tượng loa gạch chéo trên tab); iPhone: gạt công tắc im lặng bên cạnh máy; thử tắt tai nghe Bluetooth.'));
        hop.appendChild(bt('Đóng', () => v.remove()));
        v.appendChild(hop); v.onclick = e => { if (e.target === v) v.remove(); };
        document.body.appendChild(v);
      };
    };
    if (document.body) dung(); else document.addEventListener('DOMContentLoaded', dung);
  }
})(window);

'use strict';
// Divulgação: textos, links e artes prontas para redes sociais (usado no painel e na página de inscrição)
var DIV = (function () {
  var RAIZ = new URL('./', location.href).href, MES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'], SEM = ['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
  function d(s) { s = String(s || '').slice(0, 10).split('-'); return s.length === 3 ? new Date(+s[0], +s[1] - 1, +s[2]) : null; }
  function dataTxt(f) { var a = d(f.dataInicio), b = d(f.dataFim) || a; if (!a) return ''; if (+a === +b) return a.getDate() + ' de ' + MES[a.getMonth()] + ', ' + SEM[a.getDay()]; var jun = (b - a) < 1.5 * 864e5 ? ' e ' : ' a '; return a.getMonth() === b.getMonth() ? a.getDate() + jun + b.getDate() + ' de ' + MES[a.getMonth()] : a.getDate() + ' de ' + MES[a.getMonth()] + jun + b.getDate() + ' de ' + MES[b.getMonth()]; }
  function curta(s) { return String(s || '').slice(0, 10).split('-').reverse().slice(0, 2).join('/'); }
  function hoje() { return new Date(Date.now() - 108e5).toISOString().slice(0, 10); }
  function prazo(f) { var p = String(f.inscFim || f.dataInscricaoFim || '').slice(0, 10); return p && p >= hoje() ? p : ''; }
  // Página com prévia própria do evento (criada pela rotina .github/workflows/previa.yml). Enquanto ela não existe, vale o link direto
  function achaPrevia(f) { if (!f.id) return Promise.resolve(false); var u = new URL('../inscricao/' + encodeURIComponent(f.id) + '/', RAIZ).href; return fetch(u, { method:'HEAD', cache:'no-store' }).then(function (r) { if (r.ok) f.previa = u; return r.ok; }, function () { return false; }); }
  function link(f) { return f.previa || direto(f); }
  function direto(f) { return !f.id ? RAIZ : RAIZ + (f.grupo ? '?jornada=' : '?inscricao=') + encodeURIComponent(f.id); }
  function horas(f) { var h = Number(f.chTotal) || 0; return h ? String(h).replace('.', ',') + (h === 1 ? ' hora' : ' horas') : ''; }
  function nome(f) { return f.grupo || f.nome; }
  // Sem emojis: no caminho até o WhatsApp do computador eles viram um losango com interrogação
  function texto(f, n) {
    var q = f.grupo && n > 1 ? n + ' encontros, divididos por polo' : dataTxt(f), l = [passou(f) ? '' : '*INSCRIÇÕES ABERTAS*', '*' + nome(f) + '*', '', q ? '*Quando:* ' + q : null, !f.grupo && f.local ? '*Onde:* ' + f.local : null, !f.grupo && horas(f) ? '*Carga horária:* ' + horas(f) + ', com certificado' : '*Certificado:* sim', prazo(f) && !f.grupo ? '*Inscrições até:* ' + curta(prazo(f)) : null, '', '*Faça sua inscrição aqui:*', link(f)];
    return l.filter(function (x, i) { return x !== null && (i || x); }).join('\n');
  }
  // Mesma regra da central (aberta_ em Api.gs): opção marcada, evento ativo e hoje dentro do prazo
  function situacao(f) { var i = String(f.dataInscricaoInicio || '').slice(0, 10), z = String(f.dataInscricaoFim || '').slice(0, 10), h = hoje(); return f.inscricoesAbertas !== 'true' || f.status && f.status !== 'Ativa' ? 'fechada' : z && h > z ? 'encerrada' : i && h < i ? 'futura' : 'aberta'; }
  function passou(f) { var u = String(f.dataFim || f.dataInicio || '').slice(0, 10); return !f.grupo && !!u && u < hoje(); }
  function whats(t) { return 'https://api.whatsapp.com/send?text=' + encodeURIComponent(t); }
  function propria(u) { return u && !/arte-inscricao\.png/.test(u) ? u : ''; }
  function img(u) { return new Promise(function (ok) { if (!u) return ok(null); var i = new Image(); i.crossOrigin = 'anonymous'; i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = u; }); }
  function quebra(x, t, w) { var l = [], a = ''; String(t).split(/\s+/).forEach(function (p) { var b = a ? a + ' ' + p : p; if (x.measureText(b).width > w && a) { l.push(a); a = p; } else a = b; }); if (a) l.push(a); return l; }
  // Escolhe o maior tamanho em que o texto cabe na largura e na altura
  function cabe(x, t, w, h, mx, mn, peso, ent) { for (var s = mx; s >= mn; s -= 2) { x.font = peso + ' ' + s + 'px Sora'; var l = quebra(x, t, w); if (l.length * s * ent <= h && l.every(function (y) { return x.measureText(y).width <= w; })) return { s:s, l:l }; } x.font = peso + ' ' + mn + 'px Sora'; var z = quebra(x, t, w), n = Math.max(1, Math.floor(h / (mn * ent))); if (z.length > n) { z = z.slice(0, n); z[n - 1] = z[n - 1].replace(/.{2}$/, '') + '…'; } return { s:mn, l:z }; }
  function rr(x, a, b, w, h, r) { x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); }
  function qr(x, t, px, py, l) { var q = qrcode(0, 'M'); q.addData(t); q.make(); var n = q.getModuleCount(), c = l / n; x.fillStyle = '#0d2e1a'; for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) if (q.isDark(i, j)) x.fillRect(px + j * c, py + i * c, c + .6, c + .6); }
  function icone(x, tipo, cx, cy, r, P) {
    x.fillStyle = P.a1; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = x.fillStyle = P.na1; x.lineWidth = r * .13; x.lineJoin = x.lineCap = 'round'; var u = r * .5;
    if (tipo === 'data') { x.strokeRect(cx - u, cy - u * .8, u * 2, u * 1.8); x.fillRect(cx - u, cy - u * .8, u * 2, u * .55); x.beginPath(); x.moveTo(cx - u * .5, cy - u * 1.15); x.lineTo(cx - u * .5, cy - u * .7); x.moveTo(cx + u * .5, cy - u * 1.15); x.lineTo(cx + u * .5, cy - u * .7); x.stroke(); }
    else if (tipo === 'local') { x.beginPath(); x.arc(cx, cy - u * .25, u * .8, Math.PI * .87, Math.PI * .13); x.lineTo(cx, cy + u * 1.2); x.closePath(); x.fill(); x.fillStyle = P.a1; x.beginPath(); x.arc(cx, cy - u * .25, u * .32, 0, 7); x.fill(); }
    else { x.beginPath(); x.moveTo(cx - u * 1.2, cy - u * .25); x.lineTo(cx, cy - u * .85); x.lineTo(cx + u * 1.2, cy - u * .25); x.lineTo(cx, cy + u * .35); x.closePath(); x.fill(); x.beginPath(); x.moveTo(cx - u * .65, cy + u * .2); x.lineTo(cx - u * .65, cy + u * .7); x.quadraticCurveTo(cx, cy + u * 1.15, cx + u * .65, cy + u * .7); x.lineTo(cx + u * .65, cy + u * .2); x.stroke(); }
  }
  // Cores tiradas da arte do evento: o fundo continua a cor da base da imagem
  function hsl(r, g, b) { r /= 255; g /= 255; b /= 255; var a = Math.max(r, g, b), i = Math.min(r, g, b), l = (a + i) / 2, e = a - i, h = 0; if (e) h = a === r ? ((g - b) / e + 6) % 6 : a === g ? (b - r) / e + 2 : (r - g) / e + 4; return [h * 60, e ? e / (1 - Math.abs(2 * l - 1)) : 0, l]; }
  function cor(h, s, l) { return 'hsl(' + Math.round(h) + ',' + Math.round(s * 100) + '%,' + Math.round(l * 100) + '%)'; }
  function luz(h, s, l) { var f = function (n) { var k = (n + h / 30) % 12, v = l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(0) + .7152 * f(8) + .0722 * f(4); }
  function paleta(im) {
    var P = { f1:'#0e6b3b', f2:'#073d21', esc:'#0b5a31', a1:'#ffcb05', a2:'#b5d67c', na1:'#0b3d22' }; if (!im) return P;
    try {
      var c = document.createElement('canvas'), w = c.width = 120, h = c.height = Math.max(20, Math.round(120 * im.height / im.width)), x = c.getContext('2d'), D, T = {}, V = {}; x.drawImage(im, 0, 0, w, h); D = x.getImageData(0, 0, w, h).data;
      for (var i = 0; i < D.length; i += 4) { var z = hsl(D[i], D[i + 1], D[i + 2]), py = Math.floor(i / 4 / w), k = Math.floor(z[0] / 24), M = z[2] < .42 && z[1] > .25 && z[2] > .04 ? T : z[2] >= .42 && z[2] < .72 && z[1] > .55 ? V : null; if (!M) continue; var p = M === T && py > h * .9 ? 5 : 1, b = M[k] = M[k] || { n:0, h:0, s:0, l:0 }; b.n += p; b.h += z[0] * p; b.s += z[1] * p; b.l += z[2] * p; }
      var lis = function (M) { return Object.values(M).map(function (b) { return { n:b.n, h:b.h / b.n, s:b.s / b.n, l:b.l / b.n }; }).sort(function (a, b) { return b.n - a.n; }); }, es = lis(T), vi = lis(V), f = es[0] || vi[0]; if (!f) return P;
      var s = Math.min(f.s, .9), l = Math.min(f.l, .26); while (luz(f.h, s, l) > .09) l -= .01;
      P.f1 = cor(f.h, s, l); P.f2 = cor(f.h, s, l * .62); P.esc = cor(f.h, s, l);
      var ac = vi.filter(function (v) { var q = Math.abs(v.h - f.h); return Math.min(q, 360 - q) > 35 && v.n > w * h * .006; }).sort(function (a, b) { return luz(b.h, b.s, b.l) * Math.min(b.n, 400) - luz(a.h, a.s, a.l) * Math.min(a.n, 400); });
      if (ac[0]) { var u = ac[0], ul = u.l; while (luz(u.h, u.s, ul) < .34 && ul < .8) ul += .02; P.a1 = cor(u.h, u.s, ul); var o = ac.find(function (v) { var q = Math.abs(v.h - u.h); return Math.min(q, 360 - q) > 60; }); P.a2 = o ? cor(o.h, o.s, o.l) : '#ffffff'; }
      P.na1 = cor(f.h, s, Math.min(l, .16));
    } catch (e) {} return P;
  }
  // formato: 'feed' 1080x1350, 'story' 1080x1920, 'largo' 1200x630
  async function arte(f, formato, encontros, op) {
    op = op || {};
    var T = { feed:[1080, 1350], story:[1080, 1920], largo:[1200, 630] }[formato], W = T[0], H = T[1], lg = formato === 'largo', st = formato === 'story', c = document.createElement('canvas'), x; c.width = W; c.height = H; x = c.getContext('2d'); x.textBaseline = 'alphabetic';
    await Promise.all(['800 60px Sora', '700 40px "DM Sans"', '500 40px "DM Sans"'].map(function (z) { return document.fonts.load(z, 'Ação'); })).catch(function () {}); var r = await Promise.all([img('logo.png'), img(propria(f.arteUrl))]), logo = r[0], ban = r[1], P = paleta(ban); if (ban) return comArte(x, c, { f:f, W:W, H:H, lg:lg, st:st, logo:logo, ban:ban, P:P, enc:encontros, temNome:op.temNome !== false, temLogo:op.temLogo !== false });
    var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0e6b3b'); g.addColorStop(1, '#073d21'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.fillStyle = '#ffffff0d'; [[W * .98, H * .2, W * .42], [W * .02, H * .72, W * .3], [W * .8, H * .5, W * .16]].forEach(function (z) { x.beginPath(); x.arc(z[0], z[1], z[2], 0, 7); x.fill(); });
    var m = lg ? 54 : 76, topo = st ? 250 : lg ? 92 : 150, lw = lg ? 330 : 520, o = lg ? 11 : 17;   // aba branca com a logo, como no cabeçalho dos sistemas
    [['#b5d67c', 2], ['#ffcb05', 1], ['#ffffff', 0]].forEach(function (z) { x.fillStyle = z[0]; x.beginPath(); x.roundRect(-60, -60, 60 + lw + z[1] * o, 60 + topo, [0, 0, lg ? 70 : 120, 0]); x.fill(); });
    if (logo) { var lW = lw - m * .55 - (lg ? 50 : 84), lH = lW * logo.height / logo.width; x.drawImage(logo, m * .55, topo - lH - (lg ? 24 : 38), lW, lH); }
    var pe = lg ? 0 : st ? 520 : 330, base = H - pe, y = topo + (lg ? 44 : st ? 90 : 56), larg = lg && !f.semQr ? W - m * 2 - 330 : W - m * 2;
    var ps = lg ? 24 : 34, pl = f.selo || 'INSCRIÇÕES ABERTAS'; x.font = '700 ' + ps + 'px "DM Sans"'; x.letterSpacing = '2px'; var pw = x.measureText(pl).width; x.fillStyle = '#ffcb05'; rr(x, m, y, pw + ps * 1.6, ps * 1.9, ps); x.fillStyle = '#0b3d22'; x.fillText(pl, m + ps * .8, y + ps * 1.3); x.letterSpacing = '0px'; y += ps * 1.9 + (lg ? 26 : 40);
    var inf = []; if (f.grupo && encontros && encontros.length > 1) encontros.slice(0, 5).forEach(function (z) { inf.push(['data', dataTxt(z).replace(/, .*/, ''), (z.polos || []).join(', ') || z.local]); }); else { inf.push(['data', dataTxt(f), '']); if (f.local) inf.push(['local', f.local, '']); } if (!(f.grupo && encontros && encontros.length > 1)) inf.push(['cert', (horas(f) ? horas(f) + ', com certificado' : 'Com certificado'), '']);
    if (f.linhas) inf = f.linhas; var li = lg ? 58 : inf.length > 3 ? 92 : st ? 118 : 100, ri = li * .36, ti = lg ? 27 : 38, fim = base - (lg ? 40 : st ? 100 : 74), hT = fim - inf.length * li - y - (lg ? 14 : 30), t = cabe(x, nome(f), larg, hT, lg ? 74 : 112, lg ? 34 : 46, 800, 1.12); x.fillStyle = '#fff';
    var sobra = lg ? 0 : Math.max(0, hT - t.l.length * t.s * 1.12), yt = y + sobra * .28; t.l.forEach(function (l, i) { x.fillText(l, m, yt + t.s * .95 + i * t.s * 1.12); });
    var yi = Math.min(fim - inf.length * li, yt + t.l.length * t.s * 1.12 + (lg ? 26 : 34) + sobra * .22);
    inf.forEach(function (z, i) { var cy = yi + li * (i + .5); icone(x, z[0], m + ri, cy, ri, P); x.fillStyle = '#fff'; var a = m + ri * 2 + (lg ? 16 : 26), mw = m + larg - a; if (z[2]) { x.font = '700 ' + ti + 'px "DM Sans"'; x.fillText(z[1], a, cy - 3); x.font = '500 ' + ti * .74 + 'px "DM Sans"'; x.fillStyle = '#d5ebdc'; x.fillText(quebra(x, z[2], mw)[0], a, cy + ti * .86); } else { for (var s = ti; s > 20; s--) { x.font = '700 ' + s + 'px "DM Sans"'; if (quebra(x, z[1], mw).length < 3 && s * 2.3 < li || quebra(x, z[1], mw).length === 1) break; } var q = quebra(x, z[1], mw).slice(0, 2); q.forEach(function (w, k) { x.fillText(w, a, cy + s * .34 + (k - (q.length - 1) / 2) * s * 1.12); }); } });
    var lk = direto(f), pz = prazo(f) && !f.grupo ? 'Inscrições até ' + curta(prazo(f)) : 'Rápido e pelo celular';
    if (lg && f.semQr) ; else if (lg) { var ql = 270, qx = W - m - ql, qy = H - ql - 96; x.fillStyle = '#fff'; rr(x, qx - 20, qy - 20, ql + 40, ql + 40, 24); qr(x, lk, qx, qy, ql); x.fillStyle = '#ffcb05'; x.font = '700 26px "DM Sans"'; x.textAlign = 'center'; x.fillText(pz.length > 22 ? 'Inscreva-se' : pz, qx + ql / 2, H - 34); }
    else {
      [['#b5d67c', 34], ['#ffcb05', 17], ['#ffffff', 0]].forEach(function (z) { x.fillStyle = z[0]; x.beginPath(); x.moveTo(0, base - z[1] + 30); x.bezierCurveTo(W * .28, base - z[1] - 46, W * .62, base - z[1] + 66, W, base - z[1] - 14); x.lineTo(W, H); x.lineTo(0, H); x.fill(); });
      var q2 = st ? 270 : 214, q2y = base + (st ? 84 : 74); qr(x, lk, m, q2y, q2); var tx = m + q2 + 44, tw = W - tx - m; x.fillStyle = '#0b5a31'; x.font = '800 ' + (st ? 54 : 46) + 'px Sora'; x.fillText('Faça sua inscrição', tx, q2y + (st ? 62 : 48)); x.fillStyle = '#3c5a48'; x.font = '500 ' + (st ? 34 : 30) + 'px "DM Sans"'; quebra(x, 'Aponte a câmera para o QR Code ou acesse o link da publicação.', tw).slice(0, 3).forEach(function (l, i) { x.fillText(l, tx, q2y + (st ? 122 : 98) + i * (st ? 44 : 38)); });
      x.font = '700 ' + (st ? 34 : 30) + 'px "DM Sans"'; var w2 = x.measureText(pz).width; x.fillStyle = '#e7f3da'; rr(x, tx, q2y + q2 - (st ? 58 : 46), w2 + 40, st ? 62 : 52, 26); x.fillStyle = '#0b5a31'; x.fillText(pz, tx + 20, q2y + q2 - (st ? 58 : 46) + (st ? 43 : 36));
    }
    return c;
  }
  function dados(f, enc) {
    var inf = []; if (f.grupo && enc && enc.length > 1) { enc.slice(0, 5).forEach(function (z) { inf.push(['data', dataTxt(z).replace(/, .*/, '') + ((z.polos || []).length ? ': ' + z.polos.join(', ') : '')]); }); return inf; }
    if (dataTxt(f)) inf.push(['data', dataTxt(f)]); if (f.local) inf.push(['local', f.local]); inf.push(['cert', horas(f) ? horas(f) + ', com certificado' : 'Com certificado']); return inf;
  }
  // Evento com arte própria: a arte aparece inteira no topo, e o resto usa as cores dela
  function comArte(x, c, o) {
    var f = o.f, W = o.W, H = o.H, st = o.st, lg = o.lg, P = o.P, b = o.ban, m = lg ? 48 : 76, g, inf = dados(f, o.enc), pz = prazo(f) && !f.grupo ? 'Inscrições até ' + curta(prazo(f)) : 'Rápido e pelo celular';
    var mx = lg ? (o.temNome ? 450 : 330) : st ? 720 : o.temNome ? 560 : 450, y0 = st ? 130 : 0, e = Math.min(W / b.width, mx / b.height), bw = b.width * e, bh = b.height * e;
    g = x.createLinearGradient(0, y0 + bh, 0, H); g.addColorStop(0, P.f1); g.addColorStop(1, P.f2); x.fillStyle = P.f1; x.fillRect(0, 0, W, H); x.fillStyle = g; x.fillRect(0, y0 + bh, W, H - y0 - bh);
    x.imageSmoothingQuality = 'high'; x.drawImage(b, (W - bw) / 2, y0, bw, bh); var y = y0 + bh;
    function linhas(y, alt, w, mxs) { var li = Math.min(alt / inf.length, mxs * 2.5), ri = li * .36, a = m + ri * 2 + (lg ? 16 : 28), mw = m + w - a, sobra = (alt - li * inf.length) / 2; inf.forEach(function (z, i) { var cy = y + sobra + li * (i + .5), s = mxs, q; icone(x, z[0], m + ri, cy, ri, P); for (; s > 18; s--) { x.font = '700 ' + s + 'px "DM Sans"'; q = quebra(x, z[1], mw); if (q.length === 1 || q.length === 2 && s * 2.3 <= li) break; } q = q.slice(0, 2); x.fillStyle = '#fff'; q.forEach(function (t, k) { x.fillText(t, a, cy + s * .34 + (k - (q.length - 1) / 2) * s * 1.12); }); }); }
    function selo(y, s) { var t = f.selo || 'INSCRIÇÕES ABERTAS'; x.font = '700 ' + s + 'px "DM Sans"'; x.letterSpacing = '2px'; var w = x.measureText(t).width; x.fillStyle = P.a1; rr(x, m, y, w + s * 1.6, s * 1.9, s); x.fillStyle = P.na1; x.fillText(t, m + s * .8, y + s * 1.3); x.letterSpacing = '0px'; return y + s * 1.9; }
    function titulo(y, w, h, a, i) { var t = cabe(x, nome(f), w, h, a, i, 800, 1.12); x.fillStyle = '#fff'; t.l.forEach(function (l, k) { x.fillText(l, m, y + t.s * .95 + k * t.s * 1.12); }); return y + t.l.length * t.s * 1.12; }
    if (lg) {
      var ql = Math.min(H - y - 56, 230), cx = ql + 28, qx = W - m - cx, qy = y + (H - y - cx) / 2, w = qx - m - 36, t0 = y + 18; x.fillStyle = P.a1; x.fillRect(0, y, W, 6);
      if (!o.temNome) t0 = titulo(t0 + 8, w, 92, 54, 32) + 4; linhas(t0, H - 16 - t0, w, 34); x.fillStyle = '#fff'; rr(x, qx, qy, cx, cx, 20); qr(x, direto(f), qx + 14, qy + 14, ql); return c;
    }
    var base = H - (st ? 560 : 330) - (o.temLogo ? 0 : 40); y = selo(y + (st ? 64 : 40), st ? 38 : 34) + (st ? 40 : 26); if (!o.temNome) y = titulo(y, W - m * 2, st ? 260 : 124, st ? 96 : 72, 40) + (st ? 26 : 12);
    linhas(y, base - 62 - y, W - m * 2, st ? 52 : 46);
    [[P.a2, 34], [P.a1, 17], ['#ffffff', 0]].forEach(function (z) { x.fillStyle = z[0]; x.beginPath(); x.moveTo(0, base - z[1] + 30); x.bezierCurveTo(W * .28, base - z[1] - 46, W * .62, base - z[1] + 66, W, base - z[1] - 14); x.lineTo(W, H); x.lineTo(0, H); x.fill(); });
    var q2 = st ? 290 : 220, qy2 = base + (st ? 88 : 72), tx = m + q2 + 44, tw = W - tx - m; qr(x, direto(f), m, qy2, q2); x.fillStyle = P.esc; x.font = '800 ' + (st ? 54 : 46) + 'px Sora'; x.fillText('Faça sua inscrição', tx, qy2 + (st ? 56 : 44)); x.fillStyle = '#45504a'; x.font = '500 ' + (st ? 34 : 29) + 'px "DM Sans"';
    quebra(x, 'Aponte a câmera para o QR Code ou acesse o link da publicação.', tw).slice(0, 3).forEach(function (l, i) { x.fillText(l, tx, qy2 + (st ? 114 : 90) + i * (st ? 44 : 37)); });
    x.font = '700 ' + (st ? 34 : 29) + 'px "DM Sans"'; var pw = x.measureText(pz).width, ph = st ? 62 : 52; x.fillStyle = P.esc; rr(x, tx, qy2 + q2 - ph, pw + 44, ph, ph / 2); x.fillStyle = '#fff'; x.fillText(pz, tx + 22, qy2 + q2 - ph * .3);
    if (!o.temLogo && o.logo) { var lw = st ? 300 : 210, lh = lw * o.logo.height / o.logo.width; x.drawImage(o.logo, W - m - lw, st ? H - 70 - lh : H - 16 - lh, lw, lh); }
    return c;
  }
  function arquivo(c, n) { return new Promise(function (ok) { c.toBlob(function (b) { ok(new File([b], n + '.png', { type:'image/png' })); }, 'image/png'); }); }
  return { dataTxt:dataTxt, curta:curta, link:link, achaPrevia:achaPrevia, texto:texto, whats:whats, arte:arte, arquivo:arquivo, prazo:prazo, horas:horas, propria:propria, img:img, paleta:paleta, passou:passou, situacao:situacao, nome:nome, raiz:RAIZ };
})();

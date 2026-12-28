'use strict';
// Divulgação: textos, links e artes prontas para redes sociais (usado no painel e na página de inscrição)
var DIV = (function () {
  var RAIZ = new URL('./', location.href).href, MES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'], SEM = ['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
  function d(s) { s = String(s || '').slice(0, 10).split('-'); return s.length === 3 ? new Date(+s[0], +s[1] - 1, +s[2]) : null; }
  function dataTxt(f) { var a = d(f.dataInicio), b = d(f.dataFim) || a; if (!a) return ''; if (+a === +b) return a.getDate() + ' de ' + MES[a.getMonth()] + ', ' + SEM[a.getDay()]; var jun = (b - a) < 1.5 * 864e5 ? ' e ' : ' a '; return a.getMonth() === b.getMonth() ? a.getDate() + jun + b.getDate() + ' de ' + MES[a.getMonth()] : a.getDate() + ' de ' + MES[a.getMonth()] + jun + b.getDate() + ' de ' + MES[b.getMonth()]; }
  function curta(s) { return String(s || '').slice(0, 10).split('-').reverse().slice(0, 2).join('/'); }
  function hoje() { return new Date(Date.now() - 108e5).toISOString().slice(0, 10); }
  function prazo(f) { var p = String(f.inscFim || f.dataInscricaoFim || '').slice(0, 10); return p && p >= hoje() ? p : ''; }
  function link(f) { return !f.id ? RAIZ : RAIZ + (f.grupo ? '?jornada=' : '?inscricao=') + encodeURIComponent(f.id); }
  function horas(f) { var h = Number(f.chTotal) || 0; return h ? String(h).replace('.', ',') + (h === 1 ? ' hora' : ' horas') : ''; }
  function nome(f) { return f.grupo || f.nome; }
  function texto(f, n) { return '📚 *' + nome(f) + '*\n\n' + (f.grupo ? '🗓️ ' + (n > 1 ? n + ' encontros, divididos por polo' : dataTxt(f)) : '🗓️ ' + dataTxt(f) + (f.local ? '\n📍 ' + f.local : '')) + (!f.grupo && horas(f) ? '\n🎓 ' + horas(f) + ', com certificado' : '\n🎓 Com certificado') + (prazo(f) && !f.grupo ? '\n⏳ Inscrições até ' + curta(prazo(f)) : '') + '\n\n✅ Faça sua inscrição:\n' + link(f); }
  function whats(t) { return 'https://wa.me/?text=' + encodeURIComponent(t); }
  function propria(u) { return u && !/arte-inscricao\.png/.test(u) ? u : ''; }
  function img(u) { return new Promise(function (ok) { if (!u) return ok(null); var i = new Image(); i.crossOrigin = 'anonymous'; i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = u; }); }
  function quebra(x, t, w) { var l = [], a = ''; String(t).split(/\s+/).forEach(function (p) { var b = a ? a + ' ' + p : p; if (x.measureText(b).width > w && a) { l.push(a); a = p; } else a = b; }); if (a) l.push(a); return l; }
  // Escolhe o maior tamanho em que o texto cabe na largura e na altura
  function cabe(x, t, w, h, mx, mn, peso, ent) { for (var s = mx; s >= mn; s -= 2) { x.font = peso + ' ' + s + 'px Sora'; var l = quebra(x, t, w); if (l.length * s * ent <= h && l.every(function (y) { return x.measureText(y).width <= w; })) return { s:s, l:l }; } x.font = peso + ' ' + mn + 'px Sora'; var z = quebra(x, t, w), n = Math.max(1, Math.floor(h / (mn * ent))); if (z.length > n) { z = z.slice(0, n); z[n - 1] = z[n - 1].replace(/.{2}$/, '') + '…'; } return { s:mn, l:z }; }
  function rr(x, a, b, w, h, r) { x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); }
  function qr(x, t, px, py, l) { var q = qrcode(0, 'M'); q.addData(t); q.make(); var n = q.getModuleCount(), c = l / n; x.fillStyle = '#0d2e1a'; for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) if (q.isDark(i, j)) x.fillRect(px + j * c, py + i * c, c + .6, c + .6); }
  function icone(x, tipo, cx, cy, r) {
    x.fillStyle = '#ffcb05'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = x.fillStyle = '#0b5a31'; x.lineWidth = r * .13; x.lineJoin = x.lineCap = 'round'; var u = r * .5;
    if (tipo === 'data') { x.strokeRect(cx - u, cy - u * .8, u * 2, u * 1.8); x.fillRect(cx - u, cy - u * .8, u * 2, u * .55); x.beginPath(); x.moveTo(cx - u * .5, cy - u * 1.15); x.lineTo(cx - u * .5, cy - u * .7); x.moveTo(cx + u * .5, cy - u * 1.15); x.lineTo(cx + u * .5, cy - u * .7); x.stroke(); }
    else if (tipo === 'local') { x.beginPath(); x.arc(cx, cy - u * .25, u * .8, Math.PI * .87, Math.PI * .13); x.lineTo(cx, cy + u * 1.2); x.closePath(); x.fill(); x.fillStyle = '#ffcb05'; x.beginPath(); x.arc(cx, cy - u * .25, u * .32, 0, 7); x.fill(); }
    else { x.beginPath(); x.moveTo(cx - u * 1.2, cy - u * .25); x.lineTo(cx, cy - u * .85); x.lineTo(cx + u * 1.2, cy - u * .25); x.lineTo(cx, cy + u * .35); x.closePath(); x.fill(); x.beginPath(); x.moveTo(cx - u * .65, cy + u * .2); x.lineTo(cx - u * .65, cy + u * .7); x.quadraticCurveTo(cx, cy + u * 1.15, cx + u * .65, cy + u * .7); x.lineTo(cx + u * .65, cy + u * .2); x.stroke(); }
  }
  // formato: 'feed' 1080x1350, 'story' 1080x1920, 'largo' 1200x630
  async function arte(f, formato, encontros) {
    var T = { feed:[1080, 1350], story:[1080, 1920], largo:[1200, 630] }[formato], W = T[0], H = T[1], lg = formato === 'largo', st = formato === 'story', c = document.createElement('canvas'), x; c.width = W; c.height = H; x = c.getContext('2d'); x.textBaseline = 'alphabetic';
    await Promise.all(['800 60px Sora', '700 40px "DM Sans"', '500 40px "DM Sans"'].map(function (z) { return document.fonts.load(z, 'Ação'); })).catch(function () {}); var r = await Promise.all([img('logo.png'), img(propria(f.arteUrl))]), logo = r[0], ban = r[1];
    var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0e6b3b'); g.addColorStop(1, '#073d21'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.fillStyle = '#ffffff0d'; [[W * .98, H * .2, W * .42], [W * .02, H * .72, W * .3], [W * .8, H * .5, W * .16]].forEach(function (z) { x.beginPath(); x.arc(z[0], z[1], z[2], 0, 7); x.fill(); });
    var m = lg ? 54 : 76, topo = st ? 250 : lg ? 92 : 150, lw = lg ? 330 : 520, o = lg ? 11 : 17;   // aba branca com a logo, como no cabeçalho dos sistemas
    [['#b5d67c', 2], ['#ffcb05', 1], ['#ffffff', 0]].forEach(function (z) { x.fillStyle = z[0]; x.beginPath(); x.roundRect(-60, -60, 60 + lw + z[1] * o, 60 + topo, [0, 0, lg ? 70 : 120, 0]); x.fill(); });
    if (logo) { var lW = lw - m * .55 - (lg ? 50 : 84), lH = lW * logo.height / logo.width; x.drawImage(logo, m * .55, topo - lH - (lg ? 24 : 38), lW, lH); }
    var pe = lg ? 0 : st ? 520 : 330, base = H - pe, y = topo + (lg ? 44 : st ? 90 : 56), larg = lg && !f.semQr ? W - m * 2 - 330 : W - m * 2;
    if (ban && !lg) { var bh = Math.min(st ? 420 : 300, W * ban.height / ban.width), e = Math.max(W / ban.width, bh / ban.height); x.save(); x.beginPath(); x.rect(0, topo + 40, W, bh); x.clip(); x.drawImage(ban, (W - ban.width * e) / 2, topo + 40 + (bh - ban.height * e) / 2, ban.width * e, ban.height * e); x.restore(); y = topo + 40 + bh + (st ? 70 : 42); }
    var ps = lg ? 24 : 34, pl = f.selo || 'INSCRIÇÕES ABERTAS'; x.font = '700 ' + ps + 'px "DM Sans"'; x.letterSpacing = '2px'; var pw = x.measureText(pl).width; x.fillStyle = '#ffcb05'; rr(x, m, y, pw + ps * 1.6, ps * 1.9, ps); x.fillStyle = '#0b3d22'; x.fillText(pl, m + ps * .8, y + ps * 1.3); x.letterSpacing = '0px'; y += ps * 1.9 + (lg ? 26 : 40);
    var inf = []; if (f.grupo && encontros && encontros.length > 1) encontros.slice(0, 5).forEach(function (z) { inf.push(['data', dataTxt(z).replace(/, .*/, ''), (z.polos || []).join(', ') || z.local]); }); else { inf.push(['data', dataTxt(f), '']); if (f.local) inf.push(['local', f.local, '']); } if (!(f.grupo && encontros && encontros.length > 1)) inf.push(['cert', (horas(f) ? horas(f) + ', com certificado' : 'Com certificado'), '']);
    if (f.linhas) inf = f.linhas; var li = lg ? 58 : inf.length > 3 ? 92 : st ? 118 : 100, ri = li * .36, ti = lg ? 27 : 38, fim = base - (lg ? 40 : st ? 100 : 74), hT = fim - inf.length * li - y - (lg ? 14 : 30), t = cabe(x, nome(f), larg, hT, lg ? 74 : 112, lg ? 34 : 46, 800, 1.12); x.fillStyle = '#fff';
    var sobra = lg ? 0 : Math.max(0, hT - t.l.length * t.s * 1.12), yt = y + sobra * .28; t.l.forEach(function (l, i) { x.fillText(l, m, yt + t.s * .95 + i * t.s * 1.12); });
    var yi = Math.min(fim - inf.length * li, yt + t.l.length * t.s * 1.12 + (lg ? 26 : 34) + sobra * .22);
    inf.forEach(function (z, i) { var cy = yi + li * (i + .5); icone(x, z[0], m + ri, cy, ri); x.fillStyle = '#fff'; var a = m + ri * 2 + (lg ? 16 : 26), mw = m + larg - a; if (z[2]) { x.font = '700 ' + ti + 'px "DM Sans"'; x.fillText(z[1], a, cy - 3); x.font = '500 ' + ti * .74 + 'px "DM Sans"'; x.fillStyle = '#d5ebdc'; x.fillText(quebra(x, z[2], mw)[0], a, cy + ti * .86); } else { for (var s = ti; s > 20; s--) { x.font = '700 ' + s + 'px "DM Sans"'; if (quebra(x, z[1], mw).length < 3 && s * 2.3 < li || quebra(x, z[1], mw).length === 1) break; } var q = quebra(x, z[1], mw).slice(0, 2); q.forEach(function (w, k) { x.fillText(w, a, cy + s * .34 + (k - (q.length - 1) / 2) * s * 1.12); }); } });
    var lk = link(f), pz = prazo(f) && !f.grupo ? 'Inscrições até ' + curta(prazo(f)) : 'Rápido e pelo celular';
    if (lg && f.semQr) ; else if (lg) { var ql = 270, qx = W - m - ql, qy = H - ql - 96; x.fillStyle = '#fff'; rr(x, qx - 20, qy - 20, ql + 40, ql + 40, 24); qr(x, lk, qx, qy, ql); x.fillStyle = '#ffcb05'; x.font = '700 26px "DM Sans"'; x.textAlign = 'center'; x.fillText(pz.length > 22 ? 'Inscreva-se' : pz, qx + ql / 2, H - 34); }
    else {
      [['#b5d67c', 34], ['#ffcb05', 17], ['#ffffff', 0]].forEach(function (z) { x.fillStyle = z[0]; x.beginPath(); x.moveTo(0, base - z[1] + 30); x.bezierCurveTo(W * .28, base - z[1] - 46, W * .62, base - z[1] + 66, W, base - z[1] - 14); x.lineTo(W, H); x.lineTo(0, H); x.fill(); });
      var q2 = st ? 270 : 214, q2y = base + (st ? 84 : 74); qr(x, lk, m, q2y, q2); var tx = m + q2 + 44, tw = W - tx - m; x.fillStyle = '#0b5a31'; x.font = '800 ' + (st ? 54 : 46) + 'px Sora'; x.fillText('Faça sua inscrição', tx, q2y + (st ? 62 : 48)); x.fillStyle = '#3c5a48'; x.font = '500 ' + (st ? 34 : 30) + 'px "DM Sans"'; quebra(x, 'Aponte a câmera para o QR Code ou acesse o link da publicação.', tw).slice(0, 3).forEach(function (l, i) { x.fillText(l, tx, q2y + (st ? 122 : 98) + i * (st ? 44 : 38)); });
      x.font = '700 ' + (st ? 34 : 30) + 'px "DM Sans"'; var w2 = x.measureText(pz).width; x.fillStyle = '#e7f3da'; rr(x, tx, q2y + q2 - (st ? 58 : 46), w2 + 40, st ? 62 : 52, 26); x.fillStyle = '#0b5a31'; x.fillText(pz, tx + 20, q2y + q2 - (st ? 58 : 46) + (st ? 43 : 36));
    }
    return c;
  }
  function arquivo(c, n) { return new Promise(function (ok) { c.toBlob(function (b) { ok(new File([b], n + '.png', { type:'image/png' })); }, 'image/png'); }); }
  return { dataTxt:dataTxt, curta:curta, link:link, texto:texto, whats:whats, arte:arte, arquivo:arquivo, prazo:prazo, horas:horas, propria:propria, nome:nome, raiz:RAIZ };
})();

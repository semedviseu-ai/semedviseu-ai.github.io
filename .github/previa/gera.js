'use strict';
// Gera inscricao/<código>/index.html e capa-<hash>.jpg das formações com inscrição aberta. Sem dependências.
const fs = require('fs'), path = require('path'), http = require('http'), vm = require('vm'), crypto = require('crypto'), { execFile } = require('child_process');
const RAIZ = path.join(__dirname, '..', '..'), SITE = 'https://semedviseu-ai.github.io/', FEITO = 'v1';
const ler = p => fs.readFileSync(path.join(RAIZ, p), 'utf8'), esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const CENTRAL = process.env.CENTRAL || /URL_CENTRAL\s*=\s*'([^']+)'/.exec(ler('formacoes/config.js'))[1];
const ctx = { location: { href: SITE + 'formacoes/' }, URL, Date }; vm.createContext(ctx); const DIV = vm.runInContext(ler('formacoes/divulga.js') + ';DIV', ctx);
async function abertas() {
  for (let i = 0; i < 3; i++) {
    try { const r = await fetch(CENTRAL, { method: 'POST', headers: { 'content-type': 'text/plain' }, body: JSON.stringify({ fn: 'abertas', args: [] }), signal: AbortSignal.timeout(60000) }), j = JSON.parse(await r.text()); if (j.ok) return j.formacoes; throw new Error(j.error); }
    catch (e) { console.log('Tentativa ' + (i + 1) + ': ' + e.message); await new Promise(k => setTimeout(k, 8000)); }
  }
  console.log('::warning::A central não respondeu. Fica para a próxima.'); return [];
}
const TIPO = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.woff2': 'font/woff2', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const p = path.normalize(decodeURIComponent(q.url.split('?')[0])), f = path.join(RAIZ, p); if (!f.startsWith(RAIZ + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', TIPO[path.extname(f)] || 'application/octet-stream'); r.end(fs.readFileSync(f)); });
const chrome = args => new Promise((ok, no) => execFile(process.env.CHROME || 'google-chrome', ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--window-size=1200,630', '--virtual-time-budget=20000', ...args], { timeout: 90000, maxBuffer: 2e7 }, (e, o) => e ? no(e) : ok(o)));
// Fotografa a página e regrava em JPEG (o WhatsApp ignora imagem pesada)
async function foto(base, url, saida) {
  const tmp = path.join(RAIZ, 'previa-tmp.png'); try { await chrome(['--screenshot=' + tmp, base + url]); const m = /data:image\/jpeg;base64,([^"<]+)/.exec(await chrome(['--dump-dom', base + '/.github/previa/jpeg.html'])); if (!m) throw new Error('sem imagem'); fs.writeFileSync(saida, Buffer.from(m[1], 'base64')); } finally { fs.rmSync(tmp, { force: true }); }
}
(async () => {
  const L = (await abertas()).filter(f => /^[A-Za-z0-9_-]{4,40}$/.test(f.id)); console.log(L.length + ' formação(ões) com inscrição aberta.'); if (!L.length) return;
  await new Promise(k => srv.listen(0, '127.0.0.1', k)); const porta = srv.address().port;
  for (const f of L) {
    const irm = f.grupo ? L.filter(x => x.grupo === f.grupo) : [], nome = DIV.nome(f), quando = irm.length > 1 ? irm.length + ' encontros, por polo' : DIV.dataTxt(f), arte = DIV.propria(f.arteUrl);
    const d = { nome, quando, arte }, desc = [quando, !f.grupo && f.local, DIV.horas(f) && !f.grupo ? DIV.horas(f) + ', com certificado' : 'Com certificado'].filter(Boolean).join(' · ') + '. Toque para se inscrever.';
    const h = crypto.createHash('sha1').update(FEITO + JSON.stringify([d, desc])).digest('hex').slice(0, 10), dir = path.join(RAIZ, 'inscricao', f.id), capa = 'capa-' + h + '.jpg', url = SITE + 'inscricao/' + f.id + '/', alvo = '/formacoes/' + (f.grupo ? '?jornada=' : '?inscricao=') + encodeURIComponent(f.id);
    if (fs.existsSync(path.join(dir, capa))) continue;
    try {
      fs.mkdirSync(dir, { recursive: true }); await foto('http://127.0.0.1:' + porta, '/.github/previa/cartao.html?d=' + encodeURIComponent(JSON.stringify(d)), path.join(dir, capa));
      fs.readdirSync(dir).filter(x => /^capa-/.test(x) && x !== capa).forEach(x => fs.unlinkSync(path.join(dir, x)));
      const t = 'Inscrição: ' + nome;
      fs.writeFileSync(path.join(dir, 'index.html'), `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(t)}</title>
<meta name="description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:site_name" content="SEMED Viseu"><meta property="og:locale" content="pt_BR"><meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${url + capa}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<script>location.replace('${alvo}');</script></head>
<body style="font:18px Arial,sans-serif;text-align:center;padding:60px 20px"><a href="${alvo}">Abrir a inscrição</a></body></html>
`); console.log('Pronta: ' + url);
    } catch (e) { fs.rmSync(path.join(dir, capa), { force: true }); console.log('::warning::' + f.id + ': ' + e.message); }
  }
  srv.close();
})();

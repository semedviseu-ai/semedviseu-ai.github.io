'use strict';
function $(i) { return document.getElementById(i); }
function esc(v) { return String(v === undefined || v === null ? '' : v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
function fa(n) { return '<i class="fa-solid fa-' + n + '" aria-hidden="true"></i>'; }
function br(d) { d = String(d || '').slice(0, 10); return d ? d.split('-').reverse().join('/') : ''; }
function periodo(f) { return br(f.dataInicio) + (f.dataFim && f.dataFim !== f.dataInicio ? ' a ' + br(f.dataFim) : ''); }
function p2(n) { return String(n).padStart(2, '0'); }
function agora() { var d = new Date(Date.now() - 3 * 3600000); return d.toISOString().slice(0, 19); } // horário de Belém
function norm(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim(); }
function cpfOk(c) { c = String(c || '').replace(/\D/g, ''); if (c.length !== 11 || /^(\d)\1+$/.test(c)) return false; for (var t = 9; t < 11; t++) { var s = 0; for (var i = 0; i < t; i++) s += c[i] * (t + 1 - i); if ((s * 10 % 11) % 10 !== +c[t]) return false; } return true; }
function fmtCpf(v) { v = String(v || '').replace(/\D/g, '').slice(0, 11); return v.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d{1,2})$/, '.$1-$2'); }
document.addEventListener('input', function (e) { if (e.target.name === 'cpf') e.target.value = fmtCpf(e.target.value); if (e.target.name === 'nome' && e.target.dataset.maiusc) { var p = e.target.selectionStart; e.target.value = e.target.value.toUpperCase(); e.target.setSelectionRange(p, p); } });
function ler(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (x) { return null; } }
function gravar(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); return true; } catch (x) { aviso('A memória deste aparelho está cheia.', true); return false; } }
var tAv; function aviso(t, erro) { var a = $('aviso'); if (!a) { a = document.createElement('div'); a.id = 'aviso'; a.setAttribute('role', 'status'); } a.textContent = t; a.className = erro ? 'e' : ''; var d = document.querySelector('dialog[open]'); (d || document.body).appendChild(a); clearTimeout(tAv); tAv = setTimeout(function () { a.remove(); }, erro ? 6000 : 3500); }
function central(fn, args, token) {
  var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 90000);
  return fetch(URL_CENTRAL, { method:'POST', body:JSON.stringify({ fn:fn, args:args || [], token:token }), headers:{ 'Content-Type':'text/plain;charset=utf-8' }, signal:c.signal }).then(function (r) { return r.text(); }, function () { throw new Error(navigator.onLine ? 'Não foi possível falar com a central agora. Tente de novo.' : 'Sem internet.'); })
    .then(function (x) { try { var j = JSON.parse(x); if (j && j.error === 'Pedido desconhecido.') j.error = 'Esta função precisa da central 5.3. Atualize o Code.gs e o Api.gs no Apps Script.'; return j; } catch (e) { throw new Error('A central ainda não está pronta. Avise a SEMED.'); } }).finally(function () { clearTimeout(t); });
}
function form(f) { var o = {}; new FormData(f).forEach(function (v, k) { o[k] = String(v).trim(); }); return o; }
function ocupar(f, sim) { var b = f.querySelector('button:not([type=button])'); if (b) { if (sim) { b.dataset.t = b.innerHTML; b.innerHTML = fa('circle-notch fa-spin') + ' Aguarde…'; } else if (b.dataset.t) b.innerHTML = b.dataset.t; b.disabled = sim; } }
function desenhaQr(t, m) { var q = qrcode(0, 'M'); q.addData(t); q.make(); return q.createSvgTag({ cellSize:6, margin:m === undefined ? 2 : m, scalable:true }); }
function abrirPdf(r) { var b = atob(r.pdf), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([u], { type:'application/pdf' })); a.download = r.nome; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000); }
// Monta o PDF na primeira vez; se outra pessoa já pediu, espera ficar pronto
function pedirPdf(fn, args, token, n) { return central(fn, args, token).then(function (r) { if (r.espera && (n || 0) < 12) return new Promise(function (ok) { setTimeout(ok, 5000); }).then(function () { return pedirPdf(fn, args, token, (n || 0) + 1); }); if (!r.ok) throw new Error(r.error); abrirPdf(r); }); }
var instalador = null; addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); instalador = e; var b = $('inst'); if (b) b.hidden = false; });
function btInstalar() { return '<button class="bt g" id="inst" data-a="instalar" ' + (instalador ? '' : 'hidden') + '>' + fa('download') + ' Instalar neste aparelho</button>'; }
if ('serviceWorker' in navigator) (function () {
  var tinha = !!navigator.serviceWorker.controller;
  function novo(r) { if ($('nv')) return; var d = document.createElement('div'); d.id = 'nv'; d.className = 'av a'; d.style.cssText = 'margin:8px;display:flex;align-items:center;justify-content:space-between;gap:10px'; d.innerHTML = 'Há uma versão nova.<button class="bt">Atualizar</button>'; d.lastChild.onclick = function () { r.waiting && r.waiting.postMessage('atualizar'); }; document.body.prepend(d); }
  navigator.serviceWorker.register('sw.js').then(function (r) { if (r.waiting && tinha) novo(r); r.addEventListener('updatefound', function () { var w = r.installing; w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) novo(r); }); }); }).catch(function () {});
  navigator.serviceWorker.addEventListener('controllerchange', function () { if (tinha) location.reload(); tinha = true; });
})();

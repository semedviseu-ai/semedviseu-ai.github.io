// ─── PROGRAMAS: Alfabetiza Pará, Pró-LEEI, Escola das Adolescências... ───
// A presença é uma só. A sala (ou o turno sem salas) marcada com pg = { p, m, u } conta também para o programa.
var PG = { lista: null, d: null, aba: 'enc' }, _jp = null;
var PG_MODELOS = {
  'Alfabetiza Pará': { politica: 'Compromisso Nacional Criança Alfabetizada', modulos: ['Módulo I', 'Módulo II', 'Módulo III', 'Módulo IV'], publicos: ['1º e 2º ano', '3º ao 5º ano', 'Gestão escolar'] },
  'Pró-LEEI': { politica: 'Compromisso Nacional Criança Alfabetizada', modulos: ['Módulo I', 'Módulo II', 'Módulo III', 'Módulo IV'], publicos: ['Educação Infantil'] },
  'Escola das Adolescências': { politica: 'Escola das Adolescências', modulos: ['Módulo I', 'Módulo II', 'Módulo III', 'Módulo IV'], publicos: ['6º ao 9º ano', 'Gestão escolar'] },
  'Outro programa': { politica: '', modulos: ['Módulo I'], publicos: ['Todos'] }
};
var PG_POLOS = [['SEDE'], ['LIMONDEUA', 'MARATAÚNA'], ['AÇAITEUA', 'FERNANDES BELO', 'LAGUINHO'], ['CURUPAITI', 'VILA CARDOSO'], ['JAPIM', 'KM 74', 'CRISTAL']];
function pgNome(l, id) { var x = (l || []).find(function (y) { return y.id === id; }); return x ? x.nome : ''; }
function pgChama(fn, args, ok) {
  var erro = function (e) { ok(null); toast(String(e && e.message || e), 'err'); }, c = google.script.run.withFailureHandler(erro).withSuccessHandler(function (r) { if (r && r.ok) return ok(r); erro(/desconhecido/.test(r && r.error || '') ? 'Falta colar o Api.gs 5.12 no Apps Script das Formações e implantar uma nova versão.' : r && r.error || 'A central não respondeu.'); });
  c[fn].apply(null, args);
}
function pgCarregarLista(f) { pgChama('programas', [], function (r) { if (r) PG.lista = r.lista; if (f) f(r); }); }

function carregarProgramas(id) {
  var c = el('pg-corpo'); c.innerHTML = '<div class="loading-state"><div class="spinner"></div></div>';
  pgCarregarLista(function (r) {
    var s = el('pg-sel'); if (!r) { c.innerHTML = '<div class="card"><div class="card-body">Não foi possível abrir os programas.</div></div>'; return; }
    var l = r.lista.slice().sort(function (a, b) { return b.ano.localeCompare(a.ano) || a.nome.localeCompare(b.nome); }), q = id || s.value;
    s.innerHTML = l.map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(p.nome + ' ' + p.ano) + '</option>'; }).join(''); if (l.some(function (p) { return p.id === q; })) s.value = q;
    el('pg-tem').style.display = l.length ? '' : 'none';
    if (!l.length) { c.innerHTML = '<div class="card"><div class="empty-state"><i class="fa-solid fa-layer-group"></i><div class="empty-title">Nenhum programa cadastrado</div><p>Comece por <b>Novo programa</b>. Há modelos prontos para o Alfabetiza Pará, o Pró-LEEI e o Escola das Adolescências.</p></div></div>'; return; }
    abrirPrograma();
  });
}
function abrirPrograma() {
  var c = el('pg-corpo'), id = el('pg-sel').value; if (!id) return; c.innerHTML = '<div class="loading-state"><div class="spinner"></div></div>';
  pgChama('programa', [id], function (r) { if (!r) { c.innerHTML = ''; return; } PG.d = pgConta(r); pintaPrograma(); });
}

// ── A conta ──
// Oferta de cada módulo: as horas do encontro em que a pessoa esteve; sem presença, as do encontro do polo dela. Só entra o que já aconteceu.
function pgConta(r) {
  var p = r.programa, foi = r.uso.filter(function (x) { return x.fim <= r.hoje || x.d <= r.hoje; });
  var soma = function (l) { return l.reduce(function (s, x) { return s + x.ch; }, 0); };
  r.gente.forEach(function (g) {
    var cont = {}; g.pr.forEach(function (z) { var x = r.uso[z[0]]; if (x.u) cont[x.u] = (cont[x.u] || 0) + (x.ch || 1); });
    var us = Object.keys(cont).sort(function (a, b) { return cont[b] - cont[a]; }); g.u = us[0] || g.pv || ''; g.uu = us; g.m = {}; g.h = 0; g.o = 0;
    p.modulos.forEach(function (m) {
      var tem = g.pr.map(function (z) { return r.uso[z[0]]; }).filter(function (x) { return x.m === m.id; }), h = soma(tem), doMod = foi.filter(function (x) { return x.m === m.id && (!x.u || !g.u || x.u === (tem.find(function (y) { return y.u; }) || { u: g.u }).u); });
      var porF = {}; doMod.forEach(function (x) { (porF[x.f] = porF[x.f] || []).push(x); });
      var fid = tem.length ? tem.slice().sort(function (a, b) { return b.ch - a.ch; })[0].f : (g.ins || []).find(function (f) { return porF[f]; }) || Object.keys(porF).find(function (f) { return g.polo && porF[f][0].polos.indexOf(g.polo) >= 0; });
      var vt = {}, o = fid && porF[fid] ? soma(porF[fid].filter(function (x) { return !vt[x.t] && (vt[x.t] = 1); })) : 0; if (h > o) o = h;
      g.m[m.id] = [h, o]; g.h += h; g.o += o;
    });
    g.pct = g.o ? Math.round(g.h / g.o * 100) : 0;
  });
  r.modFeitos = p.modulos.filter(function (m) { return foi.some(function (x) { return x.m === m.id; }); }).length;
  r.fechou = r.modFeitos === p.modulos.length && !r.uso.some(function (x) { return x.fim > r.hoje; });
  r.gente.sort(function (a, b) { return String(a.nome).localeCompare(b.nome); });
  // uma linha por encontro e público; as colunas são os turnos
  var e = {}, l = []; r.uso.forEach(function (x, i) { var k = x.f + '|' + x.m + '|' + x.u, y = e[k]; if (!y) { y = e[k] = { k: k, x: x, i: [] }; l.push(y); } y.i.push(i); });
  l.forEach(function (y) { y.g = r.gente.filter(function (g) { return g.pr.some(function (z) { return y.i.indexOf(z[0]) >= 0; }); }); });
  var ordem = {}; p.modulos.forEach(function (m, i) { ordem[m.id] = i; });
  r.enc = l.sort(function (a, b) { return ordem[a.x.m] - ordem[b.x.m] || a.x.d.localeCompare(b.x.d) || a.x.fn.localeCompare(b.x.fn) || pgNome(p.publicos, a.x.u).localeCompare(pgNome(p.publicos, b.x.u)); });
  return r;
}
function pgSit(g) { var d = PG.d, ok = g.o && g.pct >= d.programa.min; return d.fechou ? (ok ? 'Concluinte' : 'Não concluiu') : ok ? 'Em dia' : 'Abaixo de ' + d.programa.min + '%'; }
function pgPer(x) { return periodo({ dataInicio: x.d, dataFim: x.fim }); }

// ── A tela ──
function pintaPrograma() {
  var d = PG.d, p = d.programa, ok = d.gente.filter(function (g) { return g.o && g.pct >= p.min; }).length, n = d.gente.length;
  var cx = function (v, t) { return '<div class="stat-card"><div><div class="stat-val">' + v + '</div><div class="stat-lbl">' + t + '</div></div></div>'; }, sem = d.semSala.reduce(function (s, x) { return s + x.n; }, 0);
  el('pg-corpo').innerHTML = '<div class="stats-grid">' + cx(n, 'Cursistas') + cx(ok, (d.fechou ? 'Concluintes' : 'Em dia') + (n ? ' (' + Math.round(ok / n * 100) + '%)' : '')) + cx(d.modFeitos + ' de ' + p.modulos.length, 'Módulos iniciados') + cx(new Set(d.uso.map(function (x) { return x.f; })).size, 'Encontros ligados') + '</div>' +
    (sem ? '<p class="alert alert-warn" style="margin-bottom:12px">' + sem + ' presença(s) sem sala informada em turnos que têm sala do programa. Elas não contam até a sala ser marcada, em Presença: ' + d.semSala.map(function (x) { var u = d.uso.find(function (y) { return y.f === x.f && y.t === x.t; }); return esc(u.fn + ', ' + u.tn) + ' (' + x.n + ')'; }).join('; ') + '.</p>' : '') +
    '<div class="pg-abas" role="tablist">' + [['enc', 'Encontros e listas'], ['gente', 'Cursistas'], ['polo', 'Resumo por polo']].map(function (a) { return '<button role="tab" aria-selected="' + (PG.aba === a[0]) + '" class="cargo-preset-btn' + (PG.aba === a[0] ? ' on' : '') + '" onclick="PG.aba=\'' + a[0] + '\';pintaPrograma()">' + a[1] + '</button>'; }).join('') + '</div><div id="pg-aba"></div>';
  ({ enc: pgEnc, gente: pgGente, polo: pgPolo })[PG.aba]();
}
function pgEnc() {
  var d = PG.d, p = d.programa;
  el('pg-aba').innerHTML = d.enc.length ? '<div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Módulo</th><th>Encontro</th><th>Público</th><th>Horas</th><th>Presentes</th><th></th></tr></thead><tbody>' + d.enc.map(function (e, i) {
    return '<tr><td>' + esc(pgNome(p.modulos, e.x.m)) + '</td><td><b>' + esc(e.x.fn) + '</b><br><small style="color:var(--muted)">' + pgPer(e.x) + (e.x.polos.length ? ' · ' + esc(e.x.polos.join(', ')) : '') + '</small>' + (e.x.sc ? '' : ' <span class="badge b-blue">dentro de outra formação</span>') + '</td><td>' + esc(pgNome(p.publicos, e.x.u) || 'Todos juntos') + '</td><td>' + e.i.reduce(function (s, j) { return s + d.uso[j].ch; }, 0) + ' h</td><td>' + e.g.length + '</td><td><button class="btn btn-secondary btn-sm" onclick="pgLista([' + i + '])"' + (e.g.length ? '' : ' disabled') + '><i class="fa-solid fa-print"></i> Lista</button></td></tr>';
  }).join('') + '</tbody></table></div></div><button class="btn btn-primary" style="margin-top:12px" onclick="pgLista()"><i class="fa-solid fa-print"></i> Imprimir todas as listas</button>' :
    '<div class="card"><div class="empty-state"><i class="fa-solid fa-calendar-days"></i><div class="empty-title">Nenhum encontro ligado</div><p>Crie os encontros do módulo ou aproveite uma jornada que já existe.</p></div></div>';
}
function pgFiltro() { var u = el('pg-fu').value, o = el('pg-fp').value, s = el('pg-fs').value, d = PG.d; return d.gente.filter(function (g) { return (!u || g.u === u) && (!o || (g.polo || 'Sem polo') === o) && (!s || (s === 'ok') === !!(g.o && g.pct >= d.programa.min)); }); }
function pgLinhas(l) { var p = PG.d.programa; return l.map(function (g, i) { return [i + 1, g.nome, g.cpf, g.cargo, g.escola, g.polo || 'Sem polo', pgNome(p.publicos, g.u) || '-'].concat(p.modulos.map(function (m) { var x = g.m[m.id]; return x[1] ? x[0] + '/' + x[1] : '-'; })).concat([g.h + ' h', g.o ? g.pct + '%' : '-', g.o ? pgSit(g) : '-']); }); }
function pgCab() { return ['Nº', 'Cursista', 'CPF', 'Cargo', 'Escola ou setor', 'Polo', 'Público'].concat(PG.d.programa.modulos.map(function (m) { return m.nome; })).concat(['Horas', 'Frequência', 'Situação']); }
function pgGente() {
  var d = PG.d, p = d.programa, polos = {}; d.gente.forEach(function (g) { polos[g.polo || 'Sem polo'] = 1; });
  el('pg-aba').innerHTML = '<div class="card" style="margin-bottom:12px"><div class="card-body"><div class="form-grid-3"><div class="fg"><label for="pg-fu">Público</label><select id="pg-fu" onchange="pgTab()"><option value="">Todos</option>' + p.publicos.map(function (u) { return '<option value="' + esc(u.id) + '">' + esc(u.nome) + '</option>'; }).join('') + '</select></div><div class="fg"><label for="pg-fp">Polo</label><select id="pg-fp" onchange="pgTab()"><option value="">Todos</option>' + Object.keys(polos).sort().map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div><div class="fg"><label for="pg-fs">Situação</label><select id="pg-fs" onchange="pgTab()"><option value="">Todas</option><option value="ok">' + (d.fechou ? 'Concluintes' : 'Em dia') + '</option><option value="nao">Abaixo de ' + p.min + '%</option></select></div></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-primary btn-sm" onclick="pgImprimeGente()"><i class="fa-solid fa-print"></i> Imprimir</button><button class="btn btn-secondary btn-sm" onclick="pgCsv()"><i class="fa-solid fa-download"></i> Baixar planilha</button></div></div></div><div id="pg-tab"></div>'; pgTab();
}
function pgTab() { var l = pgFiltro(); el('pg-tab').innerHTML = l.length ? '<div class="card">' + tabela(pgCab().map(esc), pgLinhas(l)) + '</div>' : '<div class="card"><div class="card-body">Ninguém com esse filtro.</div></div>'; }
function pgResumo() {
  var d = PG.d, p = d.programa, a = {}; d.gente.forEach(function (g) { var x = a[g.polo || 'Sem polo'] = a[g.polo || 'Sem polo'] || { t: 0, ok: 0, u: {} }; x.t++; x.u[g.u] = (x.u[g.u] || 0) + 1; if (g.o && g.pct >= p.min) x.ok++; });
  var l = Object.keys(a).sort().map(function (k) { var x = a[k]; return [k].concat(p.publicos.map(function (u) { return x.u[u.id] || 0; })).concat([x.t, x.ok, Math.round(x.ok / x.t * 100) + '%']); }), n = d.gente.length, ok = d.gente.filter(function (g) { return g.o && g.pct >= p.min; }).length;
  if (l.length) l.push(['TOTAL'].concat(p.publicos.map(function (u) { return d.gente.filter(function (g) { return g.u === u.id; }).length; })).concat([n, ok, Math.round(ok / n * 100) + '%']));
  return { cab: ['Polo'].concat(p.publicos.map(function (u) { return u.nome; })).concat(['Cursistas', d.fechou ? 'Concluintes' : 'Em dia', '%']), l: l };
}
function pgPolo() { var r = pgResumo(); el('pg-aba').innerHTML = r.l.length ? '<div class="card">' + tabela(r.cab.map(esc), r.l) + '</div><button class="btn btn-primary" style="margin-top:12px" onclick="pgImprimePolo()"><i class="fa-solid fa-print"></i> Imprimir</button>' : '<div class="card"><div class="card-body">Ainda não há cursistas.</div></div>'; }

// ── Impressão ──
function pgFolha(tit, sub, cab, l) { var p = PG.d.programa; return '<div class="pc"><img src="logo.png" alt=""><div><b>PREFEITURA MUNICIPAL DE VISEU<br>SECRETARIA MUNICIPAL DE EDUCAÇÃO - SEMED</b><br>' + esc((p.nome + ' ' + p.ano).toUpperCase()) + '<br>' + esc(tit) + '</div></div><p>' + sub + '</p><table><thead><tr>' + cab.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' + l.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>'; }
function pgHora(t) { t = String(t || ''); return t.length >= 16 ? t.slice(11, 16) : 'Presente'; }
function pgLista(q) {
  var d = PG.d, p = d.programa, l = (q || d.enc.map(function (e, i) { return i; })).map(function (i) { return d.enc[i]; }).filter(function (e) { return e.g.length; }); if (!l.length) return toast('Ainda não há presenças.', 'err');
  el('papel').innerHTML = l.map(function (e, n) {
    var ts = e.i.map(function (j) { return d.uso[j]; });
    return '<section' + (n ? ' style="break-before:page"' : '') + '>' + pgFolha('LISTA DE PRESENÇA', esc(pgNome(p.modulos, e.x.m)) + ' · ' + esc(pgNome(p.publicos, e.x.u) || 'Todos os públicos') + ' · ' + pgPer(e.x) + (e.x.local ? ' · ' + esc(e.x.local) : '') + (e.x.polos.length ? '<br>Polos: ' + esc(e.x.polos.join(', ')) : '') + '<br>' + (e.x.sc ? '' : 'Realizado durante: ' + esc(e.x.fn) + ' · ') + 'Carga horária: ' + ts.reduce(function (s, x) { return s + x.ch; }, 0) + ' h · Presentes: ' + e.g.length,
      ['Nº', 'Nome', 'CPF', 'Cargo', 'Escola ou setor', 'Polo'].concat(ts.map(function (x) { return x.tn; })).concat(['Horas']),
      e.g.map(function (g, k) { var h = 0, c = e.i.map(function (j) { var z = g.pr.find(function (w) { return w[0] === j; }); if (z) h += d.uso[j].ch; return z ? pgHora(z[1]) : 'Ausente'; }); return [k + 1, g.nome, g.cpf, g.cargo, g.escola, g.polo || '-'].concat(c).concat([h + ' h']); })) + '<p style="font-weight:400">Presença registrada no Sistema de Formações, por QR ou pela equipe. O horário é o do registro.</p></section>';
  }).join(''); window.print();
}
function pgImprimeGente() { var l = pgFiltro(), d = PG.d, u = el('pg-fu'), o = el('pg-fp'); if (!l.length) return toast('Ninguém com esse filtro.', 'err'); el('papel').innerHTML = pgFolha('FREQUÊNCIA DOS CURSISTAS', esc(u.selectedOptions[0].text === 'Todos' ? 'Todos os públicos' : u.selectedOptions[0].text) + ' · ' + esc(o.value || 'Todos os polos') + ' · ' + l.length + ' cursista(s) · Frequência mínima: ' + d.programa.min + '%', pgCab(), pgLinhas(l)); window.print(); }
function pgImprimePolo() { var r = pgResumo(); el('papel').innerHTML = pgFolha('RESUMO POR POLO', 'Frequência mínima: ' + PG.d.programa.min + '%', r.cab, r.l); window.print(); }
function pgCsv() {
  var q = function (x) { x = String(x === undefined || x === null ? '' : x); if (/^[=+@]/.test(x)) x = "'" + x; return '"' + x.replace(/"/g, '""') + '"'; }, a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + [pgCab()].concat(pgLinhas(pgFiltro()).map(function (l) { return l.map(function (x) { return /^\d+\/\d+$/.test(x) ? x.replace('/', ' de ') : x; }); })).map(function (l) { return l.map(q).join(';'); }).join('\r\n')], { type: 'text/csv' })); a.download = 'cursistas-do-programa.csv'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
}

// ── Cadastro ──
function editarPrograma(novo) {
  var p = novo ? null : PG.d && PG.d.programa; PG.ed = p; el('pe-tit').textContent = p ? 'Editar programa' : 'Novo programa'; el('pe-mod-cx').style.display = p ? 'none' : ''; el('pe-del').style.display = p ? '' : 'none';
  el('pe-nome').value = p ? p.nome : ''; el('pe-ano').value = p ? p.ano : agora().slice(0, 4) * 1 + (agora().slice(5, 7) >= '11' ? 1 : 0); el('pe-pol').value = p ? p.politica || '' : ''; el('pe-min').value = p ? p.min : 75;
  el('pe-mods').value = p ? p.modulos.map(function (m) { return m.nome; }).join('\n') : ''; el('pe-pubs').value = p ? p.publicos.map(function (m) { return m.nome; }).join('\n') : '';
  if (!p) { el('pe-modelo').innerHTML = Object.keys(PG_MODELOS).map(function (k) { return '<option>' + esc(k) + '</option>'; }).join(''); usaModelo(); } openModal('modal-programa');
}
function usaModelo() { var k = el('pe-modelo').value, m = PG_MODELOS[k]; el('pe-nome').value = k === 'Outro programa' ? '' : k; el('pe-pol').value = m.politica; el('pe-mods').value = m.modulos.join('\n'); el('pe-pubs').value = m.publicos.join('\n'); }
// Mantém o código de cada linha: pela mesma escrita ou, se só renomeou, pela posição
function pgLinhasId(txt, ant) { var l = txt.split('\n').map(function (x) { return x.trim(); }).filter(Boolean), usado = {}, r = l.map(function (n) { var a = (ant || []).find(function (x) { return x.nome === n && !usado[x.id]; }); if (a) usado[a.id] = 1; return { id: a ? a.id : '', nome: n }; }); if (ant && ant.length === l.length) r.forEach(function (x, i) { if (!x.id && !usado[ant[i].id]) { x.id = ant[i].id; usado[x.id] = 1; } }); return r; }
function salvarPrograma() {
  var p = PG.ed, m = pgLinhasId(el('pe-mods').value, p && p.modulos), u = pgLinhasId(el('pe-pubs').value, p && p.publicos);
  if (p && PG.d.uso.some(function (x) { return !m.some(function (y) { return y.id === x.m; }) || x.u && !u.some(function (y) { return y.id === x.u; }); })) return toast('Um módulo ou público retirado já tem encontros ligados. Renomeie em vez de apagar.', 'err');
  lockBtn('pe-ok'); pgChama('salvarPrograma', [{ id: p ? p.id : '', nome: el('pe-nome').value, ano: el('pe-ano').value, politica: el('pe-pol').value, min: el('pe-min').value, modulos: m, publicos: u }], function (r) { unlockBtn('pe-ok'); if (!r) return; closeModal('modal-programa'); toast('Programa salvo.', 'ok'); carregarProgramas(r.id); });
}
function excluirPrograma() { var p = PG.ed; confirm2('Excluir programa', 'As formações e as presenças continuam. Só o cadastro do programa sai.', function () { pgChama('salvarPrograma', [Object.assign({}, p, { excluir: true })], function (r) { if (!r) return; closeModal('modal-programa'); toast('Programa excluído.', 'ok'); PG.d = null; carregarProgramas(); }); }); }

// ── Criar os encontros de um módulo ──
function criarEncontrosModulo() {
  var p = PG.d && PG.d.programa; if (!p) return; var prox = p.modulos.find(function (m) { return !PG.d.uso.some(function (x) { return x.m === m.id; }); }) || p.modulos[0];
  abrirJornada(); _jp = { p: p }; var g = {}, l = []; PG.d.uso.forEach(function (x) { if (x.polos.length && !g[x.f]) { g[x.f] = 1; if (!l.some(function (y) { return y.join() === x.polos.join(); })) l.push(x.polos); } }); if (l.length < 2) l = PG_POLOS;
  _enc = l.map(function (o) { return { ini: '', fim: '', local: '', polos: o.slice() }; }); pintaEnc();
  el('jo-tit').textContent = 'Encontros de ' + p.nome; el('jo-aviso').innerHTML = 'O sistema cria todos os encontros do módulo, com uma sala para cada público. A presença já conta para o programa. <b>Não sai certificado por encontro</b>: o do programa fica para o fim do ano.';
  el('jo-nome-cx').style.display = el('jo-salas-cx').style.display = 'none'; el('jo-prog').style.display = '';
  el('jo-mod').innerHTML = p.modulos.map(function (m) { return '<option value="' + esc(m.id) + '"' + (m === prox ? ' selected' : '') + '>' + esc(m.nome) + '</option>'; }).join(''); el('jo-junto').checked = false; jpNome();
  el('jo-pubs').textContent = 'Salas: ' + p.publicos.map(function (u) { return u.nome; }).join(', ') + '.';
}
function jpNome() { if (_jp) el('jo-nome').value = _jp.p.nome + ' ' + _jp.p.ano + ' - ' + pgNome(_jp.p.modulos, el('jo-mod').value); }
function jpTurno(x, k) { var p = _jp.p, m = el('jo-mod').value; x.sc = 1; if (!k && el('jo-junto').checked || p.publicos.length === 1) x.pg = { p: p.id, m: m, u: p.publicos.length === 1 ? p.publicos[0].id : '' }; else x.salas = p.publicos.map(function (u) { var s = novaSala(u.nome); s.pg = { p: p.id, m: m, u: u.id }; return s; }); }

// ── Aproveitar uma jornada que já existe ──
function aproveitarJornada() {
  var p = PG.d && PG.d.programa; if (!p) return; var com = function (f) { return JSON.parse(f.turnos || '[]').some(function (t) { return !t.sc && (t.salas || []).length; }); }, fs = S.formacoes.filter(com), g = {};
  fs.forEach(function (f) { if (f.grupo) g[f.grupo] = 1; }); if (!fs.length) return toast('Nenhuma formação com salas. Divida a jornada em salas primeiro.', 'err');
  el('aj-f').innerHTML = Object.keys(g).sort().map(function (n) { return '<option value="g:' + esc(n) + '">' + esc(n) + ' (todos os encontros)</option>'; }).join('') + fs.slice().reverse().map(function (f) { return '<option value="' + esc(f.id) + '">' + esc(f.nome) + ' (' + fmtDate(f.dataInicio) + ')</option>'; }).join('');
  el('aj-m').innerHTML = p.modulos.map(function (m) { return '<option value="' + esc(m.id) + '">' + esc(m.nome) + '</option>'; }).join(''); ajPinta(); openModal('modal-aproveita');
}
function ajFs() { var v = el('aj-f').value; return S.formacoes.filter(function (f) { return v.slice(0, 2) === 'g:' ? f.grupo === v.slice(2) : f.id === v; }); }
function ajPinta() {
  var p = PG.d.programa, m = el('aj-m').value, n = {}, t = {}; ajFs().forEach(function (f) { JSON.parse(f.turnos || '[]').forEach(function (x, i) { (x.salas || []).forEach(function (s) { t[i] = t[i] || x.nome; n[s.nome] = n[s.nome] || ''; if (s.pg && s.pg.p === p.id && s.pg.m === m) n[s.nome] = s.pg.u; }); }); });
  var um = ajFs().length === 1; PG.aj = Object.keys(n);
  el('aj-s').innerHTML = PG.aj.map(function (k, i) { return '<div class="aj-ln"><span>' + esc(k) + '</span><select id="aj-s' + i + '" aria-label="Público da sala ' + esc(k) + '"><option value="">Não conta</option>' + p.publicos.map(function (u) { return '<option value="' + esc(u.id) + '"' + (n[k] === u.id ? ' selected' : '') + '>' + esc(u.nome) + '</option>'; }).join('') + '</select></div>'; }).join('');
  el('aj-t').innerHTML = Object.keys(t).map(function (i) { i = Number(i); return '<label><input type="checkbox" value="' + i + '" checked> ' + (um ? esc(t[i]) : (Math.floor(i / 2) + 1) + 'º dia, ' + (i % 2 ? 'tarde' : 'manhã')) + '</label>'; }).join('');
}
function salvarAproveita() {
  var s = {}; PG.aj.forEach(function (k, i) { s[k] = el('aj-s' + i).value; }); var t = [].slice.call(document.querySelectorAll('#aj-t input:checked')).map(function (x) { return Number(x.value); });
  if (!t.length) return toast('Marque ao menos um turno.', 'err'); lockBtn('aj-ok');
  pgChama('ligarPrograma', [{ p: PG.d.programa.id, m: el('aj-m').value, fids: ajFs().map(function (f) { return f.id; }), salas: s, turnos: t }], function (r) { unlockBtn('aj-ok'); if (!r) return; closeModal('modal-aproveita'); toast(r.salas + ' sala(s) ligadas em ' + r.encontros + ' encontro(s).' + (r.outro ? ' ' + r.outro + ' já contam para outro programa e não mudaram.' : ''), r.outro ? 'inf' : 'ok'); loadInitData(); abrirPrograma(); });
}
// No editor da formação: só mostra a ligação, para não se perder ao salvar
function pgRotulo(pg) { if (!pg) return ''; var p = (PG.lista || []).find(function (x) { return x.id === pg.p; }); return '<div style="flex-basis:100%;font-size:12px;color:var(--green);font-weight:600"><i class="fa-solid fa-layer-group"></i> Conta para ' + (p ? esc(p.nome + ' ' + p.ano + ' · ' + pgNome(p.modulos, pg.m) + (pg.u ? ' · ' + pgNome(p.publicos, pg.u) : '')) : 'um programa') + '</div>'; }

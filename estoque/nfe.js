// Lê o XML da NF-e. A mesma função é usada no aplicativo e na leitura dos e-mails.
function lerNfe(xml) {
  xml = String(xml || '').replace(/^\uFEFF/, '');
  function g(t, s) { var m = new RegExp('<(?:\\w+:)?' + t + '(?:\\s[^>]*)?>([\\s\\S]*?)</(?:\\w+:)?' + t + '>').exec(s || ''); return m ? m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1') : ''; }
  function t(tag, s) { return g(tag, s).replace(/<[^>]+>/g, ' ').replace(/&#x([0-9a-f]+);/gi, function (_, h) { return String.fromCharCode(parseInt(h, 16)); }).replace(/&#(\d+);/g, function (_, d) { return String.fromCharCode(d); }).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(); }
  if (/<(?:\w+:)?(procEventoNFe|envEvento|retEvento)\b/.test(xml) && !/<(?:\w+:)?infNFe\b/.test(xml)) return { erro: 'Este XML é de um evento (cancelamento ou carta de correção), não da nota.' };
  if (/<(?:\w+:)?resNFe\b/.test(xml)) return { erro: 'Este XML é só o resumo da nota, sem os itens. Baixe o XML completo.' };
  if (/<(?:\w+:)?(infNFSe|CompNfse|Nfse)\b/i.test(xml)) return { erro: 'Esta nota é de serviço (NFS-e) e não tem produtos para o estoque.' };
  var inf = /<(?:\w+:)?infNFe\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?infNFe>/.exec(xml); if (!inf) return { erro: 'Este arquivo não é o XML de uma nota fiscal eletrônica.' };
  var ch = (/Id\s*=\s*["']NFe([0-9A-Z]{44})["']/i.exec(inf[1]) || [])[1] || t('chNFe', xml), c = inf[2], ide = g('ide', c), em = g('emit', c), de = g('dest', c), itens = [], re = /<(?:\w+:)?det\b[^>]*>([\s\S]*?)<\/(?:\w+:)?det>/g, m;
  if (!chaveOk(ch)) return { erro: 'A chave de acesso desta nota não confere. O arquivo pode estar alterado.' };
  while ((m = re.exec(c))) { var p = g('prod', m[1]); itens.push({ c: t('cProd', p).slice(0, 60), n: t('xProd', p).slice(0, 120), u: t('uCom', p).slice(0, 6).toUpperCase(), q: Number(t('qCom', p)) || 0, v: Number(t('vUnCom', p)) || 0, k: t('NCM', p).slice(0, 8) }); }
  if (!itens.length) return { erro: 'Não encontrei itens nesta nota.' };
  var emp = /empenho[^0-9]{0,25}([0-9][0-9A-Za-z\/.\-]{2,24})/i.exec(t('infAdic', c)), st = t('cStat', g('protNFe', xml));
  return { chave: ch.toUpperCase(), numero: t('nNF', ide), serie: t('serie', ide), emissao: (t('dhEmi', ide) || t('dEmi', ide)).slice(0, 10), fcnpj: t('CNPJ', em) || t('CPF', em), fornecedor: t('xNome', em).slice(0, 120), dcnpj: t('CNPJ', de) || t('CPF', de), destinatario: t('xNome', de).slice(0, 120), total: t('vNF', g('ICMSTot', c)) || String(itens.reduce(function (s, i) { return s + i.q * i.v; }, 0).toFixed(2)), autorizada: st === '100' || st === '150' ? 'sim' : st ? 'nao' : '', empenho: emp ? emp[1].replace(/[.\-\/]+$/, '') : '', itens: itens };
}
// Dígito verificador da chave (aceita também o CNPJ com letras)
function chaveOk(k) { k = String(k || '').toUpperCase(); if (!/^[0-9A-Z]{43}\d$/.test(k)) return false; for (var s = 0, p = 2, i = 42; i >= 0; i--) { s += (k.charCodeAt(i) - 48) * p; p = p === 9 ? 2 : p + 1; } var r = s % 11; return Number(k[43]) === (r < 2 ? 0 : 11 - r); }

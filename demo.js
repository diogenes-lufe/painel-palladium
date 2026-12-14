/* DEMONSTRAÇÃO do Painel Palladium. Responde no lugar do servidor, só com exemplos inventados.
   Nada sai do aparelho: o que a pessoa escreve fica nesta aba e some quando ela é fechada. */
(function () {
'use strict';
const PRE = 'palladium_demo_', MEM = PRE + 'estado', buscar = window.fetch.bind(window);
window.PALLADIUM_GUARDA = PRE; window.PALLADIUM_SERVIDOR = 'demonstracao';
let D = window.DEMO;
try { const x = sessionStorage.getItem(MEM); if (x) D = JSON.parse(x); } catch (e) { /* começa do zero */ }
const guardar = () => { try { sessionStorage.setItem(MEM, JSON.stringify(D)); } catch (e) { /* sem espaço: vale até recarregar */ } };
const marcar = quem => { try { localStorage.setItem(PRE + 'token', quem); localStorage.setItem(PRE + 'lado', quem === 'sonia' ? 'g' : 'm'); } catch (e) { /* navegador sem memória */ } };
let quem = ''; try { quem = localStorage.getItem(PRE + 'token'); } catch (e) { /* idem */ }
if (quem !== 'ana' && quem !== 'sonia') { quem = 'ana'; marcar(quem); }

const id = () => Math.random().toString(16).slice(2, 12), agora = () => new Date().toISOString(), hoje = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date()), copia = x => JSON.parse(JSON.stringify(x));
const falha = m => { throw new Error(m); }, SO_REAL = 'Isto é uma demonstração. Esta parte só funciona no aplicativo de verdade.';
const A = D.ana, G = D.sonia, gest = () => G.inicio.gestao, achar = (l, i) => (l || []).find(x => x.id === i);
const nomes = l => (l || []).map((a, n) => ({ n: n, nome: a.nome, tipo: '', tam: Math.round(a.dados.length * 0.75) }));
const eu = q => D[q].inicio.eu, curta = q => achar(G.gDestinos, (G.gDestinos.find(p => p.nome === eu(q).nome) || {}).id);

const R = {
  estado: () => D.estado, sair: () => null, entrar: () => ({ token: 'ana' }), gFila: () => ({ enviados: 0, restam: 0 }),
  async arquivo(d) {
    if (d.origem !== 'mural') return { nome: 'arquivo-de-exemplo.pdf', tipo: 'application/pdf', dados: D.pdf };
    const m = achar(G.inicio.mural, d.id); if (m && m.foto) return { nome: 'foto.jpg', tipo: 'image/jpeg', dados: m.foto };
    const u = new Uint8Array(await (await buscar('demo-propaganda.jpg')).arrayBuffer()); let t = ''; u.forEach(x => { t += String.fromCharCode(x); });
    return { nome: 'foto.jpg', tipo: 'image/jpeg', dados: btoa(t) };
  },
  avisoLido(d, q) { const a = achar(D[q].inicio.avisos, d.id); if (a) a.novo = false; },
  avisoCiente(d, q) { const a = achar(D[q].inicio.avisos, d.id), n = eu(q).nome; a.ciente = true; a.novo = false; const g = G['gAviso:' + d.id], r = achar(G.gAvisos, d.id); if (g) { const x = g.entregas.find(y => y.nome === n); if (x) x.lido = x.ciente = agora(); } if (r) { r.n.cientes++; r.n.lidos++; } },
  votar(d, q) { [A.inicio.enquetes, G.inicio.enquetes, G.gEnquetes].forEach((l, n) => { const x = achar(l, d.id); if (!x) return; x.votos++; if (n === (q === 'ana' ? 0 : 1)) x.meu = d.opcao; if (G.gEnquetes && x.placar) x.placar[d.opcao]++; }); },
  conversaNova(d, q) {
    const c = { id: id(), numero: G.gConversas.length + 1, tipo: d.tipo, assunto: d.assunto, status: 'Recebida', em: agora(), mudou: agora(), novo: false }, msg = { id: id(), lado: 'morador', autor: eu(q).nome, texto: d.texto, em: agora(), anexos: nomes(d.anexos) };
    D[q].inicio.conversas.unshift(c); D[q]['conversaVer:' + c.id] = Object.assign({}, c, { mensagens: [msg] });
    const g = Object.assign({}, c, { novo: true, pessoa: curta(q) }); G.gConversas.unshift(g); G['conversaVer:' + c.id] = Object.assign({}, g, { mensagens: [copia(msg)] }); gest().conversas++; return { id: c.id };
  },
  conversaVer(d, q) { const r = D[q]['conversaVer:' + d.id] || falha('Conversa não encontrada.'), l = achar(d.gestao ? G.gConversas : D[q].inicio.conversas, d.id); if (l && l.novo) { l.novo = false; if (d.gestao && gest().conversas) gest().conversas--; } return r; },
  conversaResponder(d, q) {
    const m = { id: id(), lado: d.gestao ? 'gestao' : 'morador', autor: eu(q).nome, texto: d.texto, em: agora(), anexos: nomes(d.anexos) };
    ['ana', 'sonia'].forEach(x => { const v = D[x]['conversaVer:' + d.id]; if (v) { v.mensagens.push(copia(m)); if (d.gestao && v.status === 'Recebida') v.status = 'Em andamento'; } });
    const a = achar(A.inicio.conversas, d.id), g = achar(G.gConversas, d.id); [a, g].forEach(x => { if (x && d.gestao && x.status === 'Recebida') x.status = 'Em andamento'; });
    if (d.gestao) { if (a) a.novo = true; } else if (g) { if (!g.novo) gest().conversas++; g.novo = true; }
  },
  gConversaStatus(d) { [achar(A.inicio.conversas, d.id), achar(G.gConversas, d.id), A['conversaVer:' + d.id], G['conversaVer:' + d.id]].forEach(x => { if (x) x.status = d.status; }); },
  denunciar(d, q) {
    const n = { id: id(), numero: G.gDenuncias.length + 1, categoria: d.categoria, local: d.local || '', texto: d.texto, conselho: !!d.sobre_gestao, status: 'Recebida', dia: hoje(), anexos: nomes(d.anexos), mensagens: [] };
    if (!n.conselho) { const g = Object.assign(copia(n), { novo: true }); if (d.identificada) g.pessoa = curta(q); G.gDenuncias.unshift(g); G['gDenuncia:' + n.id] = copia(g); gest().denuncias++; }
    if (d.identificada) { D[q].inicio.denuncias.unshift({ id: n.id, numero: n.numero, categoria: n.categoria, status: n.status, dia: n.dia, novo: false }); D[q]['minhaDenuncia:' + n.id] = n; return { id: n.id }; }
    const cod = 'EXEMPLO-' + (Object.keys(D.codigos = D.codigos || {}).length + 1); D.codigos[cod] = n.id; D.anon = D.anon || {}; D.anon[n.id] = n; return { codigo: cod };
  },
  denunciaVer: d => (D.anon || {})[(D.codigos || {})[String(d.codigo || '').trim().toUpperCase()]] || falha('Não achei denúncia com este código. Nesta demonstração, use o código que apareceu ao enviar.'),
  denunciaResponder(d) { const n = R.denunciaVer(d), g = G['gDenuncia:' + n.id], x = { lado: 'denunciante', texto: d.texto, dia: hoje() }; n.mensagens.push(x); if (g) g.mensagens.push(copia(x)); return n; },
  minhaDenuncia(d, q) { const m = D[q]['minhaDenuncia:' + d.id] || falha('Denúncia não encontrada.'), l = achar(D[q].inicio.denuncias, d.id), g = G['gDenuncia:' + d.id]; if (l) l.novo = false; if (d.texto) { const x = { lado: 'denunciante', texto: d.texto, dia: hoje() }; m.mensagens.push(x); if (g) g.mensagens.push(copia(x)); } return m; },
  gDenuncia(d) {
    const g = G['gDenuncia:' + d.id] || falha('Denúncia não encontrada.'), l = achar(G.gDenuncias, d.id), m = A['minhaDenuncia:' + d.id] || (D.anon || {})[d.id], li = achar(A.inicio.denuncias, d.id);
    if (l && l.novo) { l.novo = false; if (gest().denuncias) gest().denuncias--; }
    if (d.texto) { const x = { lado: 'gestao', texto: d.texto, dia: hoje() }; g.mensagens.push(x); if (m) m.mensagens.push(copia(x)); if (li) li.novo = true; }
    if (d.status) [g, l, m, li].forEach(x => { if (x) x.status = d.status; }); return g;
  },
  gMuralNovo(d) { const m = { id: id(), tipo: d.tipo, titulo: d.titulo, texto: d.texto || '', link: '', ate: d.ate || '', em: agora(), venceu: false, imagem: null }, f = (d.anexos || [])[0]; if (f) { m.imagem = nomes([f])[0]; m.foto = f.dados; } G.inicio.mural.unshift(m); A.inicio.mural.unshift(copia(m)); },
  gMuralTirar(d) { [A, G].forEach(x => { x.inicio.mural = x.inicio.mural.filter(m => m.id !== d.id); }); },
  gEnqueteNova(d) { const o = (d.opcoes || []).map(x => x.trim()).filter(Boolean); if (o.length < 2) falha('Escreva pelo menos duas opções.'); const n = { id: id(), pergunta: d.pergunta, detalhe: d.detalhe || '', opcoes: o, ate: d.ate || '', fechada: false, votos: 0, meu: null }; A.inicio.enquetes.unshift(copia(n)); n.placar = o.map(() => 0); G.inicio.enquetes.unshift(copia(n)); G.gEnquetes.unshift(n); },
  gAvisoNovo(d) {
    if (d.quando) falha('Na demonstração o aviso só pode ser enviado na hora. No aplicativo de verdade dá para agendar.');
    const l = d.alvos || [], ps = G.gDestinos.filter(p => d.destino === 'todos' || l.includes(d.destino === 'tipos' ? p.tipo : d.destino === 'blocos' ? p.bloco : p.id));
    const a = { id: id(), titulo: d.titulo, texto: d.texto, categoria: d.categoria, em: agora(), autor: eu('sonia').nome, anexos: nomes(d.anexos) };
    ['ana', 'sonia'].forEach(q => { if (ps.some(p => p.nome === eu(q).nome)) D[q].inicio.avisos.unshift(Object.assign(copia(a), { pessoal: d.destino === 'pessoas', novo: true, ciencia: !!d.ciencia, ciente: false })); });
    const b = { status: 'enviado', quando: '', destino: d.destino, ciencia: !!d.ciencia };
    G['gAviso:' + a.id] = Object.assign({}, a, b, { entregas: ps.map(p => ({ id: id(), nome: p.nome, apto: p.apto, bloco: p.bloco, email: d.email ? 'enviado' : '', whats: d.whats ? 'manual' : '', lido: '', ciente: '', link: d.whats ? 'https://wa.me/55' + p.whatsapp : '' })) });
    G.gAvisos.unshift(Object.assign({ id: a.id, titulo: a.titulo, categoria: a.categoria, em: a.em, autor: a.autor }, b, { n: { total: ps.length, lidos: 0, cientes: 0, fila: 0, manual: d.whats ? ps.length : 0, erro: 0 } }));
    if (d.whats) gest().whats += ps.length; return { id: a.id };
  },
  gWhatsEnviado(d) { Object.keys(G).filter(k => k.indexOf('gAviso:') === 0).forEach(k => { const x = achar(G[k].entregas, d.id); if (x && x.whats === 'manual') { x.whats = 'enviado'; if (gest().whats) gest().whats--; const r = achar(G.gAvisos, G[k].id); if (r && r.n.manual) r.n.manual--; } }); },
  gPessoaAcao(d) {
    const p = achar(G.gPessoas, d.id); if (!p) falha('Pessoa não encontrada.'); if (p.status === 'pendente') gest().pendentes--;
    if (d.fazer === 'aprovar') { p.status = 'ativo'; gest().moradores++; G.gDestinos.push({ id: p.id, nome: p.nome, apto: p.apto, bloco: p.bloco, tipo: p.tipo, whatsapp: p.whatsapp }); }
    else if (d.fazer === 'bloquear') p.status = 'bloqueado'; else if (d.fazer === 'desbloquear') p.status = 'ativo'; else G.gPessoas = G.gPessoas.filter(x => x.id !== d.id);
  }
};
async function responder(corpo) {
  const p = JSON.parse(corpo), q = p.token === 'sonia' ? 'sonia' : 'ana', d = p.dados || {}; let r;
  await new Promise(ok => setTimeout(ok, 120));
  try {
    const ch = p.acao + (d.id ? ':' + d.id : '');
    if (R[p.acao]) { r = await R[p.acao](d, q); guardar(); } else if (Object.prototype.hasOwnProperty.call(D[q], ch)) r = D[q][ch]; else falha(SO_REAL);
    return { ok: true, dados: copia(r === undefined ? null : r) };
  } catch (x) { return { ok: false, erro: x.message }; }
}
window.fetch = (u, o) => u === 'demonstracao' ? responder(o.body).then(r => ({ json: () => Promise.resolve(r) })) : Promise.reject(new Error('A demonstração não usa a internet.'));

/* Faixa do topo: troca de visão. */
document.querySelectorAll('#demo button').forEach(b => {
  b.setAttribute('aria-pressed', String(b.dataset.quem === quem));
  b.addEventListener('click', () => { if (b.dataset.quem === 'zerar') { try { sessionStorage.removeItem(MEM); } catch (e) { /* nada guardado */ } marcar('ana'); } else marcar(b.dataset.quem); history.replaceState(null, '', location.pathname); location.reload(); });
});
/* Nenhum exemplo liga, manda mensagem ou sai desta página. */
document.addEventListener('click', ev => { const a = ev.target.closest('a[href]'); if (!a || !/^(https?:|tel:|mailto:)/.test(a.getAttribute('href'))) return; ev.preventDefault(); const c = document.querySelector('#demo-aviso'); c.textContent = /wa\.me/.test(a.href) ? 'No aplicativo de verdade, aqui abre o WhatsApp com a mensagem pronta.' : /^tel:/.test(a.getAttribute('href')) ? 'No aplicativo de verdade, aqui o celular faz a ligação.' : 'No aplicativo de verdade, aqui abre o endereço indicado.'; c.hidden = false; clearTimeout(c.t); c.t = setTimeout(() => { c.hidden = true; }, 6000); }, true);
})();

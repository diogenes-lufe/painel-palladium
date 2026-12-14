/* PAINEL PALLADIUM: telas do morador e da administração. */
(function () {
'use strict';
if (window.top !== window.self) { document.body.textContent = 'Abra o Painel Palladium direto no navegador.'; return; }

/* ---------- Base ---------- */
const $ = (s, o) => (o || document).querySelector(s), $$ = (s, o) => Array.from((o || document).querySelectorAll(s));
const app = $('#app'), janela = $('#janela');
const PRE = window.PALLADIUM_GUARDA || 'palladium_';
const guarda = { get: k => { try { return localStorage.getItem(PRE + k) || ''; } catch (e) { return ''; } }, set: (k, v) => { try { v ? localStorage.setItem(PRE + k, v) : localStorage.removeItem(PRE + k); } catch (e) { /* navegador sem memória */ } } };
const S = { token: guarda.get('token'), d: null, estado: null, filtro: 'Todos', arqs: {}, modo: '', imgs: {}, lado: guarda.get('lado') || '', vez: 0 };
if (guarda.get('maior')) document.documentElement.classList.add('maior');
if (guarda.get('semajuda')) document.documentElement.classList.add('sem-ajuda');

const e = v => String(v === undefined || v === null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const FUSO = 'America/Sao_Paulo';
const data = t => !t ? '' : new Date(t.length === 10 ? t + 'T12:00:00' : t).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: FUSO });
const dataHora = t => !t ? '' : new Date(t).toLocaleString('pt-BR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: FUSO });
const fone = f => String(f || '').replace(/^(\d\d)(\d{4,5})(\d{4})$/, '($1) $2-$3');
const tam = n => n > 1048576 ? (n / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
const qtd = (n, um, varios) => n + ' ' + (n === 1 ? um : varios);

const IC = {
  painel: 'M3 4h11v16H3zM17 4h4v7h-4zM17 14h4v6h-4z', megafone: 'M4 10v5h3l9 5V5L7 10zM19 9.500a4 4 0 0 1 0 6M8 15v5h3', ideia: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.500c.800.800 1 1.500 1 2.500h6c0-1 .200-1.700 1-2.500A6 6 0 0 0 12 3', data: 'M4 6h16v15H4zM4 10h16M8 3v4M16 3v4',
  inicio: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10', sino: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4', fala: 'M4 5h16v11H9l-5 4z', urna: 'M4 20V10M10 20V4M16 20v-7M22 20H2', doc: 'M6 2h8l5 5v15H6zM14 2v6h5', mais: 'M4 6h16M4 12h16M4 18h16',
  tel: 'M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2', escudo: 'M12 2l8 3v6c0 5-3.500 9-8 11-4.500-2-8-6-8-11V5z', pessoa: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 8 0 0 1 16 0', pessoas: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21a7 7 0 0 1 14 0M16 3a4 4 0 0 1 0 8M18 14a7 7 0 0 1 4 7',
  chave: 'M15 9a5 5 0 1 0-4 5l2 2h3v3h4v-4l-5-5z', ajuste: 'M4 7h10M18 7h2M4 17h2M10 17h10M16 4v6M8 14v6', sair: 'M14 4h6v16h-6M10 8l-4 4 4 4M6 12h10', certo: 'M4 12l5 5L20 6', alerta: 'M12 3l10 18H2zM12 10v5M12 18v.5', clipe: 'M20 11l-8 8a5 5 0 0 1-7-7l9-9a3 3 0 0 1 5 5l-9 9a1 1 0 0 1-2-2l8-8', relogio: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 7v5l3 3', volta: 'M15 5l-7 7 7 7', obra: 'M14 6a4 4 0 0 0-5 5l-6 6 4 4 6-6a4 4 0 0 0 5-5l-3 2-2-2z', dinheiro: 'M3 6h18v12H3zM12 14.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5', info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 11v5M12 7.500v.5'
};
const i = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
const LOGO = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M24 48V28a8 8 0 0 1 16 0v20z" fill="#D9A93A"/><path d="M13 30h8v18h-8zM43 30h8v18h-8z" fill="#E3EDF3"/><path d="M11 50h42v3H11z" fill="#D9A93A"/></svg>';
const ICAT = { Urgente: 'alerta', 'Manutenção': 'obra', Financeiro: 'dinheiro', Assembleia: 'pessoas', Geral: 'info' };
const selo = c => `<span class="selo s-${e(c)}">${i(ICAT[c] || 'info')}${e(c)}</span>`;
const IMURAL = { Dica: 'ideia', Propaganda: 'megafone', Evento: 'data' };
const seloM = t => `<span class="selo m-${e(t)}">${i(IMURAL[t] || 'info')}${e(t)}</span>`;
const situ = s => `<span class="selo s-${s === 'Em andamento' ? 'andamento' : e(s)}">${i(s === 'Resolvida' ? 'certo' : s === 'Recebida' ? 'sino' : 'relogio')}${e(s)}</span>`;

/* Só leituras são repetidas sozinhas: repetir uma gravação poderia duplicar um envio. */
const LEITURAS = ['estado', 'conviteVer', 'denunciaVer', 'inicio', 'gAvisos', 'gAviso', 'gDestinos', 'gConversas', 'gPessoas', 'gEnquetes', 'gConfig'];
async function pedir(corpo, limite) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), limite);
  try {
    const resp = await fetch(window.PALLADIUM_SERVIDOR, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: corpo, signal: c.signal });
    return await resp.json();
  } finally { clearTimeout(t); }
}
let emCurso = 0;
async function api(acao, dados, semToken) {
  emCurso++; $('#barra').hidden = false;
  try {
    const leitura = LEITURAS.includes(acao), corpo = JSON.stringify({ token: semToken ? '' : S.token, acao: acao, dados: dados || {} });
    let r;
    for (let vez = 1; !r; vez++) {
      try { r = await pedir(corpo, leitura ? 15000 : 120000); }
      catch (x) {
        if (navigator.onLine === false) throw new Error('Você está sem internet. Tente de novo quando ela voltar.');
        if (leitura && vez < 3) continue;
        throw new Error(x.name === 'AbortError' && !leitura ? 'O servidor demorou demais para responder. Antes de repetir, confira se já não foi gravado.' : 'Não consegui falar com o servidor. Tente de novo em instantes.');
      }
    }
    if (!r.ok) {
      if (r.codigo === 'sessao' && !semToken) { esquecer(); ir('entrar'); faixa('Por segurança você saiu. Entre de novo para continuar.', true); }
      const x = new Error(r.erro); x.codigo = r.codigo; throw x;
    }
    return r.dados;
  } finally { if (--emCurso === 0) $('#barra').hidden = true; }
}
function esquecer() { S.token = ''; S.d = null; S.arqs = {}; Object.values(S.imgs).forEach(u => URL.revokeObjectURL(u)); S.imgs = {}; guarda.set('token', ''); }
function entrou(t) { S.token = t; S.d = null; guarda.set('token', t); }
let relogio, faixaEm = 0;
function limparFaixa() { $('#faixa').innerHTML = ''; }
function faixa(txt, ruim) { const f = $('#faixa'); faixaEm = Date.now(); f.innerHTML = `<div class="${ruim ? 'ruim' : ''}">${i(ruim ? 'alerta' : 'certo')}<span>${e(txt)}</span></div>`; clearTimeout(relogio); relogio = setTimeout(() => { f.innerHTML = ''; }, 8000); }
function ir(r) { if (location.hash === '#/' + r) abrir(); else location.hash = '#/' + r; }

/** Janela de pergunta. Devolve null (cancelou) ou os valores dos campos. */
function perguntar(titulo, corpo, sim, perigo) {
  return new Promise(res => {
    janela.innerHTML = `<form method="dialog"><h2 id="janela-titulo">${e(titulo)}</h2>${corpo}<div class="acoes"><button class="bt ${perigo ? 'perigo' : ''}" value="sim">${e(sim)}</button><button class="bt sec" value="nao" formnovalidate>Voltar</button></div></form>`;
    janela.returnValue = ''; janela.showModal();
    janela.onclose = () => { const v = janela.returnValue === 'sim' ? valores($('form', janela)) : null; janela.innerHTML = ''; res(v); };
  });
}
function mostrar(titulo, corpo) { janela.innerHTML = `<h2 id="janela-titulo">${e(titulo)}</h2>${corpo}<div class="acoes"><form method="dialog"><button class="bt sec">Fechar</button></form></div>`; janela.onclose = () => { janela.innerHTML = ''; }; janela.showModal(); }

/* ---------- Campos ---------- */
let nid = 0;
function campo(nome, rot, o) {
  o = o || {}; const id = 'c' + (++nid), a = `id="${id}" name="${nome}" ${o.obrig === false ? '' : 'required'} ${o.max ? 'maxlength="' + o.max + '"' : ''} ${o.dica ? 'aria-describedby="' + id + 'd"' : ''} ${o.mais || ''}`;
  const c = o.linhas ? `<textarea ${a}>${e(o.v)}</textarea>` : o.lista ? `<select ${a}>${o.lista.map(x => `<option ${x === o.v ? 'selected' : ''}>${e(x)}</option>`).join('')}</select>` :
    o.tipo === 'password' ? `<div class="com-bt"><input type="password" ${a}><button type="button" class="bt sec menor" data-f="verSenha">Mostrar</button></div>` : `<input type="${o.tipo || 'text'}" value="${e(o.v)}" ${a}>`;
  return `<div class="campo"><label for="${id}">${e(rot)}${o.obrig === false ? ' <span class="suave">(opcional)</span>' : ''}</label>${o.dica ? `<small id="${id}d">${e(o.dica)}</small>` : ''}${c}</div>`;
}
const marca = (nome, rot, v, o) => `<label class="op"><input type="${(o && o.tipo) || 'checkbox'}" name="${nome}" value="${e((o && o.valor) || 's')}" ${v ? 'checked' : ''} ${(o && o.mais) || ''}><span>${o && o.html ? rot : e(rot)}${o && o.dica ? `<small>${e(o.dica)}</small>` : ''}</span></label>`;
const escolha = (nome, rot, lista, v) => `<fieldset><legend>${e(rot)}</legend><div class="duas">${lista.map(x => marca(nome, x, x === v, { tipo: 'radio', valor: x, mais: 'required' })).join('')}</div></fieldset>`;
const anexar = (chave, fotos, um) => { S.arqs[chave] = []; const id = 'a' + (++nid); return `<div class="campo" data-arqs="${chave}"><input type="file" id="${id}" ${um ? '' : 'multiple'} ${fotos ? 'data-fotos="1" accept="image/*"' : 'accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx,.mp3,.m4a,.ogg,.mp4,image/*"'}><label for="${id}" class="bt sec menor">${i('clipe')}${fotos ? (um ? 'Escolher imagem' : 'Juntar fotos') : um ? 'Escolher arquivo' : 'Anexar foto ou arquivo'}</label><small class="ajuda">${fotos ? (um ? 'Uma imagem. Ela é reduzida sozinha.' : 'Até 5 fotos. Os dados escondidos da câmera são apagados.') : um ? 'Um arquivo, de até 15 MB.' : 'Até 5 arquivos, 15 MB no total.'}</small><ul class="arqs"></ul></div>`; };
function valores(f) {
  const r = {}; if (!f) return r;
  $$('input,select,textarea', f).forEach(x => {
    if (!x.name || x.type === 'file') return;
    if (x.type === 'radio') { if (x.checked) r[x.name] = x.value; }
    else if (x.type === 'checkbox') { if (x.dataset.lista) { r[x.name] = r[x.name] || []; if (x.checked) r[x.name].push(x.value); } else r[x.name] = x.checked; }
    else if (x.dataset.lista) (r[x.name] = r[x.name] || []).push(x.value);
    else r[x.name] = x.value;
  });
  return r;
}
function erroForm(f, msg) { let d = $('.erro-form', f); if (!d) { d = document.createElement('div'); d.className = 'erro-form'; d.setAttribute('role', 'alert'); d.tabIndex = -1; f.prepend(d); } d.textContent = msg; d.focus(); d.scrollIntoView({ block: 'center' }); }
function confere(f, dentro) {
  const ruim = $$('input,select,textarea', dentro || f).find(x => !x.disabled && !x.checkValidity()); $$('[aria-invalid]', f).forEach(x => x.removeAttribute('aria-invalid'));
  if (!ruim) return true;
  const rot = ruim.type === 'radio' ? $('legend', ruim.closest('fieldset')) : (ruim.labels && ruim.labels[0]), n = rot ? rot.textContent.replace('(opcional)', '').trim() : 'campo';
  erroForm(f, ruim.type === 'checkbox' ? 'Marque a caixa do aviso de privacidade para continuar.' : ruim.type === 'radio' ? 'Escolha uma opção em: ' + n : ruim.validity.valueMissing ? 'Preencha: ' + n : 'Confira: ' + n);
  ruim.setAttribute('aria-invalid', 'true'); ruim.focus(); return false;
}
const lerBytes = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1] || ''); r.onerror = () => no(new Error('Não consegui ler o arquivo.')); r.readAsDataURL(b); });
/** Redesenha a foto: diminui o tamanho e apaga os dados escondidos da câmera (local, aparelho, hora). */
async function limparFoto(arq) {
  let im; try { im = await createImageBitmap(arq, { imageOrientation: 'from-image' }); } catch (x) { throw new Error('Não consegui abrir a foto "' + arq.name + '". Tente uma foto JPG ou PNG.'); }
  const k = Math.min(1, 1800 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
  return new Promise(ok => c.toBlob(ok, 'image/jpeg', 0.85));
}
async function receberArquivos(inp) {
  const cx = inp.closest('[data-arqs]'), ch = cx.dataset.arqs, um = !inp.multiple, fotos = !!inp.dataset.fotos; let l = um ? [] : S.arqs[ch];
  try {
    for (const a of Array.from(inp.files)) {
      if (l.length >= 5) throw new Error('Envie no máximo 5 arquivos por vez.');
      let b = a, nome = a.name;
      if (fotos || (/^image\//.test(a.type) && a.size > 900000)) { b = await limparFoto(a); nome = fotos ? 'foto-' + (l.length + 1) + '.jpg' : a.name.replace(/\.\w+$/, '') + '.jpg'; }
      if (l.reduce((s, x) => s + x.tam, 0) + b.size > 15 * 1048576) throw new Error('Os arquivos juntos passam de 15 MB. Envie menos ou reduza o tamanho.');
      l.push({ nome: nome, dados: await lerBytes(b), tam: b.size });
    }
  } catch (x) { faixa(x.message, true); }
  S.arqs[ch] = l; inp.value = ''; pintarArqs(cx);
}
function pintarArqs(cx) { $('.arqs', cx).innerHTML = S.arqs[cx.dataset.arqs].map((a, n) => `<li><span>${e(a.nome)} (${tam(a.tam)})</span><button type="button" class="bt-link" data-f="tirarArq" data-n="${n}">Tirar</button></li>`).join(''); }
const levar = ch => (S.arqs[ch] || []).map(a => ({ nome: a.nome, dados: a.dados }));
const anexos = (l, origem, id) => (l || []).map(a => `<button type="button" class="anexo" data-f="arquivo" data-o="${origem}" data-id="${e(id)}" data-n="${a.n}">${i('clipe')}<span><b>${e(a.nome)}</b><br><span class="suave">${tam(a.tam)}</span></span></button>`).join('');

/* ---------- Telas de entrada ---------- */
const janelas = Array.from({ length: 24 }, (_, n) => { const x = 14 + (n % 8) * 64, y = 26 + Math.floor(n / 8) * 62, l = [3, 10, 13, 20].includes(n) ? '#D9A93A' : '#2B5C7C'; return `<path d="M${x + 14} ${y + 44}V${y + 14}a8 8 0 0 1 16 0v30z" fill="${l}"/><path d="M${x + 3} ${y + 16}h8v28h-8zM${x + 33} ${y + 16}h8v28h-8z" fill="${l}" opacity=".75"/>`; }).join('');
const fachada = `<svg class="fachada" viewBox="0 0 520 220" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="M0 12h520v208H0z" fill="#0E3048"/><path d="M0 8h520v6H0z" fill="#D9A93A"/>${janelas}</svg>`;
const fora = html => `<div class="entrada"><div class="frente"><div><div class="marca" style="margin-bottom:12px">${LOGO}</div><h1 style="color:#fff">Painel Palladium</h1><p>A conversa entre a administração e os moradores, num lugar só.</p></div>${fachada}</div><main id="conteudo">${html}</main></div>`;
const PRIV = `<button type="button" class="bt-link" data-f="privacidade">Ler o aviso de privacidade</button>`;
const canais = (d) => `<fieldset><legend>Por onde quer ser avisado?</legend>${marca('canal_email', 'E-mail', d ? d.canal_email : true)}${marca('canal_whats', 'WhatsApp', d ? d.canal_whats : true)}</fieldset>`;
const senhaNova = () => campo('senha', 'Crie sua senha', { tipo: 'password', dica: 'Pelo menos 8 caracteres, com letras e números.', mais: 'minlength="8" autocomplete="new-password"' }) + campo('senha2', 'Repita a senha', { tipo: 'password', mais: 'autocomplete="new-password"' });
const contato = d => campo('email', 'E-mail', { tipo: 'email', v: d && d.email, max: 120, mais: 'autocomplete="email"' }) + campo('whatsapp', 'WhatsApp, com DDD', { tipo: 'tel', v: d && fone(d.whatsapp), max: 20, mais: 'autocomplete="tel" placeholder="(21) 99999-0000"' });
const casa = (d, bl) => campo('apto', 'Apartamento', { v: d && d.apto, max: 10 }) + (bl && bl.length ? campo('bloco', 'Bloco', { lista: bl, v: d && d.bloco }) : '');

const T = {};
T.entrar = () => fora(`<h1 tabindex="-1">Entrar</h1><p class="suave">Use o e-mail ou o WhatsApp do seu cadastro.</p>
  <form data-form="entrar" novalidate>${campo('login', 'E-mail ou WhatsApp', { mais: 'autocomplete="username"' })}${campo('senha', 'Senha', { tipo: 'password', mais: 'autocomplete="current-password"' })}
  ${marca('manter', 'Continuar conectado neste aparelho', false, { dica: 'Só marque se o celular ou computador for seu.' })}
  <div class="acoes"><button class="bt cheio">Entrar</button></div></form>
  <p style="margin-top:20px"><a href="#/esqueci">Esqueci a senha</a></p>
  <div class="cartao destaque"><h2>Ainda não tem cadastro?</h2><p>Faça em dois minutos. A administração confere e libera o seu acesso.</p><a class="bt sec" href="#/cadastro">Criar meu cadastro</a></div>
  <p><a href="#/codigo">Acompanhar uma denúncia com o código</a></p>`);
T.cadastro = async () => {
  const st = await estado();
  return fora(`<a class="voltar" href="#/entrar">${i('volta')}Voltar para Entrar</a><form data-form="cadastrar" novalidate>
  <section data-passo="1"><p class="passo">Passo 1 de 3</p><h1 tabindex="-1">Quem é você</h1><br>${campo('nome', 'Nome completo do principal morador', { max: 100, mais: 'autocomplete="name"' })}${casa(null, st.blocos)}${escolha('tipo', 'Você é', ['Proprietário', 'Inquilino'])}</section>
  <section data-passo="2" hidden><p class="passo">Passo 2 de 3</p><h1 tabindex="-1">Como falamos com você</h1><br>${contato()}${canais()}</section>
  <section data-passo="3" hidden><p class="passo">Passo 3 de 3</p><h1 tabindex="-1">Proteja sua conta</h1><br>${senhaNova()}${marca('aceite', 'Li e aceito o aviso de privacidade', false, { mais: 'required' })}${PRIV}</section>
  <div class="acoes"><button type="button" class="bt sec" data-f="passoVolta" hidden>Voltar</button><button class="bt" data-passo-bt>Continuar</button></div></form>`);
};
T.recebido = () => fora(`<h1 tabindex="-1">Recebemos seu cadastro</h1><br><div class="nota"><p>A administração vai conferir a sua inscrição. Quando ela for aprovada, você recebe um e-mail e já pode entrar com a senha que criou.</p></div><a class="bt" href="#/entrar">Entendi</a>`);
T.esqueci = () => fora(`<a class="voltar" href="#/entrar">${i('volta')}Voltar</a><h1 tabindex="-1">Criar nova senha</h1><p class="suave">Vamos mandar um código de 6 números para o e-mail do seu cadastro.</p><form data-form="esqueci" novalidate>${campo('login', 'E-mail ou WhatsApp do cadastro', { mais: 'autocomplete="username"' })}<button class="bt">Enviar código</button></form>`);
T.novasenha = () => fora(`<a class="voltar" href="#/esqueci">${i('volta')}Pedir outro código</a><h1 tabindex="-1">Digite o código</h1><div class="nota"><p>Se o cadastro existir, o código já está no e-mail. Ele vale por 15 minutos. Olhe também a caixa de spam.</p></div><form data-form="novaSenha" novalidate>${campo('codigo', 'Código de 6 números', { max: 8, mais: 'inputmode="numeric" autocomplete="one-time-code"' })}${senhaNova()}<button class="bt">Salvar nova senha</button></form>`);
T.convite = async cod => {
  let c; try { c = await api('conviteVer', { codigo: cod }, true); } catch (x) { return fora(`<h1 tabindex="-1">Convite</h1><br><div class="nota cuidado"><p>${e(x.message)}</p></div><a class="bt" href="#/entrar">Ir para Entrar</a>`); }
  S.convite = cod;
  return fora(`<h1 tabindex="-1">Boas-vindas, ${e(c.nome.split(' ')[0])}</h1><p class="suave">Seu cadastro do apartamento ${e(c.apto)}${c.bloco ? ', ' + e(c.bloco) : ''} já está pronto. Confira os contatos e crie a senha.</p><form data-form="conviteAceitar" novalidate>${contato(c)}${canais()}${senhaNova()}${marca('aceite', 'Li e aceito o aviso de privacidade', false, { mais: 'required' })}${PRIV}<div class="acoes"><button class="bt cheio">Criar senha e entrar</button></div></form>`);
};
T.primeiro = () => fora(`<h1 tabindex="-1">Primeiro acesso da síndica</h1><p class="suave">Esta tela aparece uma única vez. O código foi gerado na instalação.</p><form data-form="primeiroAcesso" novalidate>${campo('codigo', 'Código do primeiro acesso')}${campo('nome', 'Nome completo', { max: 100 })}${campo('apto', 'Apartamento, se também mora no prédio', { obrig: false, max: 10 })}${contato()}${senhaNova()}<button class="bt cheio">Começar a usar</button></form>`);
const PRIVTXT = `<p><b>Para que serve.</b> Seus dados são usados só para a comunicação do condomínio: confirmar que você é morador, enviar avisos e responder às suas mensagens.</p><p><b>O que guardamos.</b> Nome, apartamento, e-mail, WhatsApp, senha embaralhada (ninguém consegue ler), suas mensagens, o dia em que abriu cada aviso e se o seu apartamento votou nas enquetes.</p><p><b>Quem vê.</b> A síndica e as pessoas que ela autorizar. Outros moradores não veem seus dados nem suas conversas.</p><p><b>Onde fica.</b> Na conta Google da administração. Os avisos saem por e-mail e por WhatsApp, conforme a sua escolha.</p><p><b>Denúncia.</b> Você escolhe. Com o seu nome, quem cuida das denúncias vê seu nome e apartamento. Sem se identificar, ela não fica ligada ao seu cadastro.</p><p><b>Seus direitos.</b> Em "Meus dados" você corrige os contatos, muda por onde é avisado e apaga o seu cadastro quando quiser.</p>`;

/* ---------- Explicações: uma linha para cada tela e cada ação ---------- */
const EX = {
  tela: {
    avisos: 'Tudo o que a síndica publicou. Toque em um aviso para ler inteiro, ou em um assunto para ver só os dele.', nova: 'Só a síndica e quem ela autorizou leem. A resposta chega aqui no aplicativo.', sindica: 'Mande mensagens, dicas, ideias, sugestões e reclamações, e veja as respostas.',
    enquetes: 'Dê a sua opinião sobre assuntos do prédio.', documentos: 'Atas, regras e outros papéis do condomínio. Toque em um arquivo para abrir.', telefones: 'Números de emergência e do condomínio.', mais: 'Outras partes do painel.',
    dados: 'Corrija seus contatos, mude a senha e escolha como quer ser avisado.', denuncia: 'Conte algo errado, com o seu nome ou sem se identificar.', codigo: 'Veja a resposta de uma denúncia que você fez sem se identificar.', conversa: 'A conversa entre você e a síndica sobre este assunto.', codigoNovo: 'Já chegou. Agora guarde o código para ver a resposta.',
    'g-mais': 'Outras partes da gestão.', 'g-avisos': 'Mande mensagens para um, alguns ou todos os moradores e veja quem leu.', 'g-novo': 'Escreva, escolha para quem vai e confira antes de enviar.', 'g-conversas': 'Mensagens, ideias, sugestões e reclamações dos moradores. Toque em uma para ler e responder.',
    'g-denuncias': 'Leia, responda e acompanhe cada denúncia.', 'g-denuncia': 'Leia o relato, mude a situação e responda.', 'g-moradores': 'Aprove quem se inscreveu, convide e corrija cadastros.', 'g-enquetes': 'Faça perguntas aos moradores e veja o resultado.', 'g-documentos': 'Guarde atas, regras e prestações de contas para todos consultarem.',
    'g-mural': 'Publique dicas, informações, eventos e propagandas.', 'g-equipe': 'Escolha quem ajuda a cuidar do painel.', 'g-config': 'Nome do condomínio, telefones úteis e forma de envio do WhatsApp.', 'g-aviso': 'Veja quem já abriu este aviso e o que falta enviar.'
  },
  form: {
    entrar: 'Abre o seu painel.', cadastrar: 'São três passos. Nada é enviado antes do último.', esqueci: 'Chega um código por e-mail. Com ele você cria outra senha.', novaSenha: 'A senha antiga deixa de valer. Depois, entre com a nova.', conviteAceitar: 'Seu cadastro fica pronto e o painel abre em seguida.', primeiroAcesso: 'Cria o acesso de quem comanda o painel.',
    conversaNova: 'Vai direto para a síndica. Os outros moradores não veem.', 'conversaResponder': 'Entra nesta conversa e a síndica é avisada.', 'conversaResponder:g': 'O morador recebe um e-mail avisando e lê a resposta no aplicativo.', votar: 'Seu apartamento tem 1 voto. Dá para mudar enquanto a enquete estiver aberta.',
    meusDados: 'Guarda os contatos e por onde você quer ser avisado.', trocarSenha: 'A senha antiga deixa de valer em todos os aparelhos.', denunciar: 'Depois de enviar não dá para apagar. Releia antes.', denunciaVer: 'Mostra a situação e a resposta da denúncia.', denunciaResponder: 'Vai sem o seu nome.', minhaDenuncia: 'Vai com o seu nome para quem cuida das denúncias.', gDenuncia: 'Fica junto da denúncia, para quem denunciou ler.',
    gAvisoNovo: 'Antes de enviar, aparece um resumo com o número de moradores para você confirmar.', gEnqueteNova: 'Aparece na hora para todos os moradores votarem.', gDocumentoNovo: 'Todos os moradores podem abrir e guardar o arquivo.', gMuralNovo: 'Aparece na hora na primeira tela de todos. Não manda e-mail nem WhatsApp.', indicar: 'Abre a lista do que essa pessoa poderá fazer. Nada muda até você salvar.', gConfigSalvar: 'Vale na hora, para todos.'
  },
  acao: {
    ciente: 'Avisa a síndica que você leu. Não quer dizer que concorda.', sair: 'Fecha a sua conta neste aparelho. Nada é apagado.', apagarConta: 'Apaga seu nome e contatos para sempre. Pede a senha antes.', privacidade: 'Mostra o que guardamos e quem pode ver.', copiar: 'Copia para você colar onde quiser guardar.', codigoFim: 'Só libera depois que você marcar que guardou o código.',
    lembrar: 'Só para quem ainda não abriu ou não confirmou. O e-mail sai sozinho; o WhatsApp fica pronto para você mandar.', avisoArquivar: 'Some do aplicativo. O que já saiu por e-mail ou WhatsApp não volta.', muralTirar: 'Some da tela dos moradores.', docTirar: 'Os moradores deixam de ver o arquivo.', maisOpcao: 'Abre mais um espaço de resposta, até 8.', maisTel: 'Abre mais uma linha para nome e telefone.',
    convidar: 'Cria um endereço para a pessoa fazer a própria senha, sem precisar de aprovação.', reconvidar: 'Cria outro endereço, que vale 7 dias. O antigo deixa de funcionar.', pessoaEditar: 'Muda nome, apartamento ou contatos.', permissoes: 'Aumenta ou tira o que essa pessoa pode fazer.', passarComando: 'A nova pessoa vira síndica no aplicativo. Pede a sua senha.',
    'pessoa:aprovar': 'A pessoa recebe um e-mail e já pode entrar.', 'pessoa:recusar': 'O cadastro é apagado e a pessoa recebe um e-mail avisando.', 'pessoa:bloquear': 'A pessoa não entra mais, até você desbloquear.', 'pessoa:desbloquear': 'A pessoa volta a entrar com a mesma senha.', 'pessoa:encerrar': 'Apaga nome e contatos de quem se mudou. Não dá para desfazer.',
    'enqStatus:encerrada': 'Ninguém mais vota. O resultado continua aparecendo.', 'enqStatus:arquivada': 'A enquete some para todos.', whats: 'Abre o seu WhatsApp com a mensagem escrita. Você ainda precisa tocar em enviar lá.', arquivo: 'Toque no arquivo para ver ou salvar no aparelho.'
  },
  link: [[/^#\/nova$/, 'Novo assunto: abre o formulário para escrever à síndica.'], [/^#\/g-novo$/, 'Novo aviso: escreva uma mensagem para os moradores.'], [/^#\/cadastro$/, 'Abre a inscrição, em três passos curtos.'], [/^tel:/, 'Abre o telefone já com o número.'], [/^#\/nova\/./, 'Abre uma mensagem para a síndica já com o assunto deste aviso.'], [/^#\/g-novo\/./, 'Escreve um aviso só para esta pessoa.']]
};
const ajuda = (html, id) => { const p = document.createElement('p'); p.className = 'ajuda'; if (id) p.id = id; p.innerHTML = html; return p; };
/** Põe as explicações na tela já montada. Em listas, a mesma frase aparece só uma vez por tela. */
function explicar(rota, area) {
  const m = area || $('main'); if (!m) return; const vistas = new Set(), cb = $('.cab', m);
  if (!area && cb && !$('p', cb) && EX.tela[rota]) cb.append(ajuda(e(EX.tela[rota])));
  $$('form[data-form]', m).forEach(f => { const t = EX.form[f.dataset.form + (f.dataset.g ? ':g' : '')] || EX.form[f.dataset.form], b = $$('button:not([type=button])', f).pop(); if (!t || !b) return; const id = 'x' + (++nid), cx = b.closest('.acoes'); b.setAttribute('aria-describedby', id); (cx && f.contains(cx) ? cx : b).after(ajuda(e(t), id)); });
  const frase = b => b.dataset.f ? EX.acao[b.dataset.f + ':' + b.dataset.v] || EX.acao[b.dataset.f] : (EX.link.find(x => x[0].test(b.getAttribute('href') || '')) || [])[1];
  const nova = (b, t) => { const d = b.closest('details'), k = t + (d && b.closest('.acoes') ? $$('details', m).indexOf(d) : ''); if (vistas.has(k)) return false; vistas.add(k); return true; };
  $$('.acoes', m).forEach(c => { const l = $$('button,a', c).filter(b => b.type !== 'submit' || b.dataset.f).map(b => [b, frase(b)]).filter(x => x[1] && nova(x[0], x[1])); if (l.length) c.after(ajuda(l.length === 1 ? e(l[0][1]) : l.map(x => '<b>' + e(x[0].textContent.trim()) + ':</b> ' + e(x[1])).join('<br>'))); });
  $$('[data-f],a.bt', m).forEach(b => { if (b.closest('.acoes,.atalhos')) return; const t = frase(b); if (!t || !nova(b, t)) return; const li = b.closest('li.linha,.cartao.linha'); const topo = b.closest('.cab'); if (topo) topo.append(ajuda(e(t))); else (li || b).after(ajuda(e(t))); });
}

/* ---------- Estrutura de dentro ---------- */
const pode = p => S.d.eu.permissoes.includes(p), vaz = (ic, t) => `<div class="vazio">${i(ic)}<p>${t}</p></div>`;
function menu() {
  const g = S.lado === 'g', n = S.d.gestao || {}, av = (S.d.avisos || []).filter(a => a.novo).length, cv = (S.d.conversas || []).filter(c => c.novo).length, dn = (S.d.denuncias || []).filter(x => x.novo).length;
  if (!g) return [['painel', 'painel', 'Painel'], ['avisos', 'sino', 'Avisos', av], ['sindica', 'fala', 'Síndica', cv], ['enquetes', 'urna', 'Enquetes', (S.d.enquetes || []).filter(q => !q.fechada && q.meu === null).length], ['mais', 'mais', 'Mais', dn, 'so-cel'], ['documentos', 'doc', 'Documentos', 0, 'so-pc'], ['telefones', 'tel', 'Telefones úteis', 0, 'so-pc'], ['denuncia', 'escudo', 'Denúncia', dn, 'so-pc'], ['dados', 'pessoa', 'Meus dados', 0, 'so-pc']];
  const l = [['g-inicio', 'inicio', 'Início']];
  if (pode('avisos')) l.push(['g-avisos', 'sino', 'Avisos', n.whats]);
  if (pode('conversas')) l.push(['g-conversas', 'fala', 'Conversas', n.conversas]);
  if (pode('moradores')) l.push(['g-moradores', 'pessoas', 'Moradores', n.pendentes]);
  l.push(['g-mais', 'mais', 'Mais', n.denuncias, 'so-cel']);
  if (pode('denuncias') || pode('conselho')) l.push(['g-denuncias', 'escudo', 'Denúncias', n.denuncias, 'so-pc']);
  if (pode('mural')) l.push(['g-mural', 'painel', 'Painel dos moradores', 0, 'so-pc']);
  if (pode('enquetes')) l.push(['g-enquetes', 'urna', 'Enquetes', 0, 'so-pc']);
  if (pode('documentos')) l.push(['g-documentos', 'doc', 'Documentos', 0, 'so-pc']);
  if (S.d.eu.papel === 'master') l.push(['g-equipe', 'chave', 'Equipe e permissões', 0, 'so-pc'], ['g-config', 'ajuste', 'Configurações', 0, 'so-pc']);
  l.push(['dados', 'pessoa', 'Meus dados', 0, 'so-pc']);
  return l;
}
const PAI = { aviso: 'avisos', minha: 'denuncia', conversa: 'sindica', nova: 'sindica', codigo: 'denuncia', 'g-aviso': 'g-avisos', 'g-novo': 'g-avisos', 'g-fila': 'g-avisos', 'g-conversa': 'g-conversas', 'g-denuncia': 'g-denuncias' };
function dentro(rota, html) {
  const at = PAI[rota] || rota, m = menu(), naBarra = m.some(x => x[0] === at && x[4] !== 'so-pc');
  const troca = S.d.eu.gestao && S.d.eu.apto ? `<button class="trocar" data-f="trocarLado" title="Troca entre a sua tela de morador e a tela da gestão. Nada é alterado.">${S.lado === 'g' ? 'Ver como morador' : 'Ir para a gestão'}</button>` : '';
  return `<div class="com-menu"><header class="topo"><div class="marca">${LOGO}<span>${S.lado === 'g' ? 'Gestão' : 'Painel Palladium'}</span></div>${troca}</header>
  <nav class="menu" aria-label="Principal">${m.map(x => `<a href="#/${x[0]}" class="${x[4] || ''}" title="${e(EX.tela[x[0]] || (x[0] === 'painel' ? 'Avisos, dicas e propagandas do prédio.' : 'Resumo do que está esperando por você.'))}" ${x[0] === at || (!naBarra && /mais$/.test(x[0])) ? 'aria-current="page"' : ''}>${i(x[1])}<span>${x[2]}</span>${x[3] ? `<span class="conta" aria-label="${x[3]} pendentes">${x[3]}</span>` : ''}</a>`).join('')}</nav><main id="conteudo" class="${rota === 'painel' ? 'larga' : ''}">${html}</main></div>`;
}
const cab = (t, acao, sub) => `<div class="cab"><h1 tabindex="-1">${e(t)}</h1>${acao || ''}${sub ? `<p>${e(sub)}</p>` : ''}</div>`;
const volta = (r, t) => `<a class="voltar" href="#/${r}">${i('volta')}${t || 'Voltar'}</a>`;
const mais = l => cab('Mais') + l.filter(Boolean).map(x => `<a class="cartao linha" href="#/${x[0]}">${i(x[1])}<span><b>${x[2]}</b><br><span class="suave">${e(EX.tela[x[0]] || '')}</span></span>${x[3] ? `<span class="conta">${x[3]}</span>` : ''}</a>`).join('') + `<button class="bt sec" data-f="sair">${i('sair')}Sair</button>`;

/* ---------- Morador ---------- */
const imagemM = (m, t) => m.imagem ? `<button type="button" class="foto" data-f="verImg" data-mural="${m.id}" data-t="${e(t)}" aria-label="Ampliar a imagem de ${e(t)}">${S.imgs[m.id] ? `<img src="${S.imgs[m.id]}" alt="">` : ''}</button>` : '';
const cartaoM = (m, g) => `<article class="cartao mural">${imagemM(m, m.titulo)}<div class="linha">${seloM(m.tipo)}<span class="suave">${data(m.em)}</span>${g && m.venceu ? '<span class="selo s-Recebida">Fora do ar: passou da data</span>' : ''}</div><h3>${e(m.titulo)}</h3>${m.texto ? `<div class="texto">${e(m.texto)}</div>` : ''}${m.link ? `<p><a href="${e(m.link)}" target="_blank" rel="noopener noreferrer">${e(m.link.replace(/^https:\/\/(www\.)?/, '').split(/[/?#]/)[0])}</a></p>` : ''}${g ? `<p class="suave">${m.ate ? 'No ar até ' + data(m.ate) : 'Sem data para sair'}</p><button class="bt-link" data-f="muralTirar" data-id="${m.id}" data-t="${e(m.titulo)}">Tirar do painel</button>` : ''}</article>`;
const recado = a => `<li><a href="#/aviso/${a.id}"><b>${e(a.titulo)}</b></a><br><span class="suave">${e(a.categoria)}, ${data(a.em)}</span>${a.ciencia && !a.ciente ? ' <span class="selo s-Recebida">Confirme a leitura</span>' : a.novo ? ' <span class="selo s-novo">Novo</span>' : ''}</li>`;
T.painel = () => {
  const u = S.d.eu, av = S.d.avisos.filter(a => a.novo || (a.ciencia && !a.ciente)).concat(S.d.avisos.filter(a => !a.novo && (!a.ciencia || a.ciente))).slice(0, 3), mu = S.d.mural.filter(m => !m.venceu), cv = S.d.conversas.slice(0, 3);
  return cab('PAINEL ' + u.apto, '', (u.bloco ? u.bloco + '. ' : '') + 'Olá, ' + u.nome.split(' ')[0] + '.') + `<nav class="atalhos" aria-label="Atalhos"><a class="bt" href="#/nova">${i('fala')}Falar com a síndica</a><a class="bt sec" href="#/denuncia">${i('escudo')}Denúncia</a></nav><div class="colunas"><div>
  ${av.length ? `<section class="cartao"><div class="linha entre"><h2>Avisos da síndica</h2><a href="#/avisos">Ver todos</a></div><ul class="lista">${av.map(recado).join('')}</ul></section>` : ''}
  <h2 class="titulo-bloco">Dicas, informações e propagandas</h2>${mu.length ? mu.map(m => cartaoM(m)).join('') : vaz('painel', 'Nada publicado por enquanto. As dicas, informações e propagandas aparecem aqui.')}</div>
  <aside aria-label="Fale com a síndica"><form class="cartao" data-form="conversaNova" data-rapida="1" novalidate><h2>Fale com a síndica</h2><fieldset class="pilulas"><legend>O que você quer enviar?</legend>${S.d.tiposConversa.map((x, n) => `<label><input type="radio" name="tipo" value="${e(x)}" ${n ? '' : 'checked'}><span>${e(x)}</span></label>`).join('')}</fieldset>${campo('texto', 'Escreva aqui', { linhas: 1, max: 5000 })}${anexar('nova')}<button class="bt cheio">Enviar</button></form>
  <a class="cartao linha" href="#/denuncia">${i('escudo')}<span><b>Fazer uma denúncia</b><br><span class="suave">Você escolhe se quer se identificar.</span></span></a>
  ${cv.length ? `<section class="cartao"><div class="linha entre"><h2>Minhas conversas</h2><a href="#/sindica">Ver todas</a></div><ul class="lista">${cv.map(c => `<li><a href="#/conversa/${c.id}">${e(c.assunto)}</a><br><span class="suave">${e(c.tipo)}, ${e(c.status.toLowerCase())}</span>${c.novo ? ' <span class="selo s-novo">Resposta nova</span>' : ''}</li>`).join('')}</ul></section>` : ''}</aside></div>`;
};
/** Busca as imagens do painel depois que a tela já abriu, uma de cada vez. */
async function carregarImagens() {
  const vez = S.vez;
  for (const b of $$('main .foto[data-mural]')) {
    const id = b.dataset.mural; if (S.imgs[id]) continue;
    try { const a = await api('arquivo', { origem: 'mural', id: id, n: 0 }), bin = atob(a.dados), u8 = new Uint8Array(bin.length); for (let k = 0; k < bin.length; k++) u8[k] = bin.charCodeAt(k); if (!S.token) return; S.imgs[id] = URL.createObjectURL(new Blob([u8], { type: a.tipo })); if (b.isConnected) b.innerHTML = `<img src="${S.imgs[id]}" alt="">`; } catch (x) { b.hidden = true; }
    if (vez !== S.vez) return;
  }
}
T.avisos = () => {
  const l = S.d.avisos, falta = l.filter(a => a.ciencia && !a.ciente), v = l.filter(a => S.filtro === 'Todos' || a.categoria === S.filtro);
  return cab('Avisos da síndica') +
    (falta.length ? `<div class="cartao destaque"><h2>${falta.length === 1 ? 'Um aviso espera' : falta.length + ' avisos esperam'} a sua confirmação</h2>${falta.map(a => `<p><a href="#/aviso/${a.id}"><b>${e(a.titulo)}</b></a></p>`).join('')}</div>` : '') +
    (l.length ? `<div class="filtros" role="group" aria-label="Filtrar avisos">${['Todos'].concat(S.d.categorias).map(c => `<button data-f="filtro" data-v="${c}" aria-pressed="${c === S.filtro}">${c}</button>`).join('')}</div>` : '') +
    (v.length ? v.map(a => `<a class="cartao" href="#/aviso/${a.id}"><div class="linha" style="margin-bottom:8px">${selo(a.categoria)}${a.novo ? '<span class="selo s-novo">Novo</span>' : ''}${a.pessoal ? '<span class="selo s-claro">Só para você</span>' : ''}<span class="suave">${data(a.em)}</span></div><h2>${e(a.titulo)}</h2><p class="previa">${e(a.texto)}</p></a>`).join('') : vaz('sino', l.length ? 'Nenhum aviso nesta categoria.' : 'Nenhum aviso por enquanto. Quando a síndica publicar, aparece aqui.'));
};
T.aviso = id => {
  const a = S.d.avisos.find(x => x.id === id); if (!a) return volta('avisos') + vaz('sino', 'Este aviso não está mais disponível.');
  if (a.novo) { a.novo = false; api('avisoLido', { id: id }).catch(() => { }); }
  return volta('avisos', 'Todos os avisos') + `<article class="cartao"><div class="linha" style="margin-bottom:12px">${selo(a.categoria)}<span class="suave">${data(a.em)}, por ${e(a.autor)}</span></div><h1 tabindex="-1">${e(a.titulo)}</h1><br><div class="texto">${e(a.texto)}</div>${anexos(a.anexos, 'aviso', a.id)}
  ${a.ciencia ? (a.ciente ? `<div class="nota" style="margin-top:18px"><p>${i('certo')} Você já confirmou que está ciente.</p></div>` : `<div class="acoes"><button class="bt cheio" data-f="ciente" data-id="${a.id}">${i('certo')}Estou ciente</button></div>`) : ''}</article>
  <a class="bt sec" href="#/nova/${a.id}">${i('fala')}Falar com a síndica sobre isto</a>`;
};
const linhaConversa = (c, g) => `<a class="cartao" href="#/${g ? 'g-conversa' : 'conversa'}/${c.id}"><div class="linha" style="margin-bottom:6px">${situ(c.status)}${c.novo ? `<span class="selo s-novo">${g ? 'Sem resposta' : 'Resposta nova'}</span>` : ''}</div><h2>${e(c.assunto)}</h2><p class="suave">${g && c.pessoa ? `<b>${e(c.pessoa.nome)}</b>, apto ${e(c.pessoa.apto)}. ` : ''}${e(c.tipo)} nº ${c.numero}, ${dataHora(c.mudou)}</p></a>`;
T.sindica = () => cab('Falar com a síndica', `<a class="bt" href="#/nova">${i('fala')}Nova conversa</a>`, 'Mande mensagens, dicas, ideias, sugestões e reclamações.') + (S.d.conversas.length ? S.d.conversas.map(c => linhaConversa(c)).join('') : vaz('fala', 'Você ainda não falou com a síndica. Toque em Nova conversa.')) + '<p><a href="#/denuncia">Fazer uma denúncia, com ou sem o seu nome</a></p>';
T.nova = id => {
  const a = S.d.avisos.find(x => x.id === id);
  return volta('sindica') + cab('Nova conversa') + `<form class="cartao" data-form="conversaNova" novalidate><input type="hidden" name="aviso_id" value="${e(a ? a.id : '')}">${escolha('tipo', 'O que você quer enviar?', S.d.tiposConversa, a ? 'Mensagem' : '')}${campo('assunto', 'Assunto', { max: 120, v: a ? ('Sobre: ' + a.titulo).slice(0, 120) : '' })}${campo('texto', 'Mensagem', { linhas: 1, max: 5000 })}${anexar('nova')}<button class="bt cheio">Enviar para a síndica</button></form>`;
};
const baloes = (l, meu, eu, outro) => l.map(m => `<div class="balao ${m.lado === meu ? 'meu' : ''}"><header><b>${m.lado === meu ? (m.autor && meu === 'gestao' ? e(m.autor) : 'Você') : e(outro || m.autor)}</b> <span class="suave">${m.em ? dataHora(m.em) : data(m.dia)}</span></header><div class="texto">${e(m.texto)}</div>${anexos(m.anexos, 'mensagem', m.id)}</div>`).join('');
const responder = (nome, id, g, cod) => `<form class="cartao" data-form="${nome}" novalidate data-id="${e(id)}" ${g ? 'data-g="1"' : ''}>${campo('texto', 'Sua resposta', { linhas: 1, max: 5000 })}${cod ? '' : anexar('resp')}<button class="bt">Enviar resposta</button></form>`;
T.conversa = async id => { const c = await api('conversaVer', { id: id }), n = S.d.conversas.find(x => x.id === id); if (n) n.novo = false; return volta('sindica', 'Todas as conversas') + `<div class="linha">${situ(c.status)}<span class="suave">${e(c.tipo)} nº ${c.numero}</span></div>` + cab(c.assunto) + baloes(c.mensagens, 'morador') + (c.status === 'Resolvida' ? '<div class="nota"><p>Esta conversa foi resolvida. Se precisar, responda abaixo e ela reabre.</p></div>' : '') + responder('conversaResponder', id); };
const enq = (q, g) => {
  const tot = q.votos || 0;
  return `<section class="cartao"><div class="linha" style="margin-bottom:8px"><span class="selo ${q.fechada ? '' : 's-Resolvida'}">${q.fechada ? 'Encerrada' : 'Aberta'}</span><span class="suave">${q.ate ? (q.fechada ? 'Terminou em ' : 'Até ') + data(q.ate) + '. ' : ''}${qtd(tot, 'apartamento votou', 'apartamentos votaram')}</span></div><h2>${e(q.pergunta)}</h2>${q.detalhe ? `<p class="texto">${e(q.detalhe)}</p>` : ''}
  ${q.placar ? q.opcoes.map((o, n) => { const p = tot ? Math.round(q.placar[n] / tot * 100) : 0; return `<div class="barra-voto"><i style="width:${p}%"></i><span>${e(o)}${!g && q.meu === n ? ' <b>(seu voto)</b>' : ''}</span><span><b>${q.placar[n]}</b> (${p}%)</span></div>`; }).join('') : ''}
  ${!g && !q.fechada ? (q.meu === null ? '' : '<details><summary class="bt-link" style="display:inline-flex;align-items:center">Mudar o voto</summary>') + `<form data-form="votar" data-id="${q.id}" novalidate><fieldset><legend>Sua escolha</legend>${q.opcoes.map((o, n) => marca('opcao', o, q.meu === n, { tipo: 'radio', valor: String(n), mais: 'required' })).join('')}</fieldset><button class="bt">Votar</button></form>` + (q.meu === null ? '' : '</details>') : ''}
  ${g ? `<div class="acoes">${q.fechada ? `<button class="bt sec menor" data-f="enqStatus" data-id="${q.id}" data-v="arquivada">Tirar da lista</button>` : `<button class="bt sec menor" data-f="enqStatus" data-id="${q.id}" data-v="encerrada">Encerrar agora</button>`}</div>` : ''}</section>`;
};
T.enquetes = () => cab('Enquetes') + '<div class="nota"><p>Cada apartamento tem 1 voto. É uma consulta de opinião: não vale como votação de assembleia.</p></div>' + (S.d.enquetes.length ? S.d.enquetes.map(q => enq(q)).join('') : vaz('urna', 'Não há enquetes agora.'));
const docs = g => { const l = S.d.documentos; if (!l.length) return vaz('doc', 'Ainda não há documentos aqui.'); const cat = [...new Set(l.map(x => x.categoria))].sort(); return cat.map(c => `<section class="cartao"><h2>${e(c)}</h2>${l.filter(x => x.categoria === c).map(x => `<div style="margin-bottom:12px"><p style="margin:0"><b>${e(x.titulo)}</b> <span class="suave">${data(x.em)}</span></p>${anexos([x.arquivo], 'documento', x.id)}${g ? `<button class="bt-link" data-f="docTirar" data-id="${x.id}" data-t="${e(x.titulo)}">Tirar documento</button>` : ''}</div>`).join('')}</section>`).join(''); };
T.documentos = () => cab('Documentos') + docs();
T.telefones = () => cab('Telefones úteis') + [['SAMU', '192'], ['Bombeiros', '193'], ['Polícia Militar', '190']].map(x => ({ nome: x[0], fone: x[1], em: 1 })).concat(S.d.contatos).map(c => `<div class="cartao linha entre"><div><b>${e(c.nome)}</b>${c.em ? ' <span class="selo s-Urgente">Emergência</span>' : ''}<br>${e(c.fone)}</div><a class="bt sec menor" href="tel:${e(c.fone.replace(/[^\d+]/g, ''))}">${i('tel')}Ligar</a></div>`).join('');
T.mais = () => mais([['documentos', 'doc', 'Documentos'], ['telefones', 'tel', 'Telefones úteis'], ['denuncia', 'escudo', 'Denúncia', S.d.denuncias.filter(x => x.novo).length], ['dados', 'pessoa', 'Meus dados']]);
T.dados = () => {
  const u = S.d.eu;
  return cab('Meus dados') + `<form class="cartao" data-form="meusDados" novalidate><p><b>${e(u.nome)}</b>${u.apto ? `<br><span class="suave">Apartamento ${e(u.apto)}${u.bloco ? ', ' + e(u.bloco) : ''}. Para mudar o nome ou o apartamento, fale com a síndica.</span>` : ''}</p>${contato(u)}${canais(u)}${campo('senha', 'Senha atual', { tipo: 'password', obrig: false, dica: 'Só é pedida se você mudar o e-mail ou o WhatsApp.', mais: 'autocomplete="current-password"' })}<button class="bt">Salvar</button></form>
  <section class="cartao"><h2>Letra e explicações</h2>${marca('maior', 'Usar letra maior neste aparelho', document.documentElement.classList.contains('maior'), { mais: 'data-f-muda="maior"', dica: 'Muda só neste aparelho.' })}${marca('explica', 'Mostrar as explicações dos botões', !guarda.get('semajuda'), { mais: 'data-f-muda="explica"', dica: 'Desligue quando já souber usar.' })}</section>
  <section class="cartao"><h2>Ícone na tela do celular</h2><p>No Android, abra o menu do navegador (três pontinhos) e toque em "Adicionar à tela inicial". No iPhone, toque em Compartilhar e depois em "Adicionar à Tela de Início".</p></section>
  <form class="cartao" data-form="trocarSenha" novalidate><h2>Mudar a senha</h2>${campo('atual', 'Senha atual', { tipo: 'password', mais: 'autocomplete="current-password"' })}${senhaNova()}<button class="bt sec">Mudar a senha</button></form>
  <section class="cartao"><h2>Sair e privacidade</h2>${PRIV}<div class="acoes"><button class="bt sec" data-f="sair">${i('sair')}Sair deste aparelho</button>${u.papel === 'master' ? '' : '<button class="bt perigo" data-f="apagarConta">Apagar meu cadastro</button>'}</div></section>`;
};

/* ---------- Denúncia: com o nome ou sem se identificar ---------- */
const SOCORRO = '<div class="nota cuidado"><p>Se há risco para alguém agora, ligue 190 (polícia), 192 (SAMU) ou 193 (bombeiros).</p></div>';
T.denuncia = () => {
  const an = S.modo === 'anonima';
  if (!S.modo) return cab('Denúncia', '', 'Como você quer enviar?') + `<div class="duas escolhas"><button class="cartao" data-f="modoDen" data-v="nome">${i('pessoa')}<h2>Com o meu nome</h2><p class="suave">Quem cuida das denúncias vê seu nome e apartamento. Você acompanha a resposta aqui no aplicativo.</p></button><button class="cartao" data-f="modoDen" data-v="anonima">${i('escudo')}<h2>Sem me identificar</h2><p class="suave">Seu nome e apartamento não são gravados. Você recebe um código secreto para acompanhar.</p></button></div>` +
    (S.d.denuncias.length ? `<section class="cartao"><h2>Enviadas com o meu nome</h2><ul class="lista">${S.d.denuncias.map(d => `<li><a href="#/minha/${d.id}">${e(d.categoria)}, nº ${d.numero}</a> ${d.novo ? '<span class="selo s-novo">Novidade</span>' : ''}<br><span class="suave">${e(d.status)}, ${data(d.dia)}</span></li>`).join('')}</ul></section>` : '') + '<p><a href="#/codigo">Já tenho um código secreto</a></p>' + SOCORRO;
  return `<button class="voltar bt-link" data-f="modoDen" data-v="">${i('volta')}Mudar a escolha</button>` + cab('Denúncia', '', an ? 'Seu nome e apartamento não são gravados.' : `Vai com o seu nome: ${S.d.eu.nome}, apartamento ${S.d.eu.apto}.`) +
    (an ? `<div class="nota"><p><b>O que fica guardado:</b> só o texto, as fotos e o dia. Das fotos apagamos os dados escondidos da câmera, mas o Google registra a hora em que o arquivo chegou.</p><p><b>Cuidado:</b> um detalhe que só você sabe, ou uma foto tirada da sua janela, pode revelar quem você é. Releia antes de enviar.</p></div>` : '') +
    `<form class="cartao" data-form="denunciar" novalidate>${S.d.conselho ? marca('sobre_gestao', 'É sobre a síndica ou a administração', false, { dica: 'Se marcar, só o Conselho vai ler. A síndica não vê.' }) + '<br>' : ''}${campo('categoria', 'Assunto', { lista: S.d.categoriasDenuncia })}${campo('texto', 'O que aconteceu?', { linhas: 1, max: 5000 })}${campo('local', 'Onde?', { obrig: false, max: 120 })}${anexar('den', true)}<p class="suave">${S.d.conselho ? 'Sem marcar a caixa acima, quem' : 'Quem'} lê é a síndica e as pessoas que ela autorizou para isso.</p><button class="bt cheio">${an ? 'Enviar sem me identificar' : 'Enviar com o meu nome'}</button></form>`;
};
T.minha = async id => { const d = await api('minhaDenuncia', { id: id }), n = S.d.denuncias.find(x => x.id === id); if (n) n.novo = false; return volta('denuncia') + cab('Denúncia nº ' + d.numero, '', 'Enviada com o seu nome.') + denCorpo(d) + responder('minhaDenuncia', id, false, true); };
T.codigoNovo = cod => cab('Denúncia enviada') + `<div class="cartao"><p>Este é o seu código secreto. <b>Ele não aparece de novo.</b> Anote ou copie agora.</p><div class="codigo">${e(cod)}</div><div class="acoes"><button class="bt sec" data-f="copiar" data-v="${e(cod)}">Copiar código</button></div><br>${marca('guardei', 'Guardei o código', false, { mais: 'data-f-muda="guardei"' })}<button class="bt cheio" data-f="codigoFim" disabled>Concluir</button></div>`;
T.codigo = () => { const h = cab('Acompanhar denúncia') + `<form class="cartao" data-form="denunciaVer" novalidate>${campo('codigo', 'Seu código secreto', { max: 20, mais: 'autocomplete="off" autocapitalize="characters" placeholder="ABCD-EFGH-JKMN"' })}<button class="bt">Ver minha denúncia</button></form><div id="den"></div>`; return S.d ? volta('denuncia') + h : fora(volta('entrar') + h); };
const denCorpo = (d, g) => `<div class="cartao"><div class="linha" style="margin-bottom:8px">${situ(d.status)}<span class="suave">${e(d.categoria)}${d.local ? ', ' + e(d.local) : ''}. ${data(d.dia)}</span></div><div class="texto">${e(d.texto)}</div>${g ? anexos(d.anexos, 'denuncia', d.id) : d.anexos.length ? `<p class="suave">${qtd(d.anexos.length, 'foto enviada', 'fotos enviadas')}</p>` : ''}</div>` + baloes(d.mensagens, g ? 'gestao' : 'denunciante', 0, g ? (d.pessoa ? d.pessoa.nome : 'Denunciante') : d.conselho ? 'Conselho' : 'Administração');
function pintarDen(d, cod) { $('#den').innerHTML = `<h2 style="margin:20px 0 12px">Denúncia nº ${d.numero}</h2>` + denCorpo(d) + (d.mensagens.some(m => m.lado === 'gestao') ? '' : '<div class="nota"><p>Ainda sem resposta. Volte em alguns dias.</p></div>') + responder('denunciaResponder', cod, false, true); explicar('', $('#den')); }

/* ---------- Gestão ---------- */
T['g-inicio'] = () => {
  const n = S.d.gestao, p = [[n.pendentes, 'g-moradores', 'pessoas', 'cadastro para aprovar', 'cadastros para aprovar', 'Pessoas que se inscreveram e esperam a sua conferência.'], [n.conversas, 'g-conversas', 'fala', 'conversa sem resposta', 'conversas sem resposta', 'Moradores que escreveram e esperam a sua resposta.'], [n.denuncias, 'g-denuncias', 'escudo', 'denúncia para ler', 'denúncias para ler', 'Relatos que ninguém da gestão abriu ainda.'], [n.whats, 'g-avisos', 'tel', 'WhatsApp para enviar', 'WhatsApps para enviar', 'Mensagens já escritas, que você manda uma por uma.']].filter(x => x[0]);
  return cab('Olá, ' + S.d.eu.nome.split(' ')[0], pode('avisos') ? `<a class="bt" href="#/g-novo">${i('sino')}Novo aviso</a>` : '', qtd(n.moradores, 'morador usa o painel', 'moradores usam o painel')) + (p.length ? `<div class="grade">${p.map(x => `<a class="cartao" href="#/${x[1]}">${i(x[2])}<span class="numero">${x[0]}</span>${x[0] === 1 ? x[3] : x[4]}<span class="ajuda">${x[5]}</span></a>`).join('')}</div>` : vaz('certo', 'Tudo em dia. Nenhuma pendência.'));
};
T['g-mais'] = () => { const n = S.d.gestao, m = S.d.eu.papel === 'master'; return mais([(pode('denuncias') || pode('conselho')) && ['g-denuncias', 'escudo', 'Denúncias', n.denuncias], pode('enquetes') && ['g-enquetes', 'urna', 'Enquetes'], pode('documentos') && ['g-documentos', 'doc', 'Documentos'], pode('mural') && ['g-mural', 'painel', 'Painel dos moradores'], m && ['g-equipe', 'chave', 'Equipe e permissões'], m && ['g-config', 'ajuste', 'Configurações'], ['dados', 'pessoa', 'Meus dados']]); };
const PARA = { todos: 'todos', blocos: 'por bloco', tipos: 'por tipo de morador', pessoas: 'pessoas escolhidas' };
T['g-avisos'] = async () => {
  const l = await api('gAvisos');
  return cab('Avisos', `<a class="bt" href="#/g-novo">${i('sino')}Novo aviso</a>`) + (l.length ? l.map(a => `<a class="cartao" href="#/g-aviso/${a.id}"><div class="linha" style="margin-bottom:6px">${selo(a.categoria)}<span class="suave">${a.status === 'agendado' ? 'Agendado para ' + dataHora(a.quando) : dataHora(a.em)}, ${PARA[a.destino]}</span></div><h2>${e(a.titulo)}</h2>${a.n ? `<p class="suave">${a.n.lidos} de ${a.n.total} abriram${a.ciencia ? `, ${a.n.cientes} confirmaram` : ''}${a.n.manual ? `. <b>${a.n.manual} WhatsApp para enviar</b>` : ''}${a.n.fila ? `. ${a.n.fila} na fila de envio` : ''}${a.n.erro ? `. <b>${a.n.erro} com falha</b>` : ''}</p>` : ''}</a>`).join('') : vaz('sino', 'Nenhum aviso enviado. Toque em Novo aviso para começar.'));
};
T['g-novo'] = async para => {
  S.dest = await api('gDestinos'); const r = S.rascunho || {}, d = para ? 'pessoas' : 'todos', bl = S.d.blocos;
  if (!S.dest.length) return volta('g-avisos') + cab('Novo aviso') + vaz('pessoas', 'Ainda não há moradores aprovados. Aprove ou convide moradores primeiro.');
  return volta('g-avisos') + cab('Novo aviso') + `<form data-form="gAvisoNovo" novalidate><section class="cartao"><h2>1. A mensagem</h2>${campo('categoria', 'Categoria', { lista: S.d.categorias, v: r.categoria || 'Geral' })}${campo('titulo', 'Título', { max: 120, v: r.titulo })}${campo('texto', 'Mensagem', { linhas: 1, max: 8000, v: r.texto })}${anexar('aviso')}${marca('ciencia', 'Pedir que o morador confirme que leu', false, { dica: 'Ele toca em "Estou ciente" e você vê quem confirmou.' })}</section>
  <section class="cartao"><h2>2. Para quem</h2><fieldset><legend>Enviar para</legend>${marca('destino', 'Todos os moradores', d === 'todos', { tipo: 'radio', valor: 'todos', mais: 'data-f-muda="destino"' })}${marca('destino', 'Só proprietários ou só inquilinos', false, { tipo: 'radio', valor: 'tipos', mais: 'data-f-muda="destino"' })}${bl.length ? marca('destino', 'Alguns blocos', false, { tipo: 'radio', valor: 'blocos', mais: 'data-f-muda="destino"' }) : ''}${marca('destino', 'Uma ou mais pessoas', d === 'pessoas', { tipo: 'radio', valor: 'pessoas', mais: 'data-f-muda="destino"' })}</fieldset>
  <div data-alvo="tipos" hidden>${['Proprietário', 'Inquilino'].map(x => marca('a_tipos', x + 's', false, { valor: x, mais: 'data-lista="1" data-f-muda="conta"' })).join('')}</div><div data-alvo="blocos" hidden>${bl.map(x => marca('a_blocos', x, false, { valor: x, mais: 'data-lista="1" data-f-muda="conta"' })).join('')}</div>
  <div data-alvo="pessoas" ${d === 'pessoas' ? '' : 'hidden'}>${campo('busca', 'Procurar por nome ou apartamento', { obrig: false, mais: 'data-f-digita="buscaPessoa" autocomplete="off"' })}<div class="rolar">${S.dest.map(p => `<div data-busca="${e((p.nome + ' ' + p.apto + ' ' + p.bloco).toLowerCase())}">${marca('a_pessoas', `Apto ${p.apto}${p.bloco ? ', ' + p.bloco : ''}: ${p.nome}`, p.id === para, { valor: p.id, mais: 'data-lista="1" data-f-muda="conta"' })}</div>`).join('')}</div></div><p id="conta" style="margin-top:12px" role="status"></p></section>
  <section class="cartao"><h2>3. Como avisar</h2><p class="suave">A mensagem sempre aparece no aplicativo. Cada morador é avisado pelo canal que escolheu no cadastro.</p>${marca('email', 'Avisar por e-mail', true, { dica: 'Sai sozinho.' })}${marca('whats', 'Avisar por WhatsApp', true, { dica: 'Depois de enviar, o aplicativo deixa as mensagens prontas para você mandar uma por uma.' })}<fieldset style="margin-top:20px"><legend>Quando</legend>${marca('hora', 'Enviar agora', true, { tipo: 'radio', valor: 'agora', mais: 'data-f-muda="hora"' })}${marca('hora', 'Agendar', false, { tipo: 'radio', valor: 'depois', mais: 'data-f-muda="hora"' })}</fieldset><div data-hora hidden>${campo('quando', 'Dia e hora', { tipo: 'datetime-local', obrig: false })}</div></section><button class="bt cheio">Conferir e enviar</button></form>`;
};
const ENV = { fila: 'na fila', enviando: 'enviando', enviado: 'enviado', erro: 'falhou', manual: 'para enviar' };
T['g-aviso'] = async id => {
  const a = await api('gAviso', { id: id }), en = a.entregas, li = en.filter(x => x.lido), ci = en.filter(x => x.ciente), wa = en.filter(x => x.link), falta = en.filter(x => a.ciencia ? !x.ciente : !x.lido);
  const pes = x => `<li><b>Apto ${e(x.apto)}${x.bloco ? ', ' + e(x.bloco) : ''}</b>: ${e(x.nome)}<br><span class="suave">${x.lido ? 'Abriu em ' + data(x.lido) : 'Ainda não abriu'}${a.ciencia ? (x.ciente ? ', confirmou' : ', não confirmou') : ''}${x.email ? '. E-mail ' + ENV[x.email] : ''}${x.whats ? '. WhatsApp ' + ENV[x.whats] : ''}</span></li>`;
  return volta('g-avisos', 'Todos os avisos') + `<div class="linha" style="margin-bottom:8px">${selo(a.categoria)}<span class="suave">${a.status === 'agendado' ? 'Agendado para ' + dataHora(a.quando) : 'Enviado em ' + dataHora(a.em)}</span></div>` + cab(a.titulo) +
    (wa.length ? `<a class="cartao destaque" href="#/g-fila/${id}"><h2>Faltam ${wa.length} WhatsApp</h2><p>Toque aqui para enviar um por um, com a mensagem já escrita.</p></a>` : '') +
    (en.length ? `<section class="cartao"><h2>Quem viu</h2><progress max="${en.length}" value="${li.length}">${li.length}</progress><p>${li.length} de ${en.length} abriram.${a.ciencia ? ` ${ci.length} confirmaram que estão cientes.` : ''}</p>${falta.length ? `<button class="bt sec menor" data-f="lembrar" data-id="${id}" data-n="${falta.length}">Enviar lembrete para quem falta</button>` : ''}<details style="margin-top:12px"><summary class="bt-link" style="display:inline-flex;align-items:center">Ver a lista por apartamento</summary><ul class="lista">${falta.concat(en.filter(x => !falta.includes(x))).map(pes).join('')}</ul></details></section>` : '') +
    `<section class="cartao"><h2>Mensagem</h2><div class="texto">${e(a.texto)}</div>${anexos(a.anexos, 'aviso', a.id)}</section><button class="bt perigo" data-f="avisoArquivar" data-id="${id}">${a.status === 'agendado' ? 'Cancelar o envio agendado' : 'Tirar este aviso do ar'}</button>`;
};
T['g-fila'] = async id => {
  const a = await api('gAviso', { id: id }), l = a.entregas.filter(x => x.whats), feitos = l.filter(x => x.whats === 'enviado').length;
  return volta('g-aviso/' + id, 'Voltar ao aviso') + cab('Enviar pelo WhatsApp', '', a.titulo) + `<div class="nota"><p>Toque em "Enviar". O WhatsApp abre com a mensagem pronta. Envie por lá e volte aqui para o próximo.</p></div><p id="prog"><b>${feitos} de ${l.length} enviados</b></p><progress max="${l.length}" value="${feitos}"></progress>${a.anexos.length ? '<p class="suave">Os anexos ficam no aplicativo. O WhatsApp leva o texto e o endereço.</p>' : ''}<ul class="lista cartao">${l.filter(x => x.link).map(x => `<li class="linha entre"><span><b>Apto ${e(x.apto)}</b><br>${e(x.nome)}</span><a class="bt menor" target="_blank" rel="noopener" href="${e(x.link)}" data-f="whats" data-id="${x.id}">Enviar</a></li>`).join('') || '<li>Nenhum WhatsApp para enviar.</li>'}</ul>`;
};
T['g-conversas'] = async () => { const l = await api('gConversas'), gr = [['Esperando resposta', l.filter(c => c.novo)], ['Em andamento', l.filter(c => !c.novo && c.status !== 'Resolvida')], ['Resolvidas', l.filter(c => !c.novo && c.status === 'Resolvida')]]; return cab('Conversas') + (l.length ? gr.filter(g => g[1].length).map(g => `<h2 style="margin:20px 0 12px">${g[0]} (${g[1].length})</h2>` + g[1].map(c => linhaConversa(c, true)).join('')).join('') : vaz('fala', 'Nenhuma conversa ainda.')); };
const ajudaSit = '<p class="ajuda"><b>Recebida:</b> chegou e ninguém tratou. <b>Em andamento:</b> alguém está cuidando. <b>Resolvida:</b> terminou. Muda na hora, e a pessoa vê.</p>';
const situacao = (s, f, id) => `<div class="cartao"><label for="sit"><b>Situação</b></label><select id="sit" data-f-muda="${f}" data-id="${id}">${['Recebida', 'Em andamento', 'Resolvida'].map(x => `<option ${x === s ? 'selected' : ''}>${x}</option>`).join('')}</select>${ajudaSit}</div>`;
T['g-conversa'] = async id => { const c = await api('conversaVer', { id: id, gestao: true }), p = c.pessoa; return volta('g-conversas', 'Todas as conversas') + cab(c.assunto, '', `${c.tipo} nº ${c.numero}. ${p.nome}, apto ${p.apto}${p.bloco ? ', ' + p.bloco : ''}`) + situacao(c.status, 'convStatus', id) + baloes(c.mensagens, 'gestao') + responder('conversaResponder', id, true); };
const quemDen = d => d.pessoa ? `<b>${e(d.pessoa.nome)}</b>, apto ${e(d.pessoa.apto)}${d.pessoa.bloco ? ', ' + e(d.pessoa.bloco) : ''}` : 'Anônima';
T['g-denuncias'] = async () => { const l = await api('gDenuncias'); return cab('Denúncias') + '<div class="nota"><p>Cada pessoa escolhe se quer se identificar. Nas anônimas não há nome nem contato: não tente descobrir. Confira os fatos antes de qualquer medida.</p></div>' + (l.length ? l.map(d => `<a class="cartao" href="#/g-denuncia/${d.id}"><div class="linha" style="margin-bottom:6px">${situ(d.status)}${d.novo ? '<span class="selo s-novo">Para ler</span>' : ''}${d.conselho ? '<span class="selo s-claro">Só Conselho</span>' : ''}</div><h2>${e(d.categoria)}</h2><p class="previa">${e(d.texto)}</p><p class="suave">Nº ${d.numero}, ${data(d.dia)}. ${quemDen(d)}</p></a>`).join('') : vaz('escudo', 'Nenhuma denúncia recebida.')); };
T['g-denuncia'] = async id => { const d = await api('gDenuncia', { id: id }); return volta('g-denuncias', 'Todas as denúncias') + cab('Denúncia nº ' + d.numero) + situacao(d.status, 'denStatus', id) + `<p>Enviada por: ${d.pessoa ? quemDen(d) : '<b>pessoa não identificada</b>'}</p>` + denCorpo(d, true) + `<p class="suave">${d.pessoa ? 'A pessoa lê a sua resposta no aplicativo.' : 'Quem denunciou lê a sua resposta usando o código secreto.'}</p>` + responder('gDenuncia', id, true, true); };
T['g-moradores'] = async () => {
  const l = S.pessoas = await api('gPessoas'), pen = l.filter(p => p.status === 'pendente'), out = l.filter(p => p.status !== 'pendente');
  const repete = p => l.some(x => x.id !== p.id && x.status === 'ativo' && x.apto === p.apto && x.bloco === p.bloco);
  const ST = { ativo: ['s-Resolvida', 'Ativo'], bloqueado: ['s-Urgente', 'Bloqueado'], convidado: ['s-Recebida', 'Convite enviado'] };
  return cab('Moradores', `<button class="bt" data-f="convidar">${i('pessoas')}Convidar morador</button>`) +
    (pen.length ? `<h2 style="margin-bottom:12px">Para aprovar (${pen.length})</h2>` + pen.map(p => `<div class="cartao destaque"><h3>${e(p.nome)}</h3><p>Apartamento <b>${e(p.apto)}</b>${p.bloco ? ', ' + e(p.bloco) : ''}, ${e(p.tipo)}<br>${e(p.email)}<br>${fone(p.whatsapp)}</p>${repete(p) ? '<div class="nota cuidado"><p>Já existe uma pessoa ativa neste apartamento. Confira antes de aprovar.</p></div>' : ''}<div class="acoes"><button class="bt menor" data-f="pessoa" data-v="aprovar" data-id="${p.id}">Aprovar</button><button class="bt perigo menor" data-f="pessoa" data-v="recusar" data-id="${p.id}">Recusar</button></div></div>`).join('') : '') +
    (out.length ? `<h2 style="margin:20px 0 12px">Todos (${out.length})</h2>` + campo('busca', 'Procurar por nome ou apartamento', { obrig: false, mais: 'data-f-digita="buscaPessoa" autocomplete="off"' }) + out.map(p => `<details class="cartao" data-busca="${e((p.nome + ' ' + p.apto + ' ' + p.bloco).toLowerCase())}"><summary style="cursor:pointer;min-height:48px"><b>Apto ${e(p.apto || 'sem número')}${p.bloco ? ', ' + e(p.bloco) : ''}</b>: ${e(p.nome)} <span class="selo ${ST[p.status][0]}">${ST[p.status][1]}</span>${p.papel !== 'morador' ? ` <span class="selo s-claro">${p.papel === 'master' ? 'Síndica' : 'Equipe'}</span>` : ''}</summary><p style="margin-top:10px">${e(p.tipo)}<br>${e(p.email || 'Sem e-mail')}<br>${fone(p.whatsapp) || 'Sem WhatsApp'}</p>${p.papel === 'master' || (p.papel === 'equipe' && S.d.eu.papel !== 'master') ? '' : `<div class="acoes">${p.status === 'ativo' && pode('avisos') ? `<a class="bt menor" href="#/g-novo/${p.id}">Mandar mensagem</a>` : ''}${p.status === 'convidado' ? `<button class="bt menor" data-f="reconvidar" data-id="${p.id}">Novo convite</button>` : ''}<button class="bt sec menor" data-f="pessoaEditar" data-id="${p.id}">Corrigir dados</button>${p.status === 'ativo' ? `<button class="bt sec menor" data-f="pessoa" data-v="bloquear" data-id="${p.id}">Bloquear</button>` : ''}${p.status === 'bloqueado' ? `<button class="bt sec menor" data-f="pessoa" data-v="desbloquear" data-id="${p.id}">Desbloquear</button>` : ''}<button class="bt perigo menor" data-f="pessoa" data-v="encerrar" data-id="${p.id}">Saiu do prédio</button></div>`}</details>`).join('') : '');
};
T['g-enquetes'] = async () => { const l = await api('gEnquetes'); return cab('Enquetes') + `<details class="cartao" ${l.length ? '' : 'open'}><summary style="cursor:pointer;min-height:48px"><b>Criar nova enquete</b></summary><form data-form="gEnqueteNova" novalidate style="margin-top:12px">${campo('pergunta', 'Pergunta', { max: 200 })}${campo('detalhe', 'Explicação', { linhas: 1, obrig: false, max: 1000 })}<fieldset><legend>Opções de resposta (de 2 a 8)</legend><div id="ops">${[1, 2].map(n => `<p><input name="opcoes" data-lista="1" maxlength="80" aria-label="Opção ${n}" placeholder="Opção ${n}"></p>`).join('')}</div><button type="button" class="bt-link" data-f="maisOpcao">Acrescentar opção</button></fieldset>${campo('ate', 'Aberta até', { tipo: 'date', obrig: false, dica: 'Deixe vazio para encerrar você mesma quando quiser.' })}<button class="bt">Publicar enquete</button></form></details><div class="nota"><p>É uma consulta de opinião, com 1 voto por apartamento. Você vê só os totais, nunca o voto de cada um.</p></div>` + l.map(q => enq(q, true)).join(''); };
T['g-documentos'] = () => cab('Documentos') + `<details class="cartao"><summary style="cursor:pointer;min-height:48px"><b>Publicar documento</b></summary><form data-form="gDocumentoNovo" novalidate style="margin-top:12px">${campo('titulo', 'Nome do documento', { max: 120 })}${campo('categoria', 'Pasta', { lista: ['Convenção e regimento', 'Atas', 'Prestação de contas', 'Formulários', 'Outros'] })}${anexar('doc', false, true)}<button class="bt">Publicar para todos</button></form></details>` + docs(true);
T['g-mural'] = () => cab('Painel dos moradores', '', 'O que você publicar aqui aparece na primeira tela de todos os moradores.') + `<details class="cartao" ${S.d.mural.length ? '' : 'open'}><summary style="cursor:pointer;min-height:44px"><b>Publicar no painel</b></summary><form data-form="gMuralNovo" novalidate style="margin-top:12px">${escolha('tipo', 'O que é?', S.d.tiposMural, 'Informação')}${campo('titulo', 'Título', { max: 120 })}${campo('texto', 'Texto', { linhas: 1, max: 3000, obrig: false })}${anexar('mural', true, true)}${campo('link', 'Endereço da internet', { obrig: false, max: 500, dica: 'Site, Instagram ou WhatsApp do anunciante, por exemplo.', mais: 'inputmode="url"' })}${campo('ate', 'Fica no ar até', { tipo: 'date', obrig: false, dica: 'Passou do dia, some sozinho. Vazio: fica até você tirar.' })}<button class="bt">Publicar para todos</button></form></details>` + (S.d.mural.length ? S.d.mural.map(m => cartaoM(m, true)).join('') : vaz('painel', 'Nada publicado ainda.'));
const PN = { avisos: ['Enviar avisos', 'Manda mensagens e vê quem leu.'], conversas: ['Responder conversas', 'Lê e responde mensagens, ideias, sugestões e reclamações.'], mural: ['Cuidar do Painel dos moradores', 'Publica dicas, informações e propagandas.'], denuncias: ['Ler denúncias', 'Menos as que são sobre a administração.'], moradores: ['Cuidar dos moradores', 'Aprova, convida, corrige e bloqueia cadastros.'], enquetes: ['Criar enquetes', 'Faz perguntas, encerra e vê o resultado.'], documentos: ['Publicar documentos', 'Coloca e tira arquivos da lista do prédio.'], conselho: ['É do Conselho', 'Lê as denúncias sobre a síndica e a administração. Você não vê essas denúncias.'] };
T['g-equipe'] = async () => { const l = S.pessoas = (await api('gPessoas')).filter(p => p.status === 'ativo' && p.papel !== 'master'), eq = l.filter(p => p.papel === 'equipe'), nomes = l.filter(p => p.papel !== 'equipe'); const sel = x => `<select name="id" aria-label="Pessoa">${x.map(p => `<option value="${p.id}">Apto ${e(p.apto)}: ${e(p.nome)}</option>`).join('')}</select>`; S.sel = sel(l); return cab('Equipe e permissões', '', 'Escolha quem ajuda a cuidar do painel e o que cada pessoa pode fazer.') + (S.d.conselho ? '' : '<div class="nota cuidado"><p>Nenhuma pessoa do Conselho foi indicada. Enquanto isso, a opção de denunciar a administração fica desligada.</p></div>') + (eq.length ? eq.map(p => `<div class="cartao"><h2>${e(p.nome)}</h2><p class="suave">Apto ${e(p.apto)}</p><p>${p.permissoes.map(x => PN[x][0]).join(', ')}</p><button class="bt sec menor" data-f="permissoes" data-id="${p.id}">Mudar permissões</button></div>`).join('') : vaz('chave', 'Por enquanto, só você cuida do painel.')) + (nomes.length ? `<form class="cartao" data-form="indicar" novalidate><h2>Indicar alguém</h2><p>${sel(nomes)}</p><button class="bt">Escolher permissões</button></form>` : '<p class="suave">Para indicar alguém, a pessoa precisa ter o cadastro aprovado.</p>') + (l.length ? `<section class="cartao"><h2>Mudou a síndica ou o síndico?</h2><p>Passe o comando do painel para a nova pessoa. Você deixa de ter acesso à administração.</p><button class="bt perigo menor" data-f="passarComando">Passar o comando</button></section>` : ''); };
T['g-config'] = async () => { const c = S.cfg = await api('gConfig'); const ct = c.contatos.concat([{}, {}]); return cab('Configurações') + `<form data-form="gConfigSalvar" novalidate><section class="cartao"><h2>Condomínio</h2>${campo('nome', 'Nome', { v: c.nome, max: 60 })}${campo('blocos', 'Blocos, separados por vírgula', { v: c.blocos.join(', '), obrig: false, dica: 'Deixe vazio se o prédio não tem blocos.' })}${campo('link_app', 'Endereço do aplicativo', { v: c.link_app, dica: 'Vai nos e-mails e nos WhatsApps.' })}</section>
  <section class="cartao"><h2>Telefones úteis</h2><div id="tels">${ct.map(linhaTel).join('')}</div><button type="button" class="bt-link" data-f="maisTel">Acrescentar telefone</button></section>
  <section class="cartao"><h2>WhatsApp</h2><fieldset><legend>Como enviar</legend>${marca('whats_modo', 'Um por um, pelo meu WhatsApp', c.whats_modo !== 'api', { tipo: 'radio', valor: 'manual', dica: 'Grátis. O aplicativo deixa a mensagem pronta e você toca em Enviar.' })}${marca('whats_modo', 'Automático, pela conta oficial da Meta', c.whats_modo === 'api', { tipo: 'radio', valor: 'api', dica: 'Sai sozinho, mas a Meta cobra por mensagem e precisa de um número só para isso.' })}</fieldset><details ${c.whats_modo === 'api' ? 'open' : ''}><summary class="bt-link" style="display:inline-flex;align-items:center">Dados da conta oficial</summary>${campo('whats_numero_id', 'Identificação do número', { v: c.whats_numero_id, obrig: false })}${campo('whats_modelo', 'Nome do modelo aprovado', { v: c.whats_modelo, obrig: false })}${campo('whats_token_novo', c.whats_token ? 'Trocar a chave (já existe uma guardada)' : 'Chave da Meta', { tipo: 'password', obrig: false, mais: 'autocomplete="off"' })}</details></section><button class="bt cheio">Salvar configurações</button></form>
  <section class="cartao" style="margin-top:20px"><h2>E-mails de hoje</h2><p>O Google ainda deixa enviar <b>${c.cota}</b> e-mails hoje. O que passar disso fica na fila e sai no dia seguinte.</p></section><details class="cartao"><summary style="cursor:pointer;min-height:48px"><b>O que foi feito no painel</b></summary><ul class="lista">${c.registro.map(r => `<li>${e(r.acao)}${r.detalhe ? ': ' + e(r.detalhe) : ''}<br><span class="suave">${e(r.quem)}, ${dataHora(r.em)}</span></li>`).join('')}</ul></details>`; };
const linhaTel = c => `<div class="duas" data-tel style="margin-bottom:12px"><input name="t_nome" data-lista="1" aria-label="Nome do contato" placeholder="Portaria" maxlength="60" value="${e(c && c.nome)}"><input name="t_fone" data-lista="1" aria-label="Telefone" placeholder="(21) 2222-3333" maxlength="30" value="${e(c && c.fone)}"></div>`;

/* ---------- Formulários ---------- */
const duas = v => { if (v.senha !== v.senha2) throw new Error('As duas senhas não estão iguais.'); delete v.senha2; return v; };
const F = {
  async entrar(v) { try { entrou((await api('entrar', v, true)).token); } catch (x) { if (x.codigo === 'pendente') return ir('recebido'); throw x; } S.lado = ''; await carregar(); ir(casaInicial()); },
  async cadastrar(v, f) { const p = Number(f.dataset.p || 1); if (p < 3) return passo(f, p + 1); await api('cadastrar', duas(v), true); ir('recebido'); },
  async esqueci(v) { await api('esqueci', v, true); S.login = v.login; ir('novasenha'); },
  async novaSenha(v) { v.login = S.login; await api('novaSenha', duas(v), true); ir('entrar'); faixa('Senha trocada. Já pode entrar.'); },
  async conviteAceitar(v) { v.codigo = S.convite; entrou((await api('conviteAceitar', duas(v), true)).token); await carregar(); ir('painel'); faixa('Tudo pronto. Boas-vindas ao painel!'); },
  async primeiroAcesso(v) { v.link = location.href.split('#')[0]; entrou((await api('primeiroAcesso', duas(v), true)).token); S.estado = null; S.lado = 'g'; await carregar(); ir('g-inicio'); },
  async conversaNova(v) { if (v.assunto === undefined) { const l = v.texto.trim().split('\n')[0]; v.assunto = l.length > 60 ? l.slice(0, 57).trim() + '…' : l; } v.anexos = levar('nova'); const r = await api('conversaNova', v); await carregar(); ir('conversa/' + r.id); faixa('Mensagem enviada. A síndica foi avisada.'); },
  async conversaResponder(v, f) { await api('conversaResponder', { id: f.dataset.id, texto: v.texto, gestao: !!f.dataset.g, anexos: levar('resp') }); await carregar(); await abrir(); faixa('Resposta enviada.'); },
  async votar(v, f) { await api('votar', { id: f.dataset.id, opcao: Number(v.opcao) }); await carregar(); await abrir(); faixa('Voto registrado. Obrigado por participar.'); },
  async meusDados(v) { await api('meusDados', v); await carregar(); await abrir(); faixa('Dados salvos.'); },
  async trocarSenha(v) { duas(v); entrou((await api('trocarSenha', { atual: v.atual, nova: v.senha })).token); await carregar(); await abrir(); faixa('Senha trocada.'); },
  async denunciar(v) { const nome = S.modo === 'nome'; v.identificada = nome; v.anexos = levar('den'); const r = await api('denunciar', v); S.arqs.den = []; S.modo = ''; if (nome) { await carregar(); ir('minha/' + r.id); return faixa('Denúncia enviada com o seu nome.'); } S.preso = true; limparFaixa(); app.innerHTML = dentro('denuncia', T.codigoNovo(r.codigo)); explicar('codigoNovo'); focar(); },
  async denunciaVer(v) { pintarDen(await api('denunciaVer', v, true), v.codigo); $('#den').scrollIntoView(); },
  async denunciaResponder(v, f) { pintarDen(await api('denunciaResponder', { codigo: f.dataset.id, texto: v.texto }, true), f.dataset.id); faixa('Resposta enviada, sem identificação.'); },
  async minhaDenuncia(v, f) { await api('minhaDenuncia', { id: f.dataset.id, texto: v.texto }); await abrir(); faixa('Resposta enviada.'); },
  async gMuralNovo(v) { v.anexos = levar('mural'); await api('gMuralNovo', v); await carregar(); await abrir(); faixa('Publicado no painel dos moradores.'); },
  async gDenuncia(v, f) { await api('gDenuncia', { id: f.dataset.id, texto: v.texto }); await carregar(); await abrir(); faixa('Resposta enviada.'); },
  async gAvisoNovo(v) {
    const ps = alvos(v); if (!ps.length) throw new Error('Escolha para quem vai o aviso.');
    if (v.hora === 'depois' && !v.quando) throw new Error('Escolha o dia e a hora do envio.');
    const quem = ps.length === 1 ? `${ps[0].nome}, apto ${ps[0].apto}` : ps.length + ' moradores';
    if (!await perguntar(v.hora === 'depois' ? 'Agendar este aviso?' : 'Enviar agora?', `<p><b>${e(v.titulo)}</b></p><p>Vai para <b>${e(quem)}</b>${v.hora === 'depois' ? ', em ' + dataHora(new Date(v.quando).toISOString()) : ''}.</p>`, v.hora === 'depois' ? 'Agendar' : 'Sim, enviar')) return;
    const r = await api('gAvisoNovo', { titulo: v.titulo, texto: v.texto, categoria: v.categoria, ciencia: v.ciencia, email: v.email, whats: v.whats, destino: v.destino, alvos: v['a_' + v.destino] || [], quando: v.hora === 'depois' ? new Date(v.quando).toISOString() : '', anexos: levar('aviso') });
    S.rascunho = null; S.arqs.aviso = []; if (v.hora !== 'depois') await fila(); await carregar(); ir('g-aviso/' + r.id); faixa(v.hora === 'depois' ? 'Aviso agendado.' : 'Aviso publicado.');
  },
  async gEnqueteNova(v) { await api('gEnqueteNova', v); await carregar(); await abrir(); faixa('Enquete publicada.'); },
  async gDocumentoNovo(v) { v.anexos = levar('doc'); await api('gDocumentoNovo', v); await carregar(); await abrir(); faixa('Documento publicado.'); },
  async indicar(v) { await permissoes(v.id); },
  async gConfigSalvar(v) { v.blocos = v.blocos.split(','); v.contatos = v.t_nome.map((n, k) => ({ nome: n, fone: v.t_fone[k] })); await api('gConfigSalvar', v); await carregar(); await abrir(); faixa('Configurações salvas.'); }
};
async function fila() { try { for (let n = 0; n < 12; n++) { const r = await api('gFila'); if (!r.restam || !r.enviados) return r; } } catch (x) { /* a rotina do servidor continua o envio */ } }
function alvos(v) { const l = v['a_' + v.destino] || []; return S.dest.filter(p => v.destino === 'todos' || l.includes(v.destino === 'tipos' ? p.tipo : v.destino === 'blocos' ? p.bloco : p.id)); }
function contar() { const f = $('[data-form=gAvisoNovo]'); if (!f) return; const v = valores(f), n = alvos(v).length; $$('[data-alvo]', f).forEach(x => { x.hidden = x.dataset.alvo !== v.destino; }); $('#conta').innerHTML = n ? `Vai para <b>${qtd(n, 'morador', 'moradores')}</b>.` : 'Ninguém escolhido ainda.'; $('[data-hora]', f).hidden = v.hora !== 'depois'; }
function passo(f, p) { f.dataset.p = p; $$('[data-passo]', f).forEach(s => { s.hidden = Number(s.dataset.passo) !== p; }); $('[data-f=passoVolta]', f).hidden = p === 1; $('[data-passo-bt]', f).textContent = p === 3 ? 'Enviar meu cadastro' : 'Continuar'; const x = $('.erro-form', f); if (x) x.remove(); window.scrollTo(0, 0); $(`[data-passo="${p}"] h1`, f).focus(); }
async function permissoes(id) {
  const p = S.pessoas.find(x => x.id === id), v = await perguntar('O que ' + p.nome.split(' ')[0] + ' pode fazer?', Object.keys(PN).map(k => marca('perm', PN[k][0], p.permissoes.includes(k), { valor: k, dica: PN[k][1], mais: 'data-lista="1"' })).join('') + '<p class="suave">Sem nenhuma marcada, a pessoa volta a ser só morador.</p>', 'Salvar permissões');
  if (!v) return; await api('gEquipe', { id: id, permissoes: v.perm || [] }); await carregar(); await abrir(); faixa('Permissões salvas. A pessoa precisa entrar de novo.');
}
function mostrarConvite(r) { mostrar('Convite pronto', `<p>${r.email ? 'O convite foi por e-mail. ' : ''}Se quiser, mande também por aqui. Vale por 7 dias.</p><p class="nota">${e(r.link)}</p><div class="acoes">${r.whats ? `<a class="bt" target="_blank" rel="noopener" href="${e(r.whats)}">Mandar pelo WhatsApp</a>` : ''}<button class="bt sec" data-f="copiar" data-v="${e(r.link)}">Copiar endereço</button></div>`); }
const formPessoa = p => campo('nome', 'Nome completo do principal morador', { v: p.nome, max: 100 }) + casa(p, S.d.blocos) + escolha('tipo', 'Tipo', ['Proprietário', 'Inquilino'], p.tipo || 'Proprietário') + campo('email', 'E-mail', { tipo: 'email', v: p.email, obrig: p.status === 'ativo' }) + campo('whatsapp', 'WhatsApp, com DDD', { tipo: 'tel', v: fone(p.whatsapp), obrig: p.status === 'ativo' });

/* ---------- Toques ---------- */
const A = {
  verSenha(b) { const x = b.previousElementSibling, m = x.type === 'password'; x.type = m ? 'text' : 'password'; b.textContent = m ? 'Esconder' : 'Mostrar'; },
  tirarArq(b) { const c = b.closest('[data-arqs]'); S.arqs[c.dataset.arqs].splice(Number(b.dataset.n), 1); pintarArqs(c); },
  passoVolta(b) { const f = b.closest('form'); passo(f, Number(f.dataset.p) - 1); },
  privacidade() { mostrar('Aviso de privacidade', PRIVTXT); },
  filtro(b) { S.filtro = b.dataset.v; abrir(); },
  trocarLado() { S.lado = S.lado === 'g' ? 'm' : 'g'; guarda.set('lado', S.lado); ir(S.lado === 'g' ? 'g-inicio' : 'painel'); },
  async sair() { try { await api('sair'); } catch (x) { /* sai mesmo sem internet */ } esquecer(); S.lado = ''; guarda.set('lado', ''); ir('entrar'); },
  async ciente(b) { await api('avisoCiente', { id: b.dataset.id }); await carregar(); await abrir(); faixa('Confirmação registrada. Obrigado!'); },
  modoDen(b) { S.modo = b.dataset.v; abrir(); },
  verImg(b) { const u = S.imgs[b.dataset.mural]; if (u) mostrar(b.dataset.t, `<img src="${u}" alt="${e(b.dataset.t)}">`); },
  async muralTirar(b) { if (!await perguntar('Tirar do painel?', `<p>"${e(b.dataset.t)}" deixa de aparecer para os moradores.</p>`, 'Tirar', true)) return; await api('gMuralTirar', { id: b.dataset.id }); await carregar(); await abrir(); faixa('Publicação tirada do painel.'); },
  async copiar(b) { try { await navigator.clipboard.writeText(b.dataset.v); b.textContent = 'Copiado'; } catch (x) { faixa('Não consegui copiar. Anote à mão.', true); } },
  codigoFim() { S.preso = false; ir('painel'); },
  async arquivo(b) {
    const r = await api('arquivo', { origem: b.dataset.o, id: b.dataset.id, n: Number(b.dataset.n) }), bin = atob(r.dados), u8 = new Uint8Array(bin.length); for (let k = 0; k < bin.length; k++) u8[k] = bin.charCodeAt(k);
    const u = URL.createObjectURL(new Blob([u8], { type: r.tipo })); mostrar(r.nome, (/^image/.test(r.tipo) ? `<img src="${u}" alt="${e(r.nome)}">` : /^audio/.test(r.tipo) ? `<audio controls src="${u}"></audio>` : '<p>O arquivo está pronto.</p>') + `<div class="acoes"><a class="bt" href="${u}" download="${e(r.nome)}">Salvar no aparelho</a></div>`);
    janela.addEventListener('close', () => setTimeout(() => URL.revokeObjectURL(u), 60000), { once: true });
  },
  async apagarConta() { const v = await perguntar('Apagar meu cadastro?', '<p>Seu nome, e-mail e WhatsApp são apagados e você deixa de receber avisos. Não dá para desfazer.</p>' + campo('senha', 'Digite sua senha', { tipo: 'password' }), 'Apagar meu cadastro', true); if (!v) return; await api('sairDoCondominio', v); esquecer(); ir('entrar'); faixa('Seu cadastro foi apagado.'); },
  async enqStatus(b) { const a = b.dataset.v === 'arquivada'; if (!await perguntar(a ? 'Tirar da lista?' : 'Encerrar a enquete?', a ? '<p>Ela some para os moradores e para você.</p>' : '<p>Ninguém mais poderá votar.</p>', a ? 'Tirar' : 'Encerrar')) return; await api('gEnqueteStatus', { id: b.dataset.id, status: b.dataset.v }); await carregar(); await abrir(); },
  maisOpcao() { const n = $$('#ops input').length + 1; if (n <= 8) $('#ops').insertAdjacentHTML('beforeend', `<p><input name="opcoes" data-lista="1" maxlength="80" aria-label="Opção ${n}" placeholder="Opção ${n}"></p>`); },
  maisTel() { $('#tels').insertAdjacentHTML('beforeend', linhaTel()); },
  async docTirar(b) { if (!await perguntar('Tirar este documento?', `<p>${e(b.dataset.t)} deixa de aparecer para os moradores.</p>`, 'Tirar', true)) return; await api('gDocumentoTirar', { id: b.dataset.id }); await carregar(); await abrir(); },
  async lembrar(b) { if (!await perguntar('Enviar lembrete?', `<p>Vai para ${qtd(Number(b.dataset.n), 'morador que falta', 'moradores que faltam')}.</p>`, 'Enviar lembrete')) return; await api('gLembrar', { id: b.dataset.id }); await fila(); await carregar(); await abrir(); faixa('Lembrete enviado.'); },
  async avisoArquivar(b) { if (!await perguntar('Tirar este aviso?', '<p>Ele deixa de aparecer no aplicativo. O que já saiu por e-mail ou WhatsApp não volta.</p>', 'Tirar', true)) return; await api('gAvisoArquivar', { id: b.dataset.id }); await carregar(); ir('g-avisos'); },
  async pessoa(b) {
    const p = S.pessoas.find(x => x.id === b.dataset.id), v = b.dataset.v, n = e(p.nome), tx = { recusar: ['Recusar este cadastro?', `<p>${n} não terá acesso e os dados enviados são apagados.</p>`, 'Recusar'], bloquear: ['Bloquear o acesso?', `<p>${n} não poderá mais entrar. Você pode desbloquear depois.</p>`, 'Bloquear'], encerrar: ['Encerrar o cadastro?', `<p>Use quando ${n} sair do prédio. Nome e contatos são apagados. Não dá para desfazer.</p>`, 'Encerrar cadastro'] }[v];
    if (tx && !await perguntar(tx[0], tx[1], tx[2], true)) return; await api('gPessoaAcao', { id: p.id, fazer: v }); await carregar(); await abrir(); faixa({ aprovar: 'Cadastro aprovado. ' + p.nome.split(' ')[0] + ' recebe um e-mail.', recusar: 'Cadastro recusado.', bloquear: 'Acesso bloqueado.', desbloquear: 'Acesso liberado.', encerrar: 'Cadastro encerrado.' }[v]);
  },
  async convidar() { const v = await perguntar('Convidar morador', '<p>A pessoa recebe um endereço para criar a própria senha. Informe o e-mail, o WhatsApp ou os dois.</p>' + formPessoa({}), 'Criar convite'); if (!v) return; const r = await api('gConvidar', v); await abrir(); mostrarConvite(r); },
  async reconvidar(b) { mostrarConvite(await api('gConvidar', { id: b.dataset.id })); },
  async pessoaEditar(b) { const p = S.pessoas.find(x => x.id === b.dataset.id), v = await perguntar('Corrigir dados', formPessoa(p), 'Salvar'); if (!v) return; v.id = p.id; await api('gPessoaEditar', v); await abrir(); faixa('Dados salvos.'); },
  permissoes: b => permissoes(b.dataset.id),
  async passarComando() { const v = await perguntar('Passar o comando', `<p>Escolha a nova síndica ou o novo síndico.</p><p>${S.sel}</p>` + campo('senha', 'Digite sua senha', { tipo: 'password' }), 'Passar o comando', true); if (!v) return; await api('gPassarComando', v); esquecer(); S.lado = ''; ir('entrar'); faixa('Comando passado. Entre de novo para usar como morador.'); },
  whats(b) { if (b.dataset.ok) return true; b.dataset.ok = 1; api('gWhatsEnviado', { id: b.dataset.id }).then(() => { b.textContent = 'Abrir de novo'; b.classList.add('sec'); const pr = $('main progress'); if (pr) { pr.value++; $('#prog').innerHTML = `<b>${pr.value} de ${pr.max} enviados</b>`; } if (S.d.gestao.whats) S.d.gestao.whats--; }).catch(x => faixa(x.message, true)); return true; }
};
const M = {
  maior(x) { document.documentElement.classList.toggle('maior', x.checked); guarda.set('maior', x.checked ? 's' : ''); },
  explica(x) { guarda.set('semajuda', x.checked ? '' : 's'); document.documentElement.classList.toggle('sem-ajuda', !x.checked); },
  guardei(x) { $('[data-f=codigoFim]').disabled = !x.checked; }, destino: contar, conta: contar, hora: contar,
  async convStatus(x) { await api('gConversaStatus', { id: x.dataset.id, status: x.value }); await carregar(); await abrir(); faixa('Situação mudada. O morador vê no aplicativo.'); },
  async denStatus(x) { await api('gDenuncia', { id: x.dataset.id, status: x.value }); await carregar(); await abrir(); faixa('Situação mudada.'); }
};
document.addEventListener('click', async ev => {
  const b = ev.target.closest('[data-f]'); if (!b || !A[b.dataset.f]) return;
  if (b.tagName !== 'A') { ev.preventDefault(); if (b.dataset.ocupado) return; b.dataset.ocupado = 1; }
  try { await A[b.dataset.f](b); } catch (x) { faixa(x.message, true); } finally { delete b.dataset.ocupado; }
});
document.addEventListener('change', async ev => { const x = ev.target; if (x.type === 'file') return receberArquivos(x); const f = M[x.dataset && x.dataset.fMuda]; if (f) try { await f(x); } catch (y) { faixa(y.message, true); } });
document.addEventListener('input', ev => {
  const x = ev.target; if (x.dataset && x.dataset.fDigita === 'buscaPessoa') { const q = x.value.trim().toLowerCase(); $$('main [data-busca]').forEach(p => { p.hidden = !p.dataset.busca.includes(q); }); }
  if (x.closest && x.closest('[data-form=gAvisoNovo]')) { const v = valores(x.closest('form')); S.rascunho = { titulo: v.titulo, texto: v.texto, categoria: v.categoria }; }
});
document.addEventListener('submit', async ev => {
  const f = ev.target, n = f.dataset.form; if (!n) return; ev.preventDefault(); if (f.dataset.ocupado) return;
  const at = f.dataset.p || (n === 'cadastrar' ? 1 : 0); if (!confere(f, at ? $(`[data-passo="${at}"]`, f) : null)) return;
  const bt = $('button:not([type=button])', f), tx = bt.innerHTML; f.dataset.ocupado = 1; bt.disabled = true; if (!at || Number(at) === 3) bt.textContent = 'Aguarde…';
  try { await F[n](valores(f), f); } catch (x) { if (f.isConnected) erroForm(f, x.message); else faixa(x.message, true); }
  finally { delete f.dataset.ocupado; bt.disabled = false; if (bt.textContent === 'Aguarde…') bt.innerHTML = tx; }
});

/* ---------- Caminho das telas ---------- */
const LIVRES = ['entrar', 'cadastro', 'recebido', 'esqueci', 'novasenha', 'convite', 'primeiro', 'codigo'];
async function estado() { return S.estado || (S.estado = await api('estado', {}, true)); }
async function carregar() { S.d = await api('inicio'); if (!S.d.eu.gestao) S.lado = 'm'; else if (!S.d.eu.apto || !S.lado) S.lado = 'g'; }
const casaInicial = () => S.lado === 'g' ? 'g-inicio' : 'painel';
function focar() { window.scrollTo(0, 0); const h = $('main h1'); if (h) h.focus({ preventScroll: true }); }
async function abrir() {
  const vez = ++S.vez, cv = /^#convite=([A-Za-z0-9]+)/.exec(location.hash); if (janela.open) janela.close(); if (Date.now() - faixaEm > 1500) limparFaixa();
  let [rota, id] = cv ? ['convite', cv[1]] : location.hash.replace(/^#\/?/, '').split('/');
  if (S.preso) { if (!await perguntar('Sair sem guardar o código?', '<p>Sem o código você não consegue acompanhar a denúncia.</p>', 'Sair mesmo assim', true)) { S.vez++; history.replaceState(null, '', '#/denuncia'); return; } S.preso = false; }
  try {
    if (!S.token && !LIVRES.includes(rota)) { if (!(await estado()).instalado) rota = 'primeiro'; else rota = 'entrar'; }
    if (S.token && rota !== 'convite') { if (!S.d) { if (!app.querySelector('main')) app.innerHTML = '<p class="abrindo">Carregando…</p>'; await carregar(); } if (!T[rota] || (LIVRES.includes(rota) && rota !== 'codigo') || rota === 'codigoNovo') rota = casaInicial(); if (/^g-/.test(rota)) { if (!S.d.eu.gestao) rota = 'painel'; else S.lado = 'g'; } else if (rota !== 'dados' && S.d.eu.apto) S.lado = 'm'; else if (rota !== 'dados') rota = 'g-inicio'; }
    if (rota !== 'denuncia') S.modo = '';
    const html = await T[rota](id && decodeURIComponent(id)); if (vez !== S.vez) return;
    app.innerHTML = S.d && rota !== 'convite' ? dentro(rota, html) : html; contar(); focar(); explicar(rota); document.title = (($('main h1') || {}).textContent || '') + ' | Painel Palladium'; carregarImagens();
  } catch (x) {
    if (vez !== S.vez || x.codigo === 'sessao') return;
    const h = `<div class="cartao"><h1 tabindex="-1">Não deu certo</h1><br><p>${e(x.message)}</p><button class="bt" data-f="denovo">Tentar de novo</button></div>`; app.innerHTML = S.d ? dentro(rota, h) : `<main id="conteudo">${h}</main>`;
  }
}
A.denovo = () => abrir();
window.addEventListener('hashchange', abrir); abrir();
/* Busca novidades quando a pessoa volta ao aplicativo, sem atrapalhar quem está escrevendo. */
let ultima = Date.now();
const escrevendo = () => { const f = $('main form'); return f && (!f.dataset.rapida || !!$('textarea', f).value.trim() || (S.arqs.nova || []).length > 0); };
document.addEventListener('visibilitychange', async () => { if (document.hidden || !S.d || Date.now() - ultima < 120000 || escrevendo()) return; ultima = Date.now(); try { await carregar(); abrir(); } catch (x) { /* tenta na próxima */ } });
})();

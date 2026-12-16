/* Planner IMPRESSO NEUTRO (sem datas), no visual da versão A aprovada pelo Pedro em 16/12/2026.
   Os dados vêm do planner online do portal (origin/main do portal-aluno-fisk): os mesmos itens,
   páginas e extras sugeridos. As datas ficam só no planner do Portal (o placeholder do card).

   node gerar.js [slug ...]        ->  html/<slug>.html   (sem slug: os 13)
   node imprimir.js [slug ...]     ->  pdf/Planner-<Livro>.pdf   (pagina sozinho e confere) */
const fs = require('fs'), path = require('path'), vm = require('vm'), { execFileSync } = require('child_process');
const { ico, CSS } = require('./estilo.js');

const PROJ = '/Users/pedroluz/Claude/Projects';
const PORTAL = PROJ + '/portal-aluno-fisk';
const ASSETS = path.join(__dirname, 'assets');
const git = f => execFileSync('git', ['-C', PORTAL, 'show', 'origin/main:' + f], { encoding: 'utf8', maxBuffer: 64 << 20 });

const LIVROS = {
  'essentials-1': { arq: 'Essentials-1', prox: 'essentials-2' },
  'essentials-2': { arq: 'Essentials-2', prox: 'transitions-1' },
  'transitions-1': { arq: 'Transitions-1', prox: 'transitions-2' },
  'transitions-2': { arq: 'Transitions-2', prox: 'fluency-1' },
  'fluency-1': { arq: 'Fluency-1', prox: 'fluency-2' },
  'fluency-2': { arq: 'Fluency-2', prox: 'in-focus' },
  'in-focus': { arq: 'In-Focus' },
  'in-focus-review': { arq: 'In-Focus-Review', capa: 'in-focus' },
  'pathways': { arq: 'Pathways' },
  'review': { arq: 'Review', capa: null },
  'inmediato-1': { arq: 'Inmediato-1', prox: 'inmediato-2' },
  'inmediato-2': { arq: 'Inmediato-2', prox: 'inmediato-3' },
  'inmediato-3': { arq: 'Inmediato-3' },
};

/* textos fixos do papel, em inglês e espanhol */
const TX = {
  en: {
    name: 'Name', raf: 'RAF', phone: 'Phone', birthday: 'Birthday', began: 'Date began', portal: 'Student<br>Portal',
    voce: 'Done by you', prof: 'Done by your teacher', plat: 'Activity on the Student Portal', tarefa: 'Homework',
    nota: 'Your class dates are on the <b>Student Portal planner.</b>',
    prog: 'My progress', progSub: 'color a stop when you finish it', start: 'Start',
    startHere: 'Start here', camp: 'Base camp', summit: 'Summit', aula: 'Class', quests: 'Side quests',
    stage: 'Stage', review: 'Book Review', parte: 'Part', titulo: 'Title', check: 'CHECK',
    fim: 'Finish line!', fimTxt: b => 'You completed ' + b + '. Color the last stop on your progress bar.',
    prox: 'Next stop', feito: 'Completed',
  },
  es: {
    name: 'Nombre', raf: 'RAF', phone: 'Teléfono', birthday: 'Cumpleaños', began: 'Fecha de inicio', portal: 'Portal del<br>Alumno',
    voce: 'Lo haces tú', prof: 'Lo marca tu profesor', plat: 'Actividad en el Portal del Alumno', tarefa: 'Tarea',
    nota: 'Las fechas de tus clases están en el <b>planner del Portal del Alumno.</b>',
    prog: 'Mi progreso', progSub: 'pinta una parada al terminarla', start: 'Inicio',
    startHere: 'Empieza aquí', camp: 'Campamento base', summit: 'Cumbre', aula: 'Clase', quests: 'Misiones extra',
    stage: 'Etapa', review: 'Reseña de Libro', parte: 'Parte', titulo: 'Título', check: 'VERIF.',
    fim: '¡Llegaste a la meta!', fimTxt: b => 'Completaste ' + b + '. Pinta la última parada de tu barra de progreso.',
    prox: 'Próxima parada', feito: '¡Completado!',
  },
};

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const b64 = (f, mime) => 'data:' + mime + ';base64,' + fs.readFileSync(f).toString('base64');
const BALAO = b64(path.join(ASSETS, 'logo-balao.png'), 'image/png');
const QR = fs.readFileSync(path.join(ASSETS, 'qr-portal.svg'), 'utf8').replace(/<\?xml[^>]*>/, '');
const capa = slug => { const f = path.join(ASSETS, 'capas', slug + '.png'); return slug && fs.existsSync(f) ? b64(f, 'image/png') : ''; };

/* o planner online: o plano do livro e os extras sugeridos (os mesmos do Portal) */
let PV2;
function plannerV2() {
  if (PV2) return PV2;
  const c = { console }; c.window = c; vm.createContext(c);
  vm.runInContext(git('assets/planner-v2.js') + ';this.PlannerV2=PlannerV2;', c);
  return (PV2 = c.PlannerV2);
}
function plano(slug) {
  const w = {}; const c = { window: w }; vm.createContext(c);
  vm.runInContext(git('assets/plano-' + slug + '.v2.js'), c);
  return w[Object.keys(w).find(k => /^PLANO_/.test(k))];
}

const tipo = id => id === 'INTRO' ? 'intro' : /^CHP/.test(id) ? 'chp' : /^TEST/.test(id) ? 'test' : /^FB/.test(id) ? 'fb' : /^PT/.test(id) ? 'pt' : 'lic';
const COR_TIPO = { intro: '#6a2bd9', chp: '#119c9c', test: '#1f8a4c', fb: '#2f7ebc', pt: '#1f8a4c' };
const ICO_TIPO = { intro: 'flag', chp: 'camp', test: 'trophy', fb: 'qp', pt: 'trophy' };
const MK = { dupla: 'voce', aluno: 'voce', prof: 'prof', expl: 'prof', plataforma: 'portal', boletim: 'portal', tri: 'tarefa' };
const mark = m => '<i class="mk ' + (MK[m] || 'voce') + '"></i>';
const extraIco = t => ({ movie: 'movie', listening: 'listening', song: 'song', reading: 'reading', writing: 'writing', speaking: 'speaking', mundo: 'mundo', mini: 'mini', qp: 'qp' }[t] || 'qp');
const ICO_PAPEL = p => /checkpoint|wrap|consolid|revisi/i.test(p) ? 'camp' : /explore|parte a/i.test(p) ? 'explore' : /practice|práctica|parte b/i.test(p) ? 'practice' : /check|verif/i.test(p) ? 'check' : /intro/i.test(p) ? 'intro' : /speaking/i.test(p) ? 'speaking' : /test|prueba/i.test(p) ? 'trophy' : /review|wrap|consolid|checkpoint|revisi/i.test(p) ? 'camp' : /booster/i.test(p) ? 'qp' : /written|project/i.test(p) ? 'writing' : 'book';
const papelCurto = p => String(p || '').replace(/ · (part|parte) (I+)$/i, ' $2');
const nomeCurto = nm => nm.replace('QR Code Exercises', 'QR Code Ex.').replace('Prepare Speech For Your Oral Presentation', 'Prepare your oral presentation speech');
const destaque = i => i.code === 'ex' || i.code === 'xp' || /^(Exploration|Explanación|Explanation)/.test(i.nm);
const romano = n => ['', 'I', 'II', 'III', 'IV'][n] || n;

function gerar(slug) {
  const L = LIVROS[slug], P = plano(slug), T = TX[P.idioma === 'es' ? 'es' : 'en'], PV = plannerV2();
  const acento = P.acento || '#d2e809';
  const acentoTxt = /^#d2e8/i.test(acento) ? '#3f4703' : '#3d2f00';
  const det = P.corTab || '#912c99';
  const [nomeLivro, numLivro] = (() => { const m = String(P.book).match(/^(.*?)\s+(\d+)$/); return m ? [m[1], m[2]] : [P.book, ''] })();
  const capaLivro = capa(L.capa === undefined ? slug : L.capa);
  const prox = L.prox ? { nome: plano(L.prox).book, capa: capa(L.prox) } : null;

  const etapas = P.etapas.map(e => ({
    ...e, t: tipo(e.id),
    aulas: e.aulas.map(a => ({ ...a, itens: a.itens.filter(i => i.code !== 'pc') })),
    extras: ((PV.keepStudying(P, e.id, {}) || {}).sugeridos || []).map(x => ({ tool: x.tool, nm: x.nm || x.rot || x.titulo })),
  }));
  /* a Reseña/Book Review: na prova de cada metade (TEST1/TEST2; no In Focus, PT2/PT4) */
  const provas = etapas.filter(e => e.t === 'test').length ? etapas.filter(e => e.t === 'test') : etapas.filter(e => e.id === 'PT2' || e.id === 'PT4');
  const reseña = {}; provas.forEach((e, k) => { reseña[e.id] = T.review + ' · ' + T.parte + ' ' + romano(k + 1); });

  const item = i => '<li class="it' + (destaque(i) ? ' xp' : '') + '">' + mark(i.marca) + '<span class="nm">' + esc(nomeCurto(i.nm)) + '</span>' + (i.pg ? '<span class="pg">' + esc(i.pg) + '</span>' : '') + '</li>';
  const numEtapa = e => (e.id.match(/\d+$/) || [''])[0];

  function bloco(e, n) {
    const t = e.t, unica = e.aulas.length === 1 && t !== 'intro', larga = e.aulas.length >= 4;
    const marco = t === 'lic' ? '<b>' + numEtapa(e) + '</b>' : ico(ICO_TIPO[t], 'ic');
    const rotulo = t === 'intro' ? T.startHere : t === 'chp' ? T.camp + ' · ' + e.rot : t === 'test' ? T.summit + ' · ' + e.rot : e.rot;
    const titulo = e.tema && e.tema !== e.rot ? e.tema : '';
    const learn = t === 'lic' || t === 'intro' ? (e.conteudo && e.conteudo.gramatica || []).join(' · ') : '';
    const lado = n % 2 ? 'dir' : 'esq';
    const aulas = e.aulas.map((a, k) => {
      let itens = a.itens.map(item).join('');
      if (t === 'lic' && /check|verif/i.test(a.papel || '')) itens += '<li class="it xp chk"><i class="mk prof"></i><span class="nm">' + T.check + ' L' + numEtapa(e) + '</span></li>';
      const nome = papelCurto(a.papel);
      if (unica) return '<div class="aula"><div class="ah"><span class="pn">' + esc(rotulo) + '</span>' + ico(t === 'lic' ? 'book' : ICO_TIPO[t], 'ic') + '<b>' + esc(titulo || nome) + '</b>' + (learn ? '<span class="learn">' + esc(learn) + '</span>' : '') + '</div><ul class="grade">' + itens + '</ul></div>';
      return (k ? '<div class="seta">' + ico('arrow', 'ic') + '</div>' : '') +
        '<div class="aula"' + (larga ? ' style="flex-grow:' + Math.min(1.7, Math.max(0.75, Math.max(...a.itens.map(i => nomeCurto(i.nm).length + (i.pg ? 6 : 0)), 12) / 20)).toFixed(2) + '"' : '') + '><div class="ah"><span class="pn">' + T.aula + ' ' + a.n + '</span>' + (nome ? ico(ICO_PAPEL(nome), 'ic') + '<b>' + esc(nome) + '</b>' : '') + '</div>' +
        '<ul' + (t === 'intro' && a.itens.length > 3 ? ' class="duas"' : '') + '>' + itens + '</ul></div>';
    }).join('');
    const lado2 = reseña[e.id]
      ? '<div class="lado br"><div class="lh">' + ico('book', 'ic') + T.stage + '</div><ul><li class="it">' + mark('prof') + '<span class="nm">' + reseña[e.id] + '</span></li></ul><div class="titulo-livro">' + T.titulo + '<i></i></div></div>'
      : larga ? '' : e.extras.length ? '<div class="lado"><div class="lh">' + T.quests + '</div><ul>' + e.extras.map(x => '<li class="it x"><i class="mk portal"></i>' + ico(extraIco(x.tool), 'ic xi') + '<span class="nm">' + esc(x.nm) + '</span></li>').join('') + '</ul></div>' : '';
    const faixa = larga && e.extras.length ? '<div class="faixa-x"><span class="lh">' + T.quests + '</span>' + e.extras.map(x => '<span class="it x"><i class="mk portal"></i>' + ico(extraIco(x.tool), 'ic xi') + '<span class="nm">' + esc(x.nm) + '</span></span>').join('') + '</div>' : '';
    return '<section class="bloco ' + t + ' ' + lado + ' n' + e.aulas.length + (unica ? ' unica' : '') + '" style="--c:' + (t === 'lic' ? 'var(--det)' : COR_TIPO[t]) + '">' +
      '<div class="trilho"><svg class="estrada" viewBox="0 0 20 100" preserveAspectRatio="none"><path d="M10 0 C ' + (lado === 'dir' ? '18' : '2') + ' 30, ' + (lado === 'dir' ? '18' : '2') + ' 70, 10 100" vector-effect="non-scaling-stroke"/></svg><div class="marco">' + marco + '</div></div>' +
      '<div class="card">' + (unica ? '' : '<div class="topo"><span class="rot">' + esc(rotulo) + '</span>' + (titulo ? '<h3>' + esc(titulo) + '</h3>' : '') + (learn ? '<span class="learn">' + ico('explore', 'ic') + esc(learn) + '</span>' : '') + '</div>') +
      '<div class="corpo"><div class="aulas">' + aulas + '</div>' + lado2 + '</div>' + faixa + '</div></section>';
  }

  /* a barra de progresso: uma parada por etapa, e o próximo livro no fim */
  const rotBarra = e => e.t === 'intro' ? T.start : e.t === 'lic' ? '' : e.t === 'fb' ? 'FB ' + numEtapa(e) : e.t === 'pt' ? 'PT ' + numEtapa(e) : e.rot.replace(/\s+\d+$/, '').replace(/^Checkpoint$/, 'Check-point').replace(/^Consolidación$/, 'Consoli-dación') + (e.t === 'test' ? ' ' + numEtapa(e) : '');
  const noBarra = e => e.t === 'lic' ? numEtapa(e) : ico(ICO_TIPO[e.t], 'ic');
  const fimBarra = prox ? '<li class="prox"><i>' + (prox.capa ? '<img src="' + prox.capa + '">' : ico('arrow', 'ic')) + '</i><span>' + esc(prox.nome) + '</span></li>'
    : '<li class="prox"><i>' + ico('trophy', 'ic') + '</i><span>' + T.feito + '</span></li>';
  const progresso = '<div class="progresso' + (etapas.length > 20 ? ' denso' : '') + '"><div class="pt">' + T.prog + '<span>' + T.progSub + '</span></div><ol>' +
    etapas.map(e => '<li class="' + e.t + '"><i>' + noBarra(e) + '</i><span>' + esc(rotBarra(e)) + '</span></li>').join('') + fimBarra + '</ol></div>';

  const cab = '<header class="cab">' +
    '<div class="titulo">' + (capaLivro ? '<img class="capa" src="' + capaLivro + '">' : '') + '<div class="livro">' + esc(nomeLivro) + (numLivro ? '<b>' + numLivro + '</b>' : '') + '</div></div>' +
    '<div class="campos"><label class="w2">' + T.name + '<i></i></label><label>' + T.raf + '<i></i></label><label class="w2">' + T.phone + '<i></i></label><label>' + T.birthday + '<i></i></label><label class="w2">' + T.began + '<i></i></label></div>' +
    '<div class="qr">' + QR + '<span>' + T.portal + '</span></div>' +
    '<img class="balao" src="' + BALAO + '"></header>' +
    '<div class="faixa-info"><div class="legenda"><span><i class="mk voce"></i>' + T.voce + '</span><span><i class="mk prof"></i>' + T.prof + '</span><span><i class="mk portal"></i>' + T.plat + '</span><span><i class="mk tarefa"></i>' + T.tarefa + '</span></div>' +
    '<div class="nota' + (T === TX.es ? ' longa' : '') + '">' + ico('flag', 'ic') + '<span>' + T.nota + '</span></div></div>' + progresso;

  const chegada = '<footer class="chegada"><div class="bandeira">' + ico('flag', 'ic') + '</div>' +
    '<div class="txt"><b>' + T.fim + '</b><span>' + esc(T.fimTxt(P.book)) + '</span></div>' +
    (prox ? '<div class="prox"><span>' + T.prox + '</span>' + (prox.capa ? '<img src="' + prox.capa + '">' : '') + '<b>' + esc(prox.nome) + '</b></div>'
      : '<div class="prox"><span>' + T.feito + '</span>' + (capaLivro ? '<img src="' + capaLivro + '">' : '') + '<b>' + esc(P.book) + '</b></div>') + '</footer>';

  /* onde vira a página, de preferência: depois da 1ª prova; senão, no meio. O imprimir.js confere e ajusta. */
  const iProva = etapas.findIndex(e => e.id === 'TEST1' || e.id === 'PT2');
  const corte = iProva >= 0 ? iProva + 1 : Math.ceil(etapas.length / 2);
  const blocos = etapas.map((e, n) => bloco(e, n)).join('');
  const html = '<!DOCTYPE html><html lang="' + (P.idioma || 'en') + '"><head><meta charset="utf-8"><title>Planner ' + esc(P.book) + '</title>' +
    '<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&family=Poppins:wght@600;700;800&display=block" rel="stylesheet">' +
    '<style>:root{--det:' + det + ';--acento:' + acento + ';--acento-txt:' + acentoTxt + '}' + CSS + EXTRA_CSS + '</style></head><body data-corte="' + corte + '">' +
    '<div class="page A">' + cab + '<main class="rota">' + blocos + '</main></div>' +
    '<div class="page A verso"><main class="rota"></main>' + chegada + '</div>' +
    '<script>' + PAGINAR + '</script></body></html>';
  fs.mkdirSync(path.join(__dirname, 'html'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, 'html', slug + '.html'), html);
  return { slug, livro: P.book, arq: L.arq, etapas: etapas.length };
}

/* ajustes para livros com 4 ou 5 aulas por lição, e para a barra com muitas paradas */
const EXTRA_CSS = `
  .A .bloco.n4 .it, .A .bloco.n5 .it { font-size: 7.4pt; align-items: flex-start; }
  .A .bloco.n4 .it .nm, .A .bloco.n5 .it .nm { white-space: normal; }
  .A .bloco.n4 .it .mk, .A .bloco.n5 .it .mk { margin-top: 0.2mm; }
  .A .bloco.n4 .it .pg, .A .bloco.n5 .it .pg { font-size: 6.4pt; padding-top: 0.4mm; }
  .A .bloco.n5 .seta, .A .bloco.n4 .seta { flex-basis: 1.6mm; }
  .A .bloco.n5 .seta .ic, .A .bloco.n4 .seta .ic { display: none; }
  .A .bloco.n5 .ah .pn, .A .bloco.n4 .ah .pn { display: none; }
  .A .bloco.n5 .lado, .A .bloco.n4 .lado { flex-basis: 31mm; width: 31mm; }
  .A .bloco.n5 .ah .pn:only-child { display: inline; color: #fff; font-size: 7pt; }
  .A .ah .pn:only-child { color: #fff; font-size: 7.4pt; }
  .A .progresso.denso li { width: auto; flex: 1 1 0; }
  .A .progresso.denso li i { width: 4.6mm; height: 4.6mm; font-size: 6pt; }
  .A .progresso.denso ol::before { top: 2.2mm; }
  .A .progresso.denso li span { font-size: 5pt; }
  .A .progresso.denso li.prox i { width: 6mm; height: 6mm; }
  .A .verso .rota:empty { display: none; }
  .mk.tarefa::before { background: #912c99; }
  /* uma aula só: sem a linha de título, tudo na faixa azul */
  .A .bloco.unica .card { padding-top: 1.2mm; }
  .A .bloco.unica .ah .pn { color: #cdd6f4; font-size: 6.6pt; }
  .A .bloco.unica .ah .learn { margin-left: auto; font-size: 6.8pt; font-weight: 700; color: #cdd6f4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
  .A ul.grade { display: grid; grid-template-columns: repeat(auto-fit, minmax(46mm, 1fr)); column-gap: 5mm; row-gap: 0.35mm; }
  .A ul.grade .it .pg { font-size: 6.6pt; }
  .A .bloco.unica .marco { margin-top: 0.4mm; }
  /* 4 ou 5 aulas: os extras numa faixa embaixo e o número da página embaixo do nome */
  .A .bloco.n4 .it, .A .bloco.n5 .it { flex-wrap: wrap; }
  .A .bloco.n4 .aula .it .pg, .A .bloco.n5 .aula .it .pg { margin-left: auto; padding-left: 1mm; padding-top: 0.3mm; line-height: 1; }
  .A ul.grade .it { flex-wrap: wrap; }
  .A ul.grade .it .nm { white-space: nowrap; flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  .A ul.grade .it .pg { margin-left: auto; }
  .A .aula .it .nm { white-space: normal; flex: 1 1 0; min-width: 0; }
  .A .aula .it .pg { flex: none; }
  .A .aula .it.xp .nm, .A .aula .it.chk .nm { flex: 0 1 auto; }
  .A .ah { flex-wrap: nowrap; min-width: 0; }
  .A .ah .pn { white-space: nowrap; }
  .A .ah b { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
  .A .nota { display: block; text-align: right; flex: 0 0 auto; }
  .A .nota.longa { white-space: normal; flex: 0 1 auto; min-width: 0; }
  .A .nota .ic { display: inline-block; vertical-align: -0.6mm; margin-right: 1mm; }
  .A .chegada.mini { padding: 2.6mm 5mm 2.4mm; gap: 4mm; border-radius: 4mm; }
  .A .chegada.mini .bandeira { width: 11mm; height: 11mm; } .A .chegada.mini .bandeira .ic { width: 6mm; height: 6mm; }
  .A .chegada.mini .txt b { font-size: 16pt; } .A .chegada.mini .txt span { font-size: 8.4pt; }
  .A .chegada.mini .prox { flex-direction: row; gap: 2mm; } .A .chegada.mini .prox img { width: 13mm; height: 13mm; box-shadow: 0 0 0 0.8mm var(--acento); }
  .A .bloco.n4 .aula .it .nm, .A .bloco.n5 .aula .it .nm { flex: 1 1 0; min-width: 0; }
  .A .bloco.n4 .aula .it, .A .bloco.n5 .aula .it { flex-wrap: nowrap; }
  .A .bloco.n4 .aula .it .pg, .A .bloco.n5 .aula .it .pg { flex: none; }
  .A .faixa-x { display: flex; align-items: center; flex-wrap: wrap; gap: 1mm 4mm; background: #e6f3ec; border: 0.35mm solid #bfe0cc; border-radius: 2.4mm; padding: 0.8mm 2mm; }
  .A .faixa-x .lh { margin: 0; }
  .A .faixa-x .it { min-height: 0; }
`;

/* a paginação acontece no navegador, medindo: põe tudo na frente e leva para o verso o que não cabe,
   começando pelo corte preferido; se ainda sobrar, reduz um pouco tudo (zoom) até caber */
const PAGINAR = `
window.paginar = function () {
  const [f, v] = document.querySelectorAll('.page');
  const rf = f.querySelector('.rota'), rv = v.querySelector('.rota');
  const blocos = [...rf.children];
  const corte = +document.body.dataset.corte;
  const cabe = r => !r.lastElementChild || r.lastElementChild.getBoundingClientRect().bottom <= r.getBoundingClientRect().bottom + 1;
  function monta(k, z) {
    blocos.forEach((b, i) => (i < k ? rf : rv).appendChild(b));
    [rf, rv].forEach(r => { r.style.zoom = z; [...r.children].forEach((b, i) => b.classList.toggle('dir', i % 2 === 1)); });
  }
  const fim = v.querySelector('.chegada');
  monta(blocos.length, 1); f.appendChild(fim);
  for (let z = 1; z >= 0.94; z = +(z - 0.02).toFixed(2)) { monta(blocos.length, z); if (cabe(rf) && fim.getBoundingClientRect().bottom <= f.getBoundingClientRect().bottom - 18) { v.remove(); return { corte: blocos.length, zoom: z, paginas: 1 }; } }
  v.appendChild(fim);
  const ordem = [corte]; for (let d = 1; d <= 2; d++) ordem.push(corte - d, corte + d);
  /* escolhe a melhor montagem: letra maior primeiro, depois a chegada grande e o corte preferido */
  let melhor = null;
  for (let z = 1; z >= 0.8; z = +(z - 0.02).toFixed(2)) {
    for (const mini of [false, true]) {
      fim.classList.toggle('mini', mini);
      for (const k of ordem) {
        if (k < 1 || k >= blocos.length) continue;
        const custo = (1 - z) * 200 + (mini ? 5 : 0) + Math.abs(k - corte) * 6;
        if (melhor && custo >= melhor.custo) continue;
        monta(k, z);
        if (cabe(rf) && cabe(rv)) melhor = { corte: k, zoom: z, mini, custo };
      }
    }
  }
  if (melhor) { fim.classList.toggle('mini', melhor.mini); monta(melhor.corte, melhor.zoom); return melhor; }
  monta(corte, 0.8);
  return { corte, zoom: 0.8, estoura: true };
};`;

if (require.main === module) {
  const lista = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(LIVROS);
  for (const s of lista) console.log(JSON.stringify(gerar(s)));
}
module.exports = { gerar, LIVROS };

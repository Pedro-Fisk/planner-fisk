/* gerado a partir de propostas/a2.js (versão A aprovada em 16/12/2026) */
const ICO = {
  explore: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>',
  practice: '<path d="M4 20l4-1 11-11-3-3L5 16l-1 4z"/><path d="M14 6l3 3"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16.5 9.5"/>',
  intro: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  camp: '<path d="M3 20h18"/><path d="M12 4 4 20"/><path d="M12 4l8 16"/><path d="M12 13l-3 7"/><path d="M12 13l3 7"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4z"/><path d="M8 6H5a3 3 0 0 0 3 4"/><path d="M16 6h3a3 3 0 0 1-3 4"/><path d="M12 13v4"/><path d="M8.5 20h7"/><path d="M10 17h4v3h-4z"/>',
  movie: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M3 7l3-4h3l-3 4M9 7l3-4h3l-3 4M15 7l3-4h3l-3 4"/>',
  listening: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
  song: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  reading: '<path d="M3 5h6a3 3 0 0 1 3 3v12a2.5 2.5 0 0 0-2.5-2.5H3z"/><path d="M21 5h-6a3 3 0 0 0-3 3v12a2.5 2.5 0 0 1 2.5-2.5H21z"/>',
  writing: '<path d="M4 20h16"/><path d="M6 16l9.5-9.5 2.5 2.5L8.5 18.5H6z"/>',
  speaking: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>',
  mundo: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"/>',
  mini: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  qp: '<path d="M13 3 5 13h6l-1 8 8-10h-6z"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4h12v8H5"/><path d="M9 4v8M13 4v8M5 8h12"/>',
  arrow: '<path d="M5 12h13"/><path d="M13 6l6 6-6 6"/>',
  book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
};
const ico = (k, cls = 'ic') => '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICO[k] || ICO.qp) + '</svg>';
module.exports = { ICO, ico, CSS: `
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { font-family: 'Nunito', sans-serif; color: #1c3685; background: #eceef3; }
  .page { width: 210mm; height: 297mm; background: #fff; overflow: hidden; position: relative; margin: 0 auto 6mm; page-break-after: always; display: flex; flex-direction: column; }
  @media print { body { background: #fff; } .page { margin: 0; } }
  ul { list-style: none; }
  .ic { width: 1em; height: 1em; flex: 0 0 auto; }
  /* marcas */
  .mk { flex: 0 0 auto; display: inline-block; width: 3.3mm; height: 3.3mm; border-radius: 50%; border: 0.35mm solid #1c3685; background: #fff; }
  .mk.prof { border-color: #a9bb00; border-width: 0.45mm; }
  .mk.portal { border-radius: 0.8mm; }
  .mk.tarefa { border: 0; border-radius: 0; background: none; width: 3.6mm; height: 3.3mm; position: relative; }
  .mk.tarefa::before { content: ''; position: absolute; inset: 0; background: var(--det); clip-path: polygon(50% 0, 100% 100%, 0 100%); }
  .mk.tarefa::after { content: ''; position: absolute; inset: 0.55mm 0.65mm 0.38mm; background: #fff; clip-path: polygon(50% 0, 100% 100%, 0 100%); }
  .legenda { display: flex; justify-content: center; gap: 6mm; font-size: 7pt; font-weight: 800; color: #5a678c; }
  .legenda span { display: inline-flex; align-items: center; gap: 1.4mm; }
  /* campos */
  .campos { display: grid; grid-template-columns: 1fr 0.62fr; column-gap: 4mm; row-gap: 1.6mm; }
  .campos label { display: flex; align-items: flex-end; gap: 2mm; font-size: 6.6pt; font-weight: 900; letter-spacing: .08em; text-transform: uppercase; color: #5a678c; }
  .campos label i { flex: 1; border-bottom: 0.3mm solid #1c3685; height: 4.2mm; }
  .portal-nota { grid-column: 1 / -1; margin-top: 0.6mm; display: block; font-size: 6.8pt; font-weight: 700; color: #5a678c; font-style: italic; }
  .portal-nota .ic { color: var(--det); font-size: 8.5pt; vertical-align: -0.35em; margin-right: 1.2mm; }
  .portal-nota b { color: #1c3685; font-style: normal; }
  /* notas */
  table.provas { border-collapse: separate; border-spacing: 0; font-size: 6pt; }
  .provas th[colspan], .provas tr.sub th { text-align: center; }
  .provas th { font-family: 'Poppins'; font-weight: 700; font-size: 6.2pt; color: #1c3685; text-transform: uppercase; letter-spacing: .03em; padding: 0 0 0.6mm; }
  .provas th sup { font-size: 4.4pt; }
  .provas tr.sub th { font-family: 'Nunito'; font-size: 5.4pt; color: #8b95ae; padding-bottom: 0.4mm; }
  .provas td { width: 5.6mm; height: 3.5mm; border: 0.2mm solid #cfd6e6; border-width: 0 0 0.2mm 0.2mm; }
  .provas td.rot { width: auto; border: 0; padding-right: 2mm; text-align: right; font-weight: 900; font-size: 5.7pt; letter-spacing: .06em; text-transform: uppercase; color: #5a678c; }
  .provas tr td:nth-child(5) { border-left: 0.35mm solid #1c3685; }
  .provas tr.media td:not(.rot) { background: #f0f3d0; }
  .provas tr.media td.rot { color: #1c3685; }

  .A { padding: 7.5mm 8.5mm 7mm; gap: 2.4mm; }
  .mk { width: 3.7mm; height: 3.7mm; border-width: 0.4mm; }
  .mk.prof { border-width: 0.55mm; }
  .mk.tarefa { width: 4.1mm; height: 3.7mm; }
  .mk.tarefa::after { inset: 0.7mm 0.8mm 0.45mm; }
  /* cabeçalho fino */
  .A .cab { display: grid; grid-template-columns: auto 1fr auto auto; column-gap: 5mm; align-items: center; }
  .A .titulo { display: flex; align-items: center; gap: 2.8mm; }
  .A .capa { width: 16mm; height: 16mm; border-radius: 50%; display: block; }
  .A .livro { font-family: 'Poppins'; font-weight: 800; font-size: 22pt; line-height: 1; letter-spacing: -.01em; color: #1c3685; display: flex; align-items: center; gap: 2mm; }
  .A .livro b { flex: none; width: 9.5mm; height: 9.5mm; aspect-ratio: 1; border-radius: 50%; background: var(--acento); color: var(--acento-txt); display: grid; place-items: center; font-size: 14pt; line-height: 1; }
  .A .campos { display: grid; grid-template-columns: 1fr 0.7fr; column-gap: 4mm; row-gap: 1.2mm; align-self: center; }
  .A .campos label { font-size: 7.2pt; }
  .A .campos label i { height: 4.4mm; }
  .A .qr { display: flex; flex-direction: column; align-items: center; gap: 0.6mm; font-size: 6pt; font-weight: 900; letter-spacing: .08em; text-transform: uppercase; color: #4f5872; text-align: center; line-height: 1.1; }
  .A .qr svg { width: 13mm; height: 13mm; }
  .A .balao { width: 29mm; display: block; transform: rotate(-2deg); }
  .A .faixa-info { display: flex; align-items: center; justify-content: space-between; gap: 4mm; border-top: 0.3mm dashed #c9d1e4; padding-top: 1.8mm; }
  .A .legenda { justify-content: flex-start; gap: 3.6mm; font-size: 7.4pt; color: #3f4966; white-space: nowrap; }
  .A .nota { display: flex; align-items: center; gap: 1.3mm; font-size: 7.4pt; font-weight: 800; font-style: italic; color: #3f4966; white-space: nowrap; }
  .A .nota b { font-style: normal; color: #1c3685; }
  .A .nota .ic { color: var(--det); width: 3.6mm; height: 3.6mm; }
  /* a barra de progresso (a da versão B) */
  .A .progresso { background: #1c3685; color: #fff; border-radius: 3.5mm; padding: 2mm 4mm 2mm; display: grid; grid-template-columns: 27mm 1fr; align-items: center; }
  .A .progresso .pt { font-family: 'Poppins'; font-weight: 700; font-size: 9.6pt; line-height: 1.1; }
  .A .progresso .pt span { display: block; font-family: 'Nunito'; font-weight: 700; font-size: 6.4pt; color: #c3cdee; margin-top: 0.5mm; }
  .A .progresso ol { list-style: none; display: flex; justify-content: space-between; position: relative; }
  .A .progresso ol::before { content: ''; position: absolute; left: 3mm; right: 3mm; top: 2.9mm; height: 0.5mm; background: #4c63b0; }
  .A .progresso li { position: relative; display: flex; flex-direction: column; align-items: center; gap: 0.6mm; width: 7.4mm; }
  .A .progresso li i { width: 6.2mm; height: 6.2mm; border-radius: 50%; background: #fff; color: #1c3685; display: grid; place-items: center; font-style: normal; font-family: 'Poppins'; font-weight: 700; font-size: 7.8pt; overflow: hidden; }
  .A .progresso li.intro i { color: #6a2bd9; } .A .progresso li.chp i { color: #119c9c; } .A .progresso li.test i { color: #1f8a4c; }
  .A .progresso li .ic { width: 3.8mm; height: 3.8mm; }
  .A .progresso li span { font-size: 5.6pt; font-weight: 800; color: #d3daf3; text-align: center; line-height: 1; white-space: nowrap; min-height: 2mm; }
  .A .progresso li.chp span { white-space: normal; width: 10mm; }
  .A .progresso li.prox i { width: 7.4mm; height: 7.4mm; margin-top: -0.6mm; box-shadow: 0 0 0 0.6mm var(--acento); }
  .A .progresso li.prox i img { width: 100%; height: 100%; object-fit: cover; }
  .A .progresso li.prox span { color: var(--acento); }
  /* a rota */
  .A .rota { flex: 1; display: flex; flex-direction: column; gap: 1.3mm; min-height: 0; }
  .A .bloco { flex: 1 1 auto; display: grid; grid-template-columns: 10.5mm 1fr; column-gap: 1.8mm; position: relative; }
  .A .trilho { position: relative; }
  .A .estrada { position: absolute; left: 0; top: -2mm; width: 100%; height: calc(100% + 3.5mm); overflow: visible; }
  .A .estrada path { fill: none; stroke: #cfd7ea; stroke-width: 2.3mm; stroke-linecap: round; }
  .A .bloco:first-child .estrada { top: 4mm; height: calc(100% - 2mm); }
  .A.verso .bloco:last-child .estrada { height: calc(100% + 6mm); }
  .A .marco { position: relative; z-index: 1; margin: 0.6mm auto 0; width: 9.6mm; height: 9.6mm; border-radius: 50%; background: var(--c); color: #fff; display: grid; place-items: center; box-shadow: 0 0 0 1mm #fff; font-family: 'Poppins'; font-weight: 800; font-size: 13pt; line-height: 1; }
  .A .marco .ic { width: 5.4mm; height: 5.4mm; }
  .A .card { border-radius: 3mm; border: 0.3mm solid #b8c5e2; padding: 1.1mm 1.6mm 1.4mm; display: flex; flex-direction: column; gap: 1mm; min-width: 0; background: #fff; }
  .A .topo { display: flex; align-items: baseline; gap: 2.2mm; min-width: 0; padding-left: 0.6mm; }
  .A .topo .rot { font-size: 7pt; font-weight: 900; letter-spacing: .09em; text-transform: uppercase; color: var(--c); white-space: nowrap; }
  .A .topo h3 { font-family: 'Poppins'; font-weight: 700; font-size: 10.5pt; line-height: 1.1; white-space: nowrap; color: #1c3685; }
  .A .topo .learn { margin-left: auto; display: inline-flex; align-items: center; gap: 1mm; font-size: 7.3pt; font-weight: 700; color: #4f5872; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
  .A .topo .learn .ic { color: #1c3685; }
  .A .corpo { display: flex; gap: 1.6mm; flex: 1; }
  .A .aulas { flex: 1; display: flex; align-items: stretch; min-width: 0; }
  /* cada aula numa caixa, com a faixa azul do planner original */
  .A .aula { flex: 1 1 0; min-width: 0; min-width: 0; border: 0.35mm solid #b8c5e2; border-radius: 2.4mm; overflow: hidden; background: #e9eef8; display: flex; flex-direction: column; }
  .A .ah { display: flex; align-items: center; gap: 1.2mm; background: #1c3685; color: #fff; padding: 0.7mm 2mm; }
  .A .ah .pn { font-size: 6pt; font-weight: 900; letter-spacing: .08em; text-transform: uppercase; color: #b9c6ec; }
  .A .ah b { font-family: 'Poppins'; font-weight: 700; font-size: 8.6pt; line-height: 1.1; }
  .A .ah .ic { width: 3.3mm; height: 3.3mm; color: var(--acento); }
  .A .aula ul { padding: 0.9mm 1.3mm 1.1mm; flex: 1; }
  .A .seta { flex: 0 0 2.8mm; display: flex; align-items: center; justify-content: center; color: #b8c5e2; }
  .A .seta .ic { width: 2.8mm; height: 2.8mm; }
  .A ul { display: flex; flex-direction: column; gap: 0.35mm; }
  .A ul.duas { display: grid; grid-template-columns: 1fr 1fr; column-gap: 5mm; }
  .A .it { display: flex; align-items: center; gap: 1.1mm; font-size: 8pt; font-weight: 800; line-height: 1.12; min-height: 3.85mm; color: #1c3685; }
  .A .it .nm { min-width: 0; white-space: nowrap; }
  .A .it .pg { margin-left: auto; padding-left: 1.4mm; font-size: 6.8pt; font-weight: 800; color: #3b4357; white-space: nowrap; }
  .A .it.xp .nm, .A .it.chk .nm { background: var(--acento); color: var(--acento-txt); border-radius: 1.6mm; padding: 0.2mm 1.4mm; }
  .A .it.chk .nm { font-weight: 900; letter-spacing: .03em; }
  .A .lado { flex: 0 0 35mm; width: 35mm; min-width: 0; overflow: hidden; border-radius: 2.4mm; background: #e6f3ec; border: 0.35mm solid #bfe0cc; padding: 1.1mm 2mm 1.3mm; }
  .A .lado.br { flex-basis: 54mm; }
  .A .lh { display: flex; align-items: center; gap: 1mm; font-family: 'Poppins'; font-size: 7.6pt; font-weight: 700; color: #1f7a55; margin-bottom: 0.8mm; }
  .A .lh .ic { width: 3.2mm; height: 3.2mm; }
  .A .it.x { font-size: 7.8pt; }
  .A .lado .it .nm { white-space: normal; }
  .A .lado { padding-left: 1.6mm; padding-right: 1.4mm; }
  .A .it .xi { color: #1f7a55; width: 3.4mm; height: 3.4mm; }
  .A .titulo-livro { display: flex; align-items: flex-end; gap: 1.4mm; font-size: 7.2pt; font-weight: 800; color: #4f5872; margin-top: 1.4mm; }
  .A .titulo-livro i { flex: 1; border-bottom: 0.25mm solid #8b97b8; height: 3.6mm; }
  /* a chegada do verso */
  .A .chegada { flex: 0 0 auto; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 5mm; background: #1c3685; color: #fff; border-radius: 5mm; padding: 5mm 6mm; position: relative; overflow: hidden; }
  .A .chegada::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 2.2mm; background: repeating-linear-gradient(90deg, #fff 0 2.2mm, #1c3685 2.2mm 4.4mm); opacity: .9; }
  .A .chegada::after { content: ''; position: absolute; left: 0; right: 0; top: 2.2mm; height: 2.2mm; background: repeating-linear-gradient(90deg, #1c3685 0 2.2mm, #fff 2.2mm 4.4mm); opacity: .9; }
  .A .bandeira { width: 17mm; height: 17mm; border-radius: 50%; background: var(--acento); color: var(--acento-txt); display: grid; place-items: center; margin-top: 2mm; }
  .A .bandeira .ic { width: 9mm; height: 9mm; }
  .A .chegada .txt { display: flex; flex-direction: column; gap: 1.2mm; margin-top: 2mm; }
  .A .chegada .txt b { font-family: 'Poppins'; font-weight: 800; font-size: 22pt; line-height: 1; }
  .A .chegada .txt span { font-size: 9.6pt; font-weight: 700; color: #d3daf3; }
  .A .chegada .prox { display: flex; flex-direction: column; align-items: center; gap: 1.2mm; margin-top: 2mm; }
  .A .chegada .prox span { font-size: 7pt; font-weight: 900; letter-spacing: .1em; text-transform: uppercase; color: var(--acento); }
  .A .chegada .prox img { width: 24mm; height: 24mm; border-radius: 50%; box-shadow: 0 0 0 1.2mm var(--acento); }
  .A .chegada .prox b { font-family: 'Poppins'; font-weight: 700; font-size: 10pt; }
` };

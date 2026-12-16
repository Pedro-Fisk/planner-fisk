/* imprime os planners neutros: gera o HTML, pagina medindo no navegador, confere e salva o PDF.
   NODE_PATH=.../node_modules node imprimir.js [slug ...] */
const puppeteer = require('puppeteer-core'); const path = require('path'); const fs = require('fs');
const { gerar, LIVROS } = require('./gerar.js');
(async () => {
  const lista = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(LIVROS);
  fs.mkdirSync(path.join(__dirname, 'pdf'), { recursive: true });
  const b = await puppeteer.launch({ executablePath: '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', headless: 'new' });
  for (const slug of lista) {
    const g = gerar(slug);
    const p = await b.newPage();
    await p.setViewport({ width: 900, height: 1300 });
    await p.goto('file://' + path.join(__dirname, 'html', slug + '.html'), { waitUntil: 'networkidle0', timeout: 90000 });
    await p.evaluateHandle('document.fonts.ready');
    const pag = await p.evaluate(() => window.paginar());
    const conf = await p.evaluate(() => {
      const out = { fonte: document.fonts.check('700 10pt Poppins'), apertados: [], vazio: [] };
      document.querySelectorAll('.it').forEach(it => {
        const nm = it.querySelector('.nm'), pg = it.querySelector('.pg'), box = it.closest('.aula,.lado');
        if (!nm || !box) return;
        const n = nm.getBoundingClientRect(), bx = box.getBoundingClientRect();
        if (n.right > bx.right - 1 || (pg && pg.getBoundingClientRect().left < n.right + 1 && pg.getBoundingClientRect().top < n.bottom - 2)) out.apertados.push(it.textContent);
      });
      document.querySelectorAll('.topo').forEach(t => { if (t.scrollWidth > t.clientWidth + 1) out.apertados.push('TOPO ' + t.textContent.slice(0, 40)); });
      const ol = document.querySelector('.progresso ol'); if (ol.scrollWidth > ol.clientWidth + 1) out.apertados.push('BARRA');
      document.querySelectorAll('.rota').forEach((r, i) => out.vazio.push(Math.round(r.clientHeight - [...r.children].reduce((s, c) => s + c.getBoundingClientRect().height, 0))));
      return out;
    });
    const arq = path.join(__dirname, 'pdf', 'Planner-' + g.arq + '.pdf');
    await p.pdf({ path: arq, format: 'A4', printBackground: true, preferCSSPageSize: true });
    console.log(slug.padEnd(16), JSON.stringify({ ...pag, ...conf, apertados: conf.apertados.slice(0, 6), nApertados: conf.apertados.length }));
    await p.close();
  }
  b.close().catch(() => {}); setTimeout(() => process.exit(0), 300);
})().catch(e => { console.error('ERRO', e.stack); process.exit(1); });

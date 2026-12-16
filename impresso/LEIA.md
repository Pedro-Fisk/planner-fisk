# Planner impresso (sem datas)

Os PDFs desta pasta são o planner que o aluno recebe impresso a partir de 20/01/2027.
Não têm nenhum espaço de data: as datas das aulas ficam só no planner do Student Portal.
O visual é a versão A ("A jornada") aprovada pelo Pedro em 16/12/2026.

Os itens, as páginas do livro e os extras sugeridos vêm do planner online do Portal
(`assets/plano-*.v2.js` e `assets/planner-v2.js` do origin/main do portal-aluno-fisk).
Mudou o plano de um livro no Portal? Gere de novo:

    cd impresso/gerador
    node gerar.js                # só o HTML
    NODE_PATH=<puppeteer-core> node imprimir.js [slug ...]   # pagina, confere e salva o PDF em gerador/pdf

O `imprimir.js` usa o Microsoft Edge. Ele escolhe sozinho onde virar a página e,
se o livro for denso, reduz um pouco a letra (Fluency e Inmediato 3 ficam em 80 a 82%).
Copie os PDFs de `gerador/pdf` para esta pasta.

Os `modelos-v3/` são outra coisa: o PDF da noite escreve as datas por coordenada em cima deles.
Não mexer neles.

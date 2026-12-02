# ETAL 2026

Site do VIII Encontro de Tecnologia do Alto Oeste Potiguar (IFRN Campus Pau dos Ferros), em [etal.nadic.com.br](https://etal.nadic.com.br).

## Rodar

```bash
npm install
npm run dev          # desenvolvimento em http://localhost:3000
npm run build        # build de produção
npm start            # serve o build
```

## Google Analytics

Com `NEXT_PUBLIC_GA_ID` (o ID de medição `G-...` do GA4) nas variáveis do projeto na Vercel, o site carrega o Analytics e conta, além das visitas, os cliques em "Inscrever-se" das competições (evento `inscricao_clique`, com a competição e o lugar do botão). Sem a variável, nada é carregado.

## Onde mudar o conteúdo

Todo o conteúdo fica em `src/data/site.ts`: tema, datas, estado das inscrições, programação, palestras, minicursos, e-sports e edições anteriores. Os componentes só leem esse arquivo.

- **Inscrições:** `registration` aceita `{ status: 'soon' }`, `{ status: 'open', url }` ou `{ status: 'closed' }`. Os botões e textos do site mudam sozinhos.
- **Palestrantes:** `speakers` lista os participantes em ordem de apresentação. O primeiro recebe a foto principal do card. Use `{ kind: 'announced', name, photo, role? }` para nomes confirmados ou `{ kind: 'tba', note }` para nomes a confirmar.
- Itens com `placeholder: true` são dados de exemplo e precisam ser trocados antes de publicar.

## Design

`DESIGN.md` descreve o conceito (o painel de LED feito do grid do IF), a paleta, a tipografia (Doto e Mona Sans) e as regras de movimento.

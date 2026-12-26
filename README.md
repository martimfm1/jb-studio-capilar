# JB Studio Capilar

Website em Next.js para as lojas de Alcabideche e Sintra. O objectivo principal é encaminhar cada visitante para a página Fresha da loja seleccionada.

## Desenvolvimento

Requisitos: Node.js 20.9+ e pnpm.

```bash
pnpm install
pnpm dev
```

Verificações locais:

```bash
pnpm typecheck
pnpm build
```

## Conteúdo e comportamento

- O selector Alcabideche / Sintra fica no cabeçalho fixo e controla o preçário, horários, morada, mapa e todos os CTAs Fresha.
- Em telemóvel existe uma acção de marcação fixa no fundo do ecrã.
- O mapa é carregado a partir da morada da loja seleccionada.
- O schema.org inclui dados locais separados para as duas lojas.
- As fotografias em falta são assinaladas no próprio site; não são substituídas por imagens fictícias.

## Fotografias e logótipo

Consultar [public/images/README.md](public/images/README.md) para os nomes exactos dos ficheiros. O logótipo deve ser colocado tal como foi fornecido, sem redesenho.

## Pontos que precisam de confirmação

- Nome do primeiro serviço apresentado no preçário de Sintra (actualmente `[confirmar nome]`).
- Ficheiros originais do logótipo e fotografias, ainda não disponíveis neste repositório/conversa.
- URL pública final do website, para configurar canonical, sitemap e partilha social com domínio definitivo.

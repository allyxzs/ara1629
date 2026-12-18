<p align="center"><img src="assets/demo.gif" alt="ARA 1629 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1629 logo" width="120"></p>

# ARA 1629 — Rastreador de Crescimento de Plantas

**Altura, luz e água — mudas medidas na régua.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1629/actions/workflows/ci.yml/badge.svg)

## O que faz

ARA 1629 acompanha experimentos de crescimento de plantas: altura, horas de luz por dia, água e dias, taxa de crescimento em cm por dia, notas de luz adequada e classes de ritmo por muda.

- seedling growth ruler — dark premium dashboard, glass cards, neon accent #34d399
- Inputs: Altura, Luz por dia, Água, Dias
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interface

![ARA 1629](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1629 demo
./bin/ara1629 growth exemplo/exemplo.json
./bin/ara1629 grafico assets/grafico.svg
./bin/ara1629 serve   # http://127.0.0.1:16290
make check
```

## Demo determinística

```text
ARA 1629 — Rastreador de Crescimento de Plantas (demo, 2026-12-18)
- Basil                   1.29 cm/d  lento
- Tomato                  1.52 cm/d  constante
- Lettuce                 1.20 cm/d  lento
- Sunflower               2.50 cm/d  vigoroso
- Mint                    1.25 cm/d  lento
5 registros · média 1.55 · maior Sunflower · menor Lettuce
```

## Exemplo de entrada

[`exemplo/exemplo.json`](exemplo/exemplo.json) — Dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1629","porta":16290}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/growth` | analyze `{"items":[...]}` |

## Testes

```bash
make check
```

## Privacidade

Roda só em 127.0.0.1; seus dados nunca saem desta máquina. Sem telemetria, sem CDN, sem contas.

## Limites honestos

Caderno de jardim — o crescimento varia com espécie e condições; não substitui orientação agronômica.

MIT · Copyright (c) 2026 allyxzs

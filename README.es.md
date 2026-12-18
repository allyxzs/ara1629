<p align="center"><img src="assets/demo.gif" alt="ARA 1629 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1629 logo" width="120"></p>

# ARA 1629 — Rastreador de Crecimiento de Plantas

**Altura, luz y agua — plántulas medidas con la regla.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1629/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1629 sigue experimentos de crecimiento de plantas: altura, horas de luz al día, agua y días, tasa de crecimiento en cm por día, notas de luz adecuada y clases de ritmo por plántula.

- seedling growth ruler — dark premium dashboard, glass cards, neon accent #34d399
- Inputs: Altura, Luz al día, Agua, Días
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interfaz

![ARA 1629](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1629 demo
./bin/ara1629 growth exemplo/exemplo.json
./bin/ara1629 grafico assets/grafico.svg
./bin/ara1629 serve   # http://127.0.0.1:16290
make check
```

## Demo determinista

```text
ARA 1629 — Rastreador de Crecimiento de Plantas (demo, 2026-12-18)
- Basil                   1.29 cm/d  lento
- Tomato                  1.52 cm/d  constante
- Lettuce                 1.20 cm/d  lento
- Sunflower               2.50 cm/d  vigoroso
- Mint                    1.25 cm/d  lento
5 registros · promedio 1.55 · mayor Sunflower · menor Lettuce
```

## Ejemplo de entrada

[`exemplo/exemplo.json`](exemplo/exemplo.json) — Datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1629","porta":16290}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/growth` | analyze `{"items":[...]}` |

## Pruebas

```bash
make check
```

## Privacidad

Se ejecuta solo en 127.0.0.1; tus datos nunca salen de esta máquina. Sin telemetría, sin CDN, sin cuentas.

## Límites honestos

Cuaderno de jardín — el crecimiento varía según especie y condiciones; no sustituye el asesoramiento agronómico.

MIT · Copyright (c) 2026 allyxzs

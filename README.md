[Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# ARA 1039 — Solar Energy Lab

![logo](assets/logo.svg)

> Tilt, heat and light: simulate the cell before the roof.

## What it does

A photovoltaic bench simulator: tilt angle, cell temperature, irradiance and system size drive a simplified I–V curve, Voc/Isc/Vmp/Imp, fill factor, estimated power and a rough daily yield.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Deterministic demo

```console
$ ./bin/ara1039 demo
{
  "agent": "ara1039",
  "reference_date": "2026-12-17",
  "input": {
    "angle_deg": 20,
    "temperature_c": 35,
    "irradiance_wm2": 800,
    "kwp": 5
  },
  "result": {
    "angle_factor": 1,
    "temperature_factor": 0.96,
    "estimated_power_kw": 3.84,
    "daily_kwh_estimate": 19.2,
    "voc_v": 380.24,
    "isc_a": 13.387,
    "vmp_v": 311.8,
    "imp_a": 12.316,
    "fill_factor": 0.754,
    "curve": [
      [
        0,
        13.387
      ],
      [
        19.01,
        13.387
      ],
      [
        38.02,
        13.387
      ],
      [
        57.04,
        13.387
      ],
      [
        76.05,
        13.387
      ],
      [
        95.06,
        13.386
      ],
      [
        114.07,
        13.386
      ],
      [
        133.08,
        13.384
      ],
      [
        152.1,
        13.378
      ],
      [
        171.11,
        13.364
      ],
      [
        190.12,
        13.334
      ],
      [
        209.13,
        13.275
      ],
      [
        228.14,
        13.162
      ],
      [
        247.16,
        12.96
      ],
      [
        266.17,
        12.615
      ],
      [
        285.18,
        12.046
      ],
      [
        304.19,
        11.141
      ],
      [
        323.2,
        9.739
      ],
      [
        342.22,
        7.624
      ],
      [
        361.23,
        4.506
      ],
      [
        380.24,
        0
      ]
    ]
  }
}
```

## {
  "angle_deg": 20,
  "temperature_c": 35,
  "irradiance_wm2": 800,
  "kwp": 5
}

`exemplo/exemplo.json`:

```json
{
  "angle_deg": 20,
  "temperature_c": 35,
  "irradiance_wm2": 800,
  "kwp": 5
}
```

```console
$ ./bin/ara1039 simulate exemplo/exemplo.json
```

## Run it

Local and private: the server binds only to `127.0.0.1:10390`, standard library only, zero dependencies, no network calls, no telemetry. The web UI is fully trilingual (English by default, Português and Español in the selector, preference saved in localStorage).

```console
$ make demo
$ make serve   # http://127.0.0.1:10390
$ ./bin/ara1039 --version
$ ./bin/ara1039 grafico assets/grafico.svg
```

## API

`GET /api/health` → `{"ok":true,"agente":"ara1039","porta":10390}` · `GET /api/demo` · `POST /api/simulate` with the example JSON below.

## Tests

`make check` runs the test suite (including trilingual dictionary/README checks), verifies `assets/grafico.svg` byte-for-byte against the `grafico` command, and runs the demo and the main command on the example.

```console
$ make check
```

## Privacy

Everything runs on your machine. Inputs are processed locally and never sent anywhere.

## Simplified educational model (single-diode shape approximated, fixed coefficients). Real modules follow the manufacturer's datasheet and field conditions; this is not a design tool.

Simplified educational model (single-diode shape approximated, fixed coefficients). Real modules follow the manufacturer's datasheet and field conditions; this is not a design tool.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).

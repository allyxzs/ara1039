[English](README.md) · [Português](README.pt-BR.md)

![demo](assets/demo.gif)

# ARA 1039 — Laboratorio de Energía Solar

![logo](assets/logo.svg)

> Ángulo, calor y luz: simula la célula antes del techo.

## Qué hace

Un simulador de banco fotovoltaico: el ángulo de inclinación, la temperatura de la célula, la irradiancia y el tamaño del sistema generan una curva I–V simplificada, Voc/Isc/Vmp/Imp, factor de forma, potencia estimada y producción diaria aproximada.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demostración determinista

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

## Cómo ejecutarlo

Local y privado: el servidor escucha solo en `127.0.0.1:10390`, solo biblioteca estándar, cero dependencias, sin llamadas de red, sin telemetría. La interfaz web es totalmente trilingüe (inglés por defecto, portugués y español en el selector, preferencia guardada en localStorage).

```console
$ make demo
$ make serve   # http://127.0.0.1:10390
$ ./bin/ara1039 --version
$ ./bin/ara1039 grafico assets/grafico.svg
```

## API

`GET /api/health` → `{"ok":true,"agente":"ara1039","porta":10390}` · `GET /api/demo` · `POST /api/simulate` con el JSON de ejemplo siguiente.

## Pruebas

`make check` ejecuta la suite de pruebas (incluida la verificación trilingüe de diccionarios/README), comprueba `assets/grafico.svg` byte a byte contra el comando `grafico` y ejecuta la demo y el comando principal con el ejemplo.

```console
$ make check
```

## Privacidad

Todo se ejecuta en tu máquina. Las entradas se procesan localmente y nunca se envían a ningún sitio.

## Modelo educativo simplificado (forma de diodo único aproximada, coeficientes fijos). Los módulos reales siguen la hoja de datos del fabricante y las condiciones de campo; esto no es una herramienta de diseño.

Modelo educativo simplificado (forma de diodo único aproximada, coeficientes fijos). Los módulos reales siguen la hoja de datos del fabricante y las condiciones de campo; esto no es una herramienta de diseño.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).

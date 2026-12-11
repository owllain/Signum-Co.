---
version: alpha
name: Signum & Co.
description: Consultora tecnológica de datos, software a medida, automatización e IA aplicada; rigor de ingeniería y señal clara sobre negro mate con matiz navy y oro señal contenido.
colors:
  ground: "#07090f"
  surface: "#0d111b"
  surfaceElevated: "#131927"
  ink: "#eef1f7"
  muted: "#9aa5ba"
  border: "rgba(238, 241, 247, 0.10)"
  signal: "#c9a227"
  signalBright: "#e0be52"
  signalInk: "#d8b649"
  slateTech: "#4a628a"
typography:
  display:
    fontFamily: "Cabinet Grotesk"
    fontSize: "clamp(2.5rem, 5vw, 4.25rem)"
    fontWeight: 700
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Satoshi"
    fontSize: "1.0625rem"
    lineHeight: 1.65
  mono:
    fontFamily: "IBM Plex Mono"
    fontSize: "0.8125rem"
rounded:
  sm: "6px"
  md: "10px"
  lg: "14px"
spacing:
  sm: "1rem"
  md: "2rem"
  lg: "6.5rem"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "#0b0e16"
    rounded: "{rounded.sm}"
    padding: "0.85rem 1.4rem"
---

## Overview

Signum & Co. diseña e implementa infraestructura de datos, inteligencia comercial, software empresarial, automatización e inteligencia artificial para organizaciones que necesitan operar con evidencia medible.

La dirección visual nace del concepto latino *signum* (señal, evidencia): un entorno técnico oscuro de alta precisión —inspirado en instrumentos analíticos y consolas de ingeniería modernas— donde el ruido disperso se ordena en una única señal dorada. Toda la comunicación comercial habla en voz institucional de firma; los perfiles individuales viven exclusivamente en `/equipo/`.

## Colors

- **Ground (`#07090f`):** Negro mate con matiz navy profundo elegido explícitamente en el brief de marca (evolución de `Signum & Co.html` con la sobriedad de superficie de P1).
- **Surface (`#0d111b`) / Elevated (`#131927`):** Capas tonales nítidas sin apilar glass sobre glass.
- **Ink (`#eef1f7`):** Contraste > 15:1 sobre ground para lectura descansada.
- **Muted (`#9aa5ba`):** Contraste > 7.5:1 sobre ground (supera WCAG AA/AAA).
- **Signal (`#c9a227` / `#d8b649`):** Único acento de marca. Uso estrictamente contenido: CTA primario, estado activo, trazo de señal en visualizaciones y máximo 2–3 hairlines superiores (`.signal-edge`) por página.
- **Slate Tech (`#4a628a`):** Datos secundarios, nodos de ruido y barras base del embudo.

## Typography

- **Display (`Cabinet Grotesk` vía Fontshare):** Titulares de alto impacto animados con GSAP `SplitText` (líneas/palabras con desaceleración limpia). Peso 700, tracking `-0.03em`.
- **Body (`Satoshi` vía Fontshare):** Lectura de interfaz, párrafos, botones y navegación. Cero Inter.
- **Mono (`IBM Plex Mono` vía `@fontsource/ibm-plex-mono`):** Exclusivamente para datos tabulares (`tabular-nums`), nombres reales de eventos técnicos (`page_view`, `purchase`) y parámetros UTM. Nunca para botones, inputs ni etiquetas decorativas.

## Layout

- Contenedor máximo `1180px` con padding lateral fluido (`clamp(1.25rem, 3vw, 2rem)`).
- Hero asimétrico de 2 columnas (`1.05fr 0.95fr`) que mantiene el artefacto visual (Gráfica Magnética "Ruido → Señal") completamente visible *above-the-fold* en desktop.
- Alternancia intencional de estructuras: filas editoriales con divisores `1px` en capacidades, layout maestro-detalle en `/servicios/` (sin tarjetas repetitivas ni glass anidado), secuencia numerada real en metodología.

## Elevation & Depth

- Superficies predominantemente planas con bordes finos (`1px solid rgba(238, 241, 247, 0.10)`).
- El contenedor maestro de `/servicios/` y el panel del Hero usan contraste de capa interior (`#090c14`) dentro de un marco sutil, nunca `shadow-lg` genérico ni glass dentro de glass.

## Shapes

- Radios sobrios y arquitectónicos: `6px` en botones e inputs, `10px` en paneles secundarios, `14px` en contenedores maestros. Sin botones cápsula (`999px`) ni badges/pills flotantes.

## Components

- **Nav:** Transparente sobre el hero, transiciona a superficie translúcida con borde inferior al hacer scroll; incluye drawer móvil accesible.
- **BrandMark:** Isotipo geométrico "Señal / Vector S" minimalista (SVG limpio desde 16px) + wordmark `Signum & Co.` en `Cabinet Grotesk`.
- **Footer:** Cierre sobrio con enlaces reales por sección y datos corporativos.

## Do's and Don'ts

- **Do:** Reutilizar `BaseLayout`, `Header`, `Footer` y los tokens de `src/styles/theme.css` en todas las páginas sin deriva (`X1`).
- **Do:** Respetar `prefers-reduced-motion` en Lenis, GSAP SplitText y gráfica SVG.
- **Don't change:** Paleta navy-matte `#07090f` + oro señal `#c9a227`, tipografía `Cabinet Grotesk` + `Satoshi` + `IBM Plex Mono`, ni la voz 100% institucional en español.
- **Don't use:** Badges/pills decorativos sobre títulos o tarjetas, eyebrows ALL-CAPS con tracking exagerado (`SD4`/`T5`), separadores con punto medio (`A · B · C`), flechas `→` pegadas en todos los botones (`CP3`), palabras individuales pintadas/itálicas dentro de un titular (`SD5`/`T3`), números `01/02/03` en listas sin orden secuencial (`SD6`), ni nombres propios fuera de `/equipo/`.

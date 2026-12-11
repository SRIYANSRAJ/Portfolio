# Kitt - Electronics Engineering & Virtual Hardware Workspace.

> Browser-native, full-stack electronics engineering workspace featuring deterministic digital simulation, Modified Nodal Analysis (MNA) analog solving, interactive 3D virtual breadboard prototyping, multi-terminal sensor modules, multi-view representation (2D Schematic, 3D Virtual Lab, Logic Analyzer, Truth Tables, Virtual MCU C++, PCB Layout), live electrical diagnostics, and Gemini-powered AI Copilot assistance.

---

## ⚡ Overview

**Kitt Workspace** is an industrial-grade, web-based digital electronics and embedded systems workstation designed to bridge the gap between theoretical schematics, physical breadboard prototyping, sensor module interfacing, and printed circuit board (PCB) engineering.

Whether you're crafting gate-level schematics, analyzing propagation delays on a digital waveform, testing multi-terminal sensor modules, probing live signals with an interactive 3D dual-trace oscilloscope, flashing simulated C++ firmware onto a virtual microcontroller, or synthesizing entire circuits from natural language prompts, Kitt provides a unified, real-time interactive design environment.

---

## 🚀 Key Features & Capabilities

### 1. Dual Simulation Engines
- **Modified Nodal Analysis (MNA) Analog Solver (`MNASolver.ts` & `ElectricalSimulator.ts`)**:
  - Solves nonlinear differential algebraic equations for analog electrical networks.
  - Computes real-time nodal voltages, branch currents, and component power dissipation.
  - Accurately models non-linear semiconductor junctions (Shockley diode equations, Zener reverse breakdown), bipolar junction transistors (NPN/PNP Ebers-Moll / Gummel-Poon approximations), MOSFET switching, and operational amplifiers.
  - High-speed time-domain numerical integration for reactive transient response (capacitor charging curves, 555 timer astable multivibrators).
- **Deterministic Digital Logic Simulator (`Simulator.ts`)**:
  - Gate-level digital logic propagation with customizable nanosecond delay models.
  - Supports 4-state logic (`0` LOW, `1` HIGH, `X` undefined, `Z` high-impedance).
  - Simulates 7400-series TTL/CMOS logic gates, flip-flops (SR, JK, D), 4-bit binary counters, shift registers, and arithmetic logic units (ALU).
- **Real-Time Circuit Diagnostics (`CircuitDiagnostics.ts`)**:
  - Continuous safety checking for direct VCC-to-GND dead shorts, reverse-biased LEDs/capacitors, floating CMOS gate inputs, overcurrent conditions, and thermal burnout hazards.

---

### 1a. Integrated Circuit Models (IC Overhaul)

Every IC is defined by a single verified registry (`src/engine/ic/registry.ts`) that generates the component definitions, 3D package, library cards, agent catalog, and diagnostics — no duplicated pin tables. All behaviors below are covered by the automated test suite (`npm test`, suites 11–16).

| Chip | Package | Modeled behavior (verified by tests) | Datasheet source |
| :--- | :--- | :--- | :-- |
| **NE555** | DIP-8 | Real RC astable (6.87 Hz ±3% with R1=1kΩ, R2=10kΩ, C=10µF), monostable 1.1 s, RESET̅ override, CTRL threshold shift, 3–10 mA supply current, VOH = VCC−1.5 V | TI SE555/NE555, SLOS022AK |
| **74HC00 / 02 / 04 / 08 / 32 / 86** | DIP-14 | Full truth tables at 5 V, VIL/VIH threshold window (0.3/0.7·VCC) with X propagation, output resistance 35 Ω, LED drive current matches VCC pin current within 1%, unpowered outputs high-Z | TI SN74HC00 etc., J. Widmer/S. Doe, 2015 revisions |
| **74HC74** | DIP-14 | Dual D flip-flop, async PRE̅/CLR̅ dominant, rising-edge clock, Q̅→D divide-by-2 | TI SN74HC74, 2015 revision |
| **74HC161** | DIP-16 | 4-bit sync counter: async CLR̅, sync LOAD̅, ENP/ENT, RCO = ENT·QD·QC·QB·QA, 0–15 wrap | TI SN74HC161, 2015 revision |
| **LM358** | DIP-8 | Non-inverting gain-of-10 within 0.5%, unity buffer, single-supply ground sensing (≈20 mV), rail clamp at V+−1.5 V, 0.7 mA quiescent | TI LM358, SBVS020 |
| **LM741** | DIP-8 | Dual-supply ±15 V operation, rail clamp ±13 V, open-loop comparator behavior | TI LM741, SLOS094 |

**Engine capabilities behind these models:**
- Multi-terminal MNA stamping: every physical pin is a solver terminal; per-pin currents are returned and sum to zero (KCL, 1e-9 A tolerance).
- Transient engine with backward-Euler companion models, adaptive stepping, and threshold-crossing event detection with rollback bisection — 555 timing comes from real capacitor charging, not formulas.
- Op-amps use operating-region iteration (exact linear companion + rail clamps), not the damped fixed-point loop.
- Waveform recording API (`startWaveformRecording` / `getWaveform`) feeds analyzers.
- Diagnostics: unpowered IC, floating inputs (output-driven nets recognized), per-pin and supply over-current, output contention.

**Honest limits:** op-amps use a DC macro-model — gain-bandwidth/−3 dB response and linear-region slew limiting are not modeled (slew rate applies in saturated regions); 74HC switching uses threshold snapshots (propagation delay is modeled in the digital engine only); no temperature, noise, ESD, or package parasitics. Pinouts are standard-jellybean configurations; the registry records the manufacturer document for each.

---

### 2. Multi-Terminal Sensor Modules & Real-World Transducers
Sensors are modeled as realistic breakout modules with dedicated power (`VCC`, `GND`), analog outputs (`SIG` / `A0`), and digital comparator outputs (`D0` active-low open-collector):

| Sensor Module | Component Type | Physical Interactive Control | Pinout & Electrical Modeling |
| :--- | :--- | :--- | :--- |
| 🪴 **Soil Moisture Module** | `SOIL_MOISTURE_SENSOR` | Hydration Slider (0% dry to 100% saturated soil) | **VCC, GND, SIG**: Immersion fork resistive divider (200kΩ dry to 500Ω saturated) with fixed 10kΩ pull resistor. |
| 🌊 **Water Level Module** | `WATER_SENSOR` | Submersion Depth Slider (0% to 100% depth) | **VCC, GND, SIG**: Submersion trace array divider (500kΩ dry to 300Ω full) with 10kΩ fixed pull. |
| 🔥 **IR Flame Detection Module** | `FLAME_SENSOR` | Flame Intensity Slider (0% to 100%) & Sensitivity Trim | **VCC, GND, A0, D0**: Phototransistor divider + LM393 active-low comparator alarm. |
| 💨 **MQ-2 Gas & Smoke Module** | `MQ_GAS_SENSOR` | Gas PPM Slider (0 to 1,000 PPM) & Alarm Trim | **VCC, GND, A0, D0**: Heating element (150mA thermal load) + gas-sensitive SnO2 element + active-low trip. |

All modules feature dedicated manual **Sensing ON/OFF** controls and live telemetry readouts.

---

### 3. Interactive 3D Virtual Breadboard Lab (`Breadboard3DView.tsx`)
- **Dual Solderless Breadboards**: Half-size and full-size breadboards with realistic 0.1" (2.54mm) pitch hole matrix, central divider troughs, and power distribution rails (`+` and `-`).
- **Flexible Procedural Jumper Wires (`WireManager.ts`)**:
  - Flexible Catmull-Rom spline jumper wires that sag realistically under gravity with smooth curvature.
  - 8-color standard wire coding: Red (`+5V`), Black (`GND`), Yellow (`Signal`), Green (`Clock`), Blue (`Bus`), White (`Neutral`), Orange (`3.3V`), Purple (`I2C`).
- **Parametric 3D Component Models (`ComponentModelFactory.ts`)**:
  - **Resistors**: Real-time procedural 4-band EIA color bands dynamically rendered based on resistance value.
  - **LEDs**: Dynamic photorealistic bloom and emissive light casting based on forward voltage and current.
  - **Potentiometers**: Rotatable knob dials adjusting resistance in real-time.
  - **Pushbuttons & Switches**: Spring-loaded tactile depression animations and sound effects.
  - **Integrated Circuits**: Standard DIP-8, DIP-14, and DIP-16 packages with pin-1 notch **and** molded dot, tapered body, shouldered bent leads, laser-etched manufacturer/part/date-code marking, a hover pin tooltip (number, name, function, live net voltage/current), a toggleable pin-out overlay for every chip, status badges (unpowered / floating input / over-current / contention), and a datasheet-style inspector with a per-pin V/mA table.
- **Bi-Directional 2D-to-3D Synchronizer (`Circuit2D3DConverter.ts`)**:
  - Automatic translation between 2D schematic netlists and physical breadboard pin insertions.

---

### 4. Multi-View Workspace Modes
Seamlessly switch between complementary representations of your electronics projects:
- **2D Schematic Canvas**: Vector-rendered schematic editor with IEEE/IEC standard logic gate symbols, wire routing, net labels, and junction dots.
- **3D Virtual Breadboard Lab**: Photorealistic WebGL laboratory with orbital camera controls, component placement, and wire snapping.
- **Interactive 3D Oscilloscope**: Dual-channel benchtop oscilloscope with live signal waveforms, adjustable timebase/volts-per-div, interactive BNC probe sockets, and detailed analysis modals.
- **Logic Analyzer & Waveforms**: Multi-channel digital timing waveforms capturing clock pulses, propagation delays, and bus transitions.
- **Truth Table & Boolean Algebra**: Automated truth table generation, Karnaugh map (K-map) minimization, and formal logic verification.
- **Virtual MCU IDE**: Embedded C++ firmware editor with Arduino sketch support, compilation, serial monitor output, and GPIO pin mapping.
- **PCB Layout & Footprint Viewer**: Multi-layer board outline preview with component footprints, clearance checking, top/bottom copper traces, and Ratsnest guide lines.
- **Student Learning Lab & Hub**: Guided interactive curriculum from basic Ohm's Law and voltage dividers to complex microcomputer architectures.
- **Kitt AI Copilot (`KittAgentPanel.tsx`)**: Conversational engineering agent with server-side NVIDIA NIM, OpenRouter, Groq, and Gemini provider fallback.

---

### 5. UI Color Themes & Design Tokens

#### 🏛️ Workspace Dark Industrial Theme
- **Main Canvas**: Deep Space Navy (`#03141D`)
- **Card & Panel Background**: Dark Industrial Teal (`#06222F` & `#083A4F`)
- **Borders & Dividers**: Steel Cyan Teal (`#407E8C`)
- **Primary Accent**: Metallic Brass Gold (`#A58D66`)
- **Text & Foreground**: Sand / Crisp Parchment (`#E5E1DD`)

#### 🎨 Component Category Color Codes
- 📡 **Sensors & Probes**: Amber (`#F59E0B` / `#FBBF24`)
- ⚡ **Power Sources**: Emerald Green (`#10B981` / `#34D399`)
- 🎛️ **Switches & Relays**: Violet (`#8B5CF6` / `#A78BFA`)
- 🪛 **Passive RLC**: Antique Brass Gold (`#A58D66`)
- ⚡ **Semiconductors**: Steel Teal (`#407E8C`)
- 💡 **Outputs & Actuators**: Crimson Rose (`#F43F5E` / `#FB7185`)
- 🧠 **Digital Logic & ICs**: Sky Blue (`#38BDF8`)
- 🛠️ **Test Equipment**: Slate Silver (`#94A3B8`)

---

## 🛠️ Tech Stack

- **Frontend**: [React 19](https://react.dev/), [TypeScript 5.8](https://www.typescriptlang.org/), [Vite 6](https://vitejs.dev/)
- **Styling & Design Tokens**: [Tailwind CSS v4](https://tailwindcss.com/), [Motion](https://motion.dev/), [Lucide React](https://lucide.dev/)
- **3D Graphics & Physics**: [Three.js](https://threejs.org/) (`@types/three`), [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **Backend & Serving**: [Express](https://expressjs.com/), [Node.js](https://nodejs.org/), [tsx](https://github.com/privatenumber/tsx), [esbuild](https://esbuild.github.io/)
- **AI Intelligence**: Server-side provider chain (NVIDIA NIM, OpenRouter, Groq, Gemini)
- **Audio Synthesis**: Web Audio API (`audioEffects.ts`) for realistic tactile snaps, switch toggles, buzzer tones, and alerts

## Cloudflare Pages AI deployment

Pages Functions under `functions/api/ai/` serve the circuit agent, copilot, and invention endpoints without exposing provider keys to the browser. Add `NVIDIA_NIM_API_KEY`, `OPENROUTER_API_KEY`, `GROQ_API_KEY`, and `GEMINI_API_KEY` as encrypted Pages production secrets. Optional model overrides are `NVIDIA_NIM_MODEL`, `OPENROUTER_MODEL`, `GROQ_MODEL`, and `GEMINI_MODEL`. Providers are tried in that order and unavailable/failed providers are skipped. The invention endpoint returns proposed test cases as `PENDING`; it does not claim to execute them.

Protect `/api/ai/*` with a Cloudflare Access application and configure `CF_ACCESS_TEAM_DOMAIN` (the Access team domain) and `CF_ACCESS_AUD` (the protected application's audience tag) as Pages environment variables. The function verifies the Access JWT signature, issuer, audience, and expiry; it fails closed if either setting is missing. Its in-isolate limiter is a secondary guard; configure a Cloudflare edge rate-limit rule for the route to enforce limits across isolates.

Component-bar symbols are individual typed SVG components exported from `src/components/icons/index.ts`. The regression suite renders each icon at 24px and 128px and compares its SVG markup; this is a deterministic render snapshot, not a pixel-based browser screenshot.

The NE555/component behavior, model limitations, regression evidence, and remaining acceptance work are recorded in [NE555_COMPONENT_AUDIT.md](NE555_COMPONENT_AUDIT.md).

---

## 📁 Project Structure

```text
├── index.html                  # Main HTML entry point & font links
├── metadata.json               # Applet configuration & metadata
├── package.json                # Project dependencies & build scripts
├── server.ts                   # Express server, Vite middleware & AI proxy endpoints
├── server/                     # AI circuit agent backend (orchestrator, llm, tools, topology)
├── vite.config.ts              # Vite configuration with Tailwind CSS plugin
├── tsconfig.json               # TypeScript compiler configuration
└── src/
    ├── main.tsx                # React DOM entry point
    ├── App.tsx                 # Root application component & workspace state
    ├── index.css               # Global styling, Tailwind v4 imports & animations
    ├── analysis/               # Logic Analyzer, Truth Table, and Boolean Algebra engines
    ├── theme/                  # Design tokens, color schemes & category themes
    ├── components/             # UI components & multi-view workspaces
    │   ├── 3d/                 # Three.js renderers, component models & scene managers
    │   │   └── models/         # Parametric 3D component models (ICs, sensors, passives)
    │   ├── Breadboard3DView.tsx# 3D virtual breadboard lab & cinematic director
    │   ├── SchematicCanvas.tsx # 2D schematic canvas editor
    │   ├── ComponentPalette.tsx# Left sidebar parts catalog with category tabs
    │   ├── ComponentLibrary.tsx# Industrial component browser modal
    │   ├── ComponentsBar.tsx   # Quick components bottom dock
    │   ├── WaveformView.tsx    # Multi-channel logic analyzer waveforms
    │   ├── TruthTableView.tsx  # Truth table generator & visualizer
    │   ├── McuIdeView.tsx      # Microcontroller C++ IDE & firmware runner
    │   ├── PcbLayoutView.tsx   # PCB trace & footprint viewer
    │   ├── WireColorPalette.tsx# 8-color jumper wire selection toolbar
    │   ├── InventionStudioView.tsx # Prompt-to-circuit synthesis workspace
    │   └── DiagnosticsView.tsx # Rule-based circuit diagnostics panel
    ├── engine/                 # Core digital & electrical simulation engine
    │   ├── Simulator.ts        # 4-state digital logic propagation engine
    │   ├── Circuit2D3DConverter.ts # 2D-to-3D bi-directional layout converter
    │   ├── componentDefinitions.ts # Master component specifications & pins
    │   ├── electrical/         # MNA analog solver, netlist mapper & diagnostics
    │   │   ├── MNASolver.ts    # Modified Nodal Analysis matrix engine
    │   │   ├── ElectricalSimulator.ts # Analog transient & DC solver
    │   │   ├── BreadboardCircuitMapper.ts # 3D hole-to-netlist mapper
    │   │   └── CircuitDiagnostics.ts # Safety & rule checker
    │   ├── placement/          # Tabletop & breadboard 3D component positioning
    │   └── wiring/             # Catmull-Rom spline procedural wire generator
    ├── types/                  # Schema definitions & TypeScript interfaces
    └── utils/                  # Audio effects, helpers, and sound synthesizers
```

---

## 🚦 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (version 20 or higher recommended)
- `npm` or `bun` package manager

### 1. Clone the Repository
```bash
git clone https://github.com/buildwidrc/ADV_Kitt.Ai.git
cd ADV_Kitt.Ai
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure AI access
For Cloudflare Pages, configure provider secrets and Cloudflare Access settings as described in [Cloudflare Pages AI deployment](#cloudflare-pages-ai-deployment). Do not place provider keys in frontend source or commit them.

### 4. Run Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000`.

### 5. Build for Production
```bash
npm run build
npm start
```

---

## 👥 Contributors

Kitt is built and maintained by:

- **Sriyans Raj**
- **Ravi Chaturvedi**
- **Roshan Viswakarma**
- **Devashish Kumar Mahto**
- **Harshdeep Singh**

---

## 📄 License

This project is licensed under the Apache-2.0 License. See the `LICENSE` file for details.

<div align="center">

# DigiLab by Sriyans

**A browser-native digital logic simulator, Boolean verification workbench, and real-time collaborative circuit studio.**

*Built by Team KITT — Sriyans Raj and Devashish*

[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Tests](https://img.shields.io/badge/Vitest-Passing-22C55E?style=flat-square&logo=vitest&logoColor=white)](./src/__tests__)

</div>

---

## Overview

**DigiLab by Sriyans** combines schematic circuit design, deterministic multi-state simulation, formal Boolean analysis, timing visualization, and live multiplayer rooms directly in the browser—with zero downloads or desktop setup required.

Whether you are studying digital electronics for the first time, demonstrating sequential state transitions in a classroom, or prototyping reusable sub-circuits with teammates, DigiLab keeps schematic intuition and formal proof synchronized in one workspace.

---

## Core Capabilities

### Schematic & Multi-State Simulation Engine
- **4-State Signal Resolution**: Models logic low (`0`), high (`1`), high-impedance (`Z`), and bus contention (`X`) across combinational and feedback loops.
- **Complete Component Library**: Logic gates (`AND`, `OR`, `NOT`, `NAND`, `NOR`, `XOR`, `XNOR`, `BUFFER`, `TRI_STATE`), combinational MSIs (Half/Full Adders, 4-bit Ripple Adder, Mux/Demux, 2-bit Comparator, Encoder/Decoder), sequential latches & edge-triggered Flip-Flops (`SR`, `D`, `JK`, `T`, 4-bit Registers, Counters), clocks (`1 Hz`–`500 Hz`), switches, buttons, LEDs, and 7-Segment / Hex displays.
- **Orthogonal & Smooth Wire Routing**: Manhattan orthogonal paths and curved wires with snap-to-port alignment and live T-junction mid-wire branching.
- **Hierarchical Custom ICs**: Encapsulate any working schematic into a named, reusable custom integrated chip with pin mapping and nested evaluation.

### Formal Analysis & Timing Tools
- **Truth Table Generator**: Exhaustively evaluates active circuit inputs and outputs and extracts canonical Sum-of-Products (SOP) and Product-of-Sums (POS) expressions.
- **Interactive Karnaugh Map (K-Map) Solver**: Visual 2-to-4 variable K-map grouping for minimal Boolean simplification and direct circuit synthesis.
- **Boolean-to-Circuit Synthesis**: Parse algebraic Boolean expressions directly into arranged, wired gate schematics on the canvas.
- **Digital Oscilloscope**: Multi-channel live timing diagram capturing clock edges, pulse trains, and signal transitions in step with simulation ticks.
- **Interactive Challenges & Presets**: Built-in starter schematics (Ripple Adders, Flip-Flop counters, Multiplexers) and guided verification challenges.

### Real-Time Multiplayer Collaboration
- **Room Creation & Instant Invites**: Create a collaborative lab room and share the 6-character code or direct invite URL.
- **Conflict-Free Sync**: Powered by Supabase Realtime (Broadcast + Presence) and PostgreSQL room persistence with monotonic Lamport versioning, elected initial snapshot responders, per-tab `clientId` isolation, and throttled cursor/drag updates.
- **Live Presence & Cursors**: Track collaborators' cursors, active room rosters, and real-time circuit updates without canvas thrash.

### Workspace Customization & Accounts
- **Adaptive Visual Themes**: Switch seamlessly between curated studio palettes and light/dark modes with bespoke geometric UI backdrops.
- **Cloud Auth & Community Reviews**: Google sign-in via Firebase Auth (plus frictionless Guest sandbox access), saved circuit library, and verified community reviews on `/about.html`.
- **Keyboard-First Controls**: Full shortcut palette (`R` rotate, `F` flip, `W` wiring mode, `G` grid snap, `Space` run/pause, `.` single-step, `O` oscilloscope, `T` truth table, `K` K-map, `B` Boolean synthesizer) plus optional Web Audio sound & haptic feedback.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, TypeScript 5.8, Vite 6 |
| **Styling & Motion** | Tailwind CSS v4, Motion, Lucide React |
| **Simulation & Verification** | Custom Graph Evaluator, Boolean Parser/Minimizer, K-Map Engine (`src/engine/`) |
| **Multiplayer Sync** | Supabase Realtime (Broadcast + Presence) & PostgreSQL RLS Persistence (`src/collab/`) |
| **Auth & Reviews** | Firebase Authentication & Firestore (`src/lib/`, `src/context/AuthContext.tsx`) |
| **Testing** | Vitest 5 (`src/__tests__/`) |

---

## Project Structure

```text
├── index.html                  # Primary simulator studio entry
├── about.html                  # Standalone About, Workflow Guide & Reviews entry
├── metadata.json               # Application manifest & capabilities metadata
├── public/                     # Static icons, favicons & site.webmanifest
├── supabase/migrations/        # PostgreSQL rooms schema, TTL, CAS & RLS policies
└── src/
    ├── main.tsx                # Studio bootstrap
    ├── aboutMain.tsx           # Standalone About page bootstrap
    ├── engine/                 # Logic simulation, wire routing, Boolean/K-map solvers & presets
    ├── collab/                 # Lamport ops engine, outbound scheduler, room connection & persistence
    ├── context/                # CircuitContext, CollaborationContext & AuthContext
    ├── theme/                  # Color palettes & workspace theme presets
    ├── components/
    │   ├── canvas/             # Infinite SVG/HTML schematic canvas, gates & orthogonal wires
    │   ├── auth/               # Home showcase & Google/Guest onboarding flow
    │   ├── about/              # Overview, 4-step workflow, Team KITT manifesto, Showcase & Reviews
    │   ├── modals/             # Truth Table, K-Map, Boolean Tool, Oscilloscope, Custom IC, Collaborate
    │   └── ui/                 # Toolbar, Sidebar component drawer, Properties inspector & Mobile dock
    └── __tests__/              # Engine, Boolean, Truth Table, Wire Branching & Collab test suites
```

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
# or
bun install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and populate your Supabase Realtime credentials (optional for single-player simulation; required for multiplayer rooms):

```bash
cp .env.example .env
```

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_anon_key
VITE_PUBLIC_BASE_URL=
```

*(Never commit secret/service-role keys to client environment files.)*

### 3. Supabase Database Setup (Multiplayer Rooms)
Run the SQL migrations in `supabase/migrations/` inside your Supabase **SQL Editor** in chronological order, and ensure **Realtime** is enabled for your project:
1. `supabase/migrations/20261027_rooms_persistence.sql`
2. `supabase/migrations/20261027_realtime_rls_security.sql`
3. `supabase/migrations/20261210_rooms_ttl_cas_rls.sql`

### 4. Development & Verification Commands

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite development server on port `3000` |
| `npm run build` | Build production bundle (`index.html` + `about.html`) into `dist/` |
| `npm run lint` | Run TypeScript typechecking (`tsc --noEmit`) |
| `npm test` | Execute all unit and collaboration hardening test suites via Vitest |

---

## Creators · Team KITT

**DigiLab by Sriyans** is built by **Team KITT**:
- **Sriyans Raj** — System Architecture, Custom ICs, Oscilloscope & Live Multiplayer Sync ([`sriyansraj02@gmail.com`](mailto:sriyansraj02@gmail.com))
- **Devashish** — Interactive Canvas & Orthogonal Wire Routing

---

## Desktop (Windows) edition
Offline Tauri 2 build with a branded installer, license key, auto-update and a Microsoft Store (MSIX) variant: see [DESKTOP-BUILD.md](DESKTOP-BUILD.md).

---

## License

Licensed under the **Apache License 2.0**. See file headers for details.

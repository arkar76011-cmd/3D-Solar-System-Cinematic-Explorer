# 🌌 3D Solar System — Cinematic Explorer

An interactive **3D Solar System** web simulation built with **Three.js**, **HTML5**, **CSS3**, and **JavaScript (ES Modules)** featuring Keplerian orbital mechanics, planetary rings, moons, asteroid & Kuiper belts, a comet, and real-time camera tracking[cite: 2, 3, 4].

[![GitHub Repo](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/arkar76011-cmd/3D-Solar-System-Cinematic-Explorer)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0284c7?style=for-the-badge&logo=googlechrome)](https://arkar76011-cmd.github.io/3D-Solar-System-Cinematic-Explorer/)

![3D Solar System Preview](https://i.ibb.co/QFhrck0K/Screenshot-2026-12-01-215429.png)

---

## ✨ Features

* **Keplerian Orbital Simulation:** Elliptical orbits, orbital inclinations, axial tilts, and rotation speeds for The Sun, 8 major planets (Mercury to Neptune), and Earth's Moon.
* **Cinematic Visuals & Post-Processing:** Custom Milky Way sky dome, multi-layered twinkling stars, distant galaxies, Fresnel atmospheric glow, Saturn & Uranus rings, and toggleable **UnrealBloomPass**.
* **Interactive Camera & Tracking:** Drag to orbit, scroll to zoom, click any celestial body in 3D or use the bottom planet bar to track it smoothly, or return to **Overview**.
* **Live Simulation Controls:** Play/Pause, time-speed multiplier (`1x`, `5x`, `20x`, `50x`), and toggles for **Orbits**, **Trails**, **Labels**, and **Bloom**.
* **Responsive HUD:** Clean glassmorphism info panel and mobile-friendly layout[cite: 2, 3].

---

## 📁 Project Structure

```text
├── index.html   # Page structure, HUD layout, and Three.js import map
├── style.css    # Styling, glassmorphism panels, and responsive rules
└── script.js    # 3D scene, textures, Kepler solver, animation loop, and UI controls




## 🚀 Getting Started

Because `script.js` uses **ES Modules** (`import ... from 'three'`), run the project through a local web server rather than opening `index.html` directly via `file://`[cite: 2, 4].

```bash
git clone https://github.com/arkar76011-cmd/3D-Solar-System-Cinematic-Explorer.git
cd 3D-Solar-System-Cinematic-Explorer

Using VS Code Live Server
Open the project folder in VS Code.

Right-click index.html and select Open with Live Server.

```bash
python -m http.server 8000

🕹️ ControlsMouse / Touch Drag: Orbit camera around target
Scroll / Pinch: Zoom in and out
Click Planet / Sun / Moon: Select body and focus camera[cite: 2, 4]
Bottom Bar: Switch simulation speed (⚡), pause/play, or toggle orbits, motion trails, labels, and bloom[cite: 2, 4]

🛠️ Built WithThree.js (0.170.0) — OrbitControls, EffectComposer, RenderPass, UnrealBloomPass[cite: 4]
HTML5 Canvas Procedural Textures & Fallback Generators[cite: 4]
Google Fonts (Orbitron & Inter) 

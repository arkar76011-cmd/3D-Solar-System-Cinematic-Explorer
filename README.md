# 🌌 3D Solar System — Cinematic Explorer

An interactive **3D Solar System** web simulation built with **Three.js**, **HTML5**, **CSS3**, and **JavaScript (ES Modules)** featuring Keplerian orbital mechanics, planetary rings, moons, asteroid & Kuiper belts, a comet, and real-time camera tracking[cite: 2, 3, 4].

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
```[cite: 2, 3, 4]

---

## 🚀 Getting Started

Because `script.js` uses **ES Modules** (`import ... from 'three'`), run the project through a local web server rather than opening `index.html` directly via `file://`[cite: 2, 4].

### Using VS Code Live Server
1. Place `index.html`, `style.css`, and `script.js` in the same folder[cite: 2, 3, 4].
2. Open the folder in **VS Code**.
3. Right-click `index.html` and select **Open with Live Server**.

### Using Python
```bash
python -m http.server 8000

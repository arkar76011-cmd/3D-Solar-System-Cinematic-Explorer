import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

const container = document.getElementById('scene');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x010208);
scene.fog = new THREE.FogExp2(0x010208, 0.00035);

const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 4000);
camera.position.set(0, 115, 245);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
container.appendChild(renderer.domElement);

const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.22,
  0.28,
  0.92
);
composer.addPass(bloomPass);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 4;
controls.maxDistance = 650;

scene.add(new THREE.AmbientLight(0xdbeafe, 0.32));
const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.25);
scene.add(hemiLight);

const sunLight = new THREE.PointLight(0xfff8eb, 3.6, 0, 0.15);
scene.add(sunLight);

const deepSpaceGroup = new THREE.Group();
deepSpaceGroup.rotation.set(THREE.MathUtils.degToRad(60), THREE.MathUtils.degToRad(18), 0);
scene.add(deepSpaceGroup);

function createMilkyWayDome() {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#010207';
  ctx.fillRect(0, 0, 2048, 1024);

  for (let i = 0; i < 28; i++) {
    const x = Math.random() * 2048;
    const y = Math.random() * 1024;
    const r = 180 + Math.random() * 320;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const hues = ['rgba(20, 35, 75, 0.08)', 'rgba(42, 24, 68, 0.07)', 'rgba(15, 45, 65, 0.08)'];
    g.addColorStop(0, hues[i % hues.length]);
    g.addColorStop(1, 'rgba(1, 2, 7, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 2048, 1024);
  }

  const bandGrad = ctx.createLinearGradient(0, 320, 0, 704);
  bandGrad.addColorStop(0, 'rgba(1, 2, 7, 0)');
  bandGrad.addColorStop(0.28, 'rgba(30, 48, 90, 0.14)');
  bandGrad.addColorStop(0.5, 'rgba(68, 78, 125, 0.24)');
  bandGrad.addColorStop(0.72, 'rgba(30, 48, 90, 0.14)');
  bandGrad.addColorStop(1, 'rgba(1, 2, 7, 0)');
  ctx.fillStyle = bandGrad;
  ctx.fillRect(0, 320, 2048, 384);

  for (let i = 0; i < 160; i++) {
    const x = Math.random() * 2048;
    const spreadY = (Math.random() - 0.5) * (Math.random() - 0.5) * 340;
    const y = 512 + spreadY;
    const r = 35 + Math.random() * 110;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);

    const palette = [
      'rgba(115, 145, 215, 0.055)',
      'rgba(165, 120, 185, 0.045)',
      'rgba(210, 165, 125, 0.05)',
      'rgba(95, 165, 195, 0.045)'
    ];
    g.addColorStop(0, palette[i % palette.length]);
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 95; i++) {
    const x = Math.random() * 2048;
    const y = 512 + (Math.random() - 0.5) * 90;
    const r = 20 + Math.random() * 55;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(1, 2, 7, 0.28)');
    g.addColorStop(1, 'rgba(1, 2, 7, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 9000; i++) {
    const x = Math.random() * 2048;
    const isBand = Math.random() < 0.72;
    const y = isBand
      ? 512 + (Math.random() - 0.5) * (Math.random() - 0.5) * 420
      : Math.random() * 1024;
    const alpha = Math.random() * 0.45 + 0.1;
    ctx.fillStyle = `rgba(215, 228, 255, ${alpha})`;
    ctx.fillRect(x, y, 1.1, 1.1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(2400, 64, 48),
    new THREE.MeshBasicMaterial({
      map: tex,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false
    })
  );
  deepSpaceGroup.add(dome);
}
createMilkyWayDome();

function createStarDiscTexture(withSpikes = false) {
  const size = withSpikes ? 128 : 64;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const mid = size / 2;

  const g = ctx.createRadialGradient(mid, mid, 0, mid, mid, mid);
  g.addColorStop(0, 'rgba(255, 255, 255, 1)');
  g.addColorStop(0.22, 'rgba(240, 248, 255, 0.85)');
  g.addColorStop(0.5, 'rgba(180, 210, 255, 0.25)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  if (withSpikes) {
    ctx.save();
    ctx.translate(mid, mid);
    for (let angle of [0, Math.PI / 2]) {
      ctx.save();
      ctx.rotate(angle);
      const sg = ctx.createLinearGradient(-mid, 0, mid, 0);
      sg.addColorStop(0, 'rgba(255,255,255,0)');
      sg.addColorStop(0.45, 'rgba(220,238,255,0.35)');
      sg.addColorStop(0.5, 'rgba(255,255,255,0.9)');
      sg.addColorStop(0.55, 'rgba(220,238,255,0.35)');
      sg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(-mid, -1.2, size, 2.4);
      ctx.restore();
    }
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const softStarTex = createStarDiscTexture(false);
const spikeStarTex = createStarDiscTexture(true);

const spectralPalette = [
  new THREE.Color(0x9bb0ff),
  new THREE.Color(0xcad7ff),
  new THREE.Color(0xf8f7ff),
  new THREE.Color(0xfff4ea),
  new THREE.Color(0xffd2a1),
  new THREE.Color(0xffb58a)
];

function createLayeredStarfields() {
  const bgCount = 14000;
  const bgPos = new Float32Array(bgCount * 3);
  const bgCol = new Float32Array(bgCount * 3);

  for (let i = 0; i < bgCount; i++) {
    const r = THREE.MathUtils.randFloat(900, 2100);
    const theta = Math.random() * Math.PI * 2;

    let phi;
    if (Math.random() < 0.65) {
      const spread = (Math.random() - 0.5) * (Math.random() - 0.5) * 0.95;
      phi = Math.PI / 2 + spread;
    } else {
      phi = Math.acos(2 * Math.random() - 1);
    }

    bgPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    bgPos[i * 3 + 1] = r * Math.cos(phi);
    bgPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const baseColor = spectralPalette[Math.floor(Math.random() * spectralPalette.length)];
    const brightness = THREE.MathUtils.randFloat(0.45, 1.0);
    bgCol[i * 3] = baseColor.r * brightness;
    bgCol[i * 3 + 1] = baseColor.g * brightness;
    bgCol[i * 3 + 2] = baseColor.b * brightness;
  }

  const bgGeo = new THREE.BufferGeometry();
  bgGeo.setAttribute('position', new THREE.BufferAttribute(bgPos, 3));
  bgGeo.setAttribute('color', new THREE.BufferAttribute(bgCol, 3));

  const bgStars = new THREE.Points(
    bgGeo,
    new THREE.PointsMaterial({
      size: 3.2,
      map: softStarTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false
    })
  );
  deepSpaceGroup.add(bgStars);

  const brightCount = 650;
  const brPos = new Float32Array(brightCount * 3);
  const brCol = new Float32Array(brightCount * 3);
  const baseColors = [];
  const twinklePhases = new Float32Array(brightCount);
  const twinkleSpeeds = new Float32Array(brightCount);

  for (let i = 0; i < brightCount; i++) {
    const r = THREE.MathUtils.randFloat(750, 1750);
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() < 0.5
      ? Math.PI / 2 + (Math.random() - 0.5) * 0.65
      : Math.acos(2 * Math.random() - 1);

    brPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    brPos[i * 3 + 1] = r * Math.cos(phi);
    brPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    const col = spectralPalette[Math.floor(Math.random() * spectralPalette.length)].clone();
    baseColors.push(col);
    brCol[i * 3] = col.r;
    brCol[i * 3 + 1] = col.g;
    brCol[i * 3 + 2] = col.b;

    twinklePhases[i] = Math.random() * Math.PI * 2;
    twinkleSpeeds[i] = THREE.MathUtils.randFloat(1.4, 3.8);
  }

  const brGeo = new THREE.BufferGeometry();
  brGeo.setAttribute('position', new THREE.BufferAttribute(brPos, 3));
  brGeo.setAttribute('color', new THREE.BufferAttribute(brCol, 3));

  const brightStars = new THREE.Points(
    brGeo,
    new THREE.PointsMaterial({
      size: 9.5,
      map: spikeStarTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false
    })
  );
  deepSpaceGroup.add(brightStars);

  return { brightStars, baseColors, twinklePhases, twinkleSpeeds, brightCount };
}

const twinklingStarSystem = createLayeredStarfields();

function createDistantGalaxies() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.translate(64, 32);
  ctx.scale(1, 0.42);
  const g = ctx.createRadialGradient(0, 0, 1, 0, 0, 56);
  g.addColorStop(0, 'rgba(255, 240, 215, 0.65)');
  g.addColorStop(0.25, 'rgba(175, 195, 245, 0.25)');
  g.addColorStop(0.6, 'rgba(110, 135, 200, 0.08)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 56, 0, Math.PI * 2);
  ctx.fill();

  const galTex = new THREE.CanvasTexture(c);
  galTex.colorSpace = THREE.SRGBColorSpace;

  for (let i = 0; i < 14; i++) {
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: galTex,
        transparent: true,
        opacity: THREE.MathUtils.randFloat(0.28, 0.55),
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false
      })
    );
    const r = THREE.MathUtils.randFloat(1600, 2150);
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    sprite.position.set(
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.cos(phi),
      r * Math.sin(phi) * Math.sin(theta)
    );
    const s = THREE.MathUtils.randFloat(36, 75);
    sprite.scale.set(s, s * 0.55, 1);
    sprite.material.rotation = Math.random() * Math.PI;
    deepSpaceGroup.add(sprite);
  }
}
createDistantGalaxies();

const loader = new THREE.TextureLoader();
loader.setCrossOrigin('anonymous');
const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

const textureSources = {
  sun: [
    'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/sunmap.jpg',
    'https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg'
  ],
  mercury: [
    'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/mercurymap.jpg'
  ],
  mercuryBump: [
    'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/mercurybump.jpg'
  ],
  venus: [
    'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/venusmap.jpg'
  ],
  venusBump: [
    'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/venusbump.jpg'
  ],
  earth: [
    'https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg'
  ],
  earthBump: [
    'https://unpkg.com/three-globe/example/img/earth-topology.png',
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_normal_2048.jpg'
  ],
  earthSpec: [
    'https://unpkg.com/three-globe/example/img/earth-water.png',
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_specular_2048.jpg'
  ],
  earthClouds: [
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_clouds_1024.png',
    'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/earthcloudmap.jpg'
  ],
  moon: [
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/moon_1024.jpg',
    'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/moonmap1k.jpg'
  ],
  mars: [
    'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/mars_1k_color.jpg'
  ],
  marsBump: [
    'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/marsbump1k.jpg'
  ],
  jupiter: [
    'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/jupitermap.jpg'
  ],
  saturn: [
    'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/saturnmap.jpg'
  ],
  saturnRing: [
    'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/saturnringcolor.jpg'
  ],
  uranus: [
    'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/uranusmap.jpg'
  ],
  uranusRing: [
    'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/uranusringcolour.jpg'
  ],
  neptune: [
    'https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/neptunemap.jpg'
  ]
};

function generateProceduralTexture(type) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const palettes = {
    sun: ['#fff7ed', '#fb923c', '#ea580c', '#9a3412'],
    mercury: ['#a8a29e', '#78716c', '#57534e', '#44403c'],
    venus: ['#fde68a', '#f59e0b', '#d97706', '#b45309'],
    earth: ['#1d4ed8', '#0284c7', '#15803d', '#65a30d'],
    mars: ['#ef4444', '#dc2626', '#991b1b', '#7f1d1d'],
    jupiter: ['#fef3c7', '#d97706', '#92400e', '#f59e0b'],
    saturn: ['#fef9c3', '#eab308', '#ca8a04', '#a16207'],
    uranus: ['#cffafe', '#67e8f9', '#22d3ee', '#06b6d4'],
    neptune: ['#3b82f6', '#1d4ed8', '#1e3a8a', '#172554'],
    moon: ['#d6d3d1', '#a8a29e', '#78716c', '#57534e']
  };

  const cols = palettes[type] || palettes.mercury;
  if (type === 'jupiter' || type === 'saturn' || type === 'uranus' || type === 'neptune') {
    for (let y = 0; y < 256; y++) {
      const band = Math.sin(y * 0.14) * 0.5 + 0.5;
      ctx.fillStyle = cols[Math.floor(band * (cols.length - 1))];
      ctx.fillRect(0, y, 512, 1);
    }
  } else {
    ctx.fillStyle = cols[0];
    ctx.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 400; i++) {
      ctx.fillStyle = cols[i % cols.length];
      ctx.globalAlpha = 0.28;
      ctx.beginPath();
      ctx.arc(Math.random() * 512, Math.random() * 256, Math.random() * 22 + 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1.0;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const textures = {};
function loadTexture(name, isSRGB = true, useFallback = true) {
  if (textures[name]) return textures[name];

  const targetTex = useFallback ? generateProceduralTexture(name) : new THREE.Texture();
  targetTex.anisotropy = maxAnisotropy;
  if (isSRGB) targetTex.colorSpace = THREE.SRGBColorSpace;
  textures[name] = targetTex;

  const urls = textureSources[name] || [];
  let attempt = 0;

  function tryNextUrl() {
    if (attempt >= urls.length) return;
    const url = urls[attempt++];
    loader.load(
      url,
      (loadedTex) => {
        targetTex.image = loadedTex.image;
        targetTex.anisotropy = maxAnisotropy;
        if (isSRGB) targetTex.colorSpace = THREE.SRGBColorSpace;
        targetTex.needsUpdate = true;
      },
      undefined,
      () => {
        tryNextUrl();
      }
    );
  }

  tryNextUrl();
  return targetTex;
}

function createAtmosphereMesh(radius, colorHex, intensity = 0.25) {
  const geo = new THREE.SphereGeometry(radius * 1.03, 64, 64);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      glowColor: { value: new THREE.Color(colorHex) },
      intensity: { value: intensity }
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPositionNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vPositionNormal = normalize((modelViewMatrix * vec4(position, 1.0)).xyz);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 glowColor;
      uniform float intensity;
      varying vec3 vNormal;
      varying vec3 vPositionNormal;
      void main() {
        float fresnel = pow(1.0 + dot(vPositionNormal, vNormal), 4.2);
        gl_FragColor = vec4(glowColor, fresnel * intensity);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
    depthWrite: false
  });
  return new THREE.Mesh(geo, mat);
}

const sunData = {
  name: 'The Sun',
  icon: '☀',
  color: '#fb923c',
  type: 'G2V Star',
  diameter: '1,392,700 km',
  temp: '5,500 °C',
  rot: 25.4,
  age: '4.6B yrs',
  desc: 'The gravitational anchor of our Solar System, containing 99.86% of the system\'s total known mass.'
};

const sun = new THREE.Mesh(
  new THREE.SphereGeometry(4.4, 64, 64),
  new THREE.MeshBasicMaterial({
    map: loadTexture('sun', true, true),
    color: 0xffe4a3
  })
);
sun.userData.body = sunData;
scene.add(sun);

function createRadialGlow(innerColor, midColor) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 18, 128, 128, 128);
  g.addColorStop(0, innerColor);
  g.addColorStop(0.32, midColor);
  g.addColorStop(1, 'rgba(255, 80, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

const sunCorona = new THREE.Sprite(
  new THREE.SpriteMaterial({
    map: createRadialGlow('rgba(255, 220, 150, 0.55)', 'rgba(255, 130, 30, 0.14)'),
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  })
);
sunCorona.scale.set(15.5, 15.5, 1);
scene.add(sunCorona);

const planets = [
  {
    name: 'Mercury', color: '#a8a29e', type: 'Terrestrial',
    au: 0.387, e: 0.2056, period: 87.969, inc: 7.005, tilt: 0.03,
    r: 1.05, rot: 58.65, diameter: '4,879 km', temp: '167 °C', moons: '0',
    desc: 'The smallest and innermost planet, scarred by ancient impact basins and extreme temperature swings.'
  },
  {
    name: 'Venus', color: '#fbbf24', type: 'Terrestrial',
    au: 0.723, e: 0.0068, period: 224.701, inc: 3.3947, tilt: 177.3,
    r: 1.55, rot: -243.02, diameter: '12,104 km', temp: '464 °C', moons: '0',
    atmoColor: 0xffb74d,
    desc: 'Shrouded in thick sulfuric acid clouds with a runaway greenhouse effect making it the hottest planet.'
  },
  {
    name: 'Earth', color: '#38bdf8', type: 'Terrestrial',
    au: 1.0, e: 0.0167, period: 365.256, inc: 0.0, tilt: 23.44,
    r: 1.7, rot: 0.9973, diameter: '12,756 km', temp: '15 °C', moons: '1 (Moon)',
    atmoColor: 0x38bdf8,
    desc: 'Our home world—the only astronomical object known to harbor liquid surface oceans and life.'
  },
  {
    name: 'Mars', color: '#f87171', type: 'Terrestrial',
    au: 1.524, e: 0.0934, period: 686.98, inc: 1.85, tilt: 25.19,
    r: 1.35, rot: 1.026, diameter: '6,792 km', temp: '-65 °C', moons: '2',
    atmoColor: 0xf97316,
    desc: 'The Red Planet, home to Olympus Mons—the tallest volcano in the Solar System—and polar ice caps.'
  },
  {
    name: 'Jupiter', color: '#fdba74', type: 'Gas Giant',
    au: 5.203, e: 0.0489, period: 4332.59, inc: 1.303, tilt: 3.13,
    r: 5.8, rot: 0.4135, diameter: '142,984 km', temp: '-110 °C', moons: '95',
    atmoColor: 0xfed7aa,
    desc: 'The largest planet in our Solar System, a massive gas giant ruled by swirling storms and the Great Red Spot.'
  },
  {
    name: 'Saturn', color: '#fde047', type: 'Gas Giant',
    au: 9.537, e: 0.0565, period: 10759.2, inc: 2.485, tilt: 26.73,
    r: 4.9, rot: 0.444, diameter: '120,536 km', temp: '-140 °C', moons: '146',
    atmoColor: 0xfef08a,
    desc: 'Adorned with a dazzling, intricate ring system composed of billions of ice and rock particles.'
  },
  {
    name: 'Uranus', color: '#67e8f9', type: 'Ice Giant',
    au: 19.191, e: 0.0463, period: 30688.5, inc: 0.773, tilt: 97.77,
    r: 3.3, rot: -0.718, diameter: '51,118 km', temp: '-195 °C', moons: '28',
    atmoColor: 0x67e8f9,
    desc: 'An ice giant with a methane-rich cyan atmosphere that rotates nearly on its side.'
  },
  {
    name: 'Neptune', color: '#60a5fa', type: 'Ice Giant',
    au: 30.07, e: 0.0095, period: 60182, inc: 1.77, tilt: 28.32,
    r: 3.2, rot: 0.671, diameter: '49,528 km', temp: '-200 °C', moons: '16',
    atmoColor: 0x3b82f6,
    desc: 'The farthest major planet, swept by supersonic winds reaching over 2,100 km/h.'
  }
];

function getScaledSemiMajorAxis(au) {
  return 8.5 + Math.pow(au, 0.68) * 18.0;
}

function orbitPosition(a, e, E) {
  return new THREE.Vector3(
    a * (Math.cos(E) - e),
    0,
    a * Math.sqrt(1 - e * e) * Math.sin(E)
  );
}

function createLabel(name, isSubBody = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;

  const ctx = canvas.getContext('2d');
  ctx.font = isSubBody ? '600 28px Inter, Arial, sans-serif' : '600 34px Inter, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = isSubBody ? '#cbd5e1' : '#f8fafc';
  ctx.shadowColor = '#38bdf8';
  ctx.shadowBlur = 12;
  ctx.fillText(name.toUpperCase(), 256, 76);

  const texture = new THREE.CanvasTexture(canvas);
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      opacity: isSubBody ? 0.85 : 0.92
    })
  );
  sprite.scale.set(isSubBody ? 6.5 : 9.5, isSubBody ? 1.62 : 2.38, 1);
  return sprite;
}

function createRingTexture(type) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');

  for (let x = 0; x < 512; x++) {
    const t = x / 512;
    let alpha = 0;
    let color = type === 'Saturn' ? '230, 205, 160' : '145, 220, 235';

    if (type === 'Saturn') {
      if (t < 0.15) alpha = t * 1.5;
      else if (t < 0.58) alpha = 0.85 + Math.sin(t * 90) * 0.12;
      else if (t < 0.64) alpha = 0.06;
      else if (t < 0.92) alpha = 0.62 + Math.cos(t * 110) * 0.1;
      else if (t < 0.94) alpha = 0.08;
      else alpha = 0.35 * (1 - (t - 0.94) / 0.06);
    } else {
      alpha = (Math.sin(t * 45) > 0.65 ? 0.42 : 0.08) * Math.sin(t * Math.PI);
    }

    ctx.fillStyle = `rgba(${color}, ${Math.max(0, Math.min(1, alpha))})`;
    ctx.fillRect(x, 0, 1, 32);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function addPlanetaryRing(tiltGroup, radius, type) {
  const inner = type === 'Saturn' ? radius * 1.28 : radius * 1.48;
  const outer = type === 'Saturn' ? radius * 2.52 : radius * 2.05;

  const geo = new THREE.RingGeometry(inner, outer, 180);

  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const v3 = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v3.fromBufferAttribute(pos, i);
    const dist = v3.length();
    const u = (dist - inner) / (outer - inner);
    uv.setXY(i, u, 0.5);
  }

  const ringTexKey = type === 'Saturn' ? 'saturnRing' : 'uranusRing';
  const mat = new THREE.MeshStandardMaterial({
    map: loadTexture(ringTexKey, true, false),
    alphaMap: createRingTexture(type),
    side: THREE.DoubleSide,
    transparent: true,
    roughness: 0.85,
    metalness: 0.05
  });

  const ring = new THREE.Mesh(geo, mat);
  ring.rotation.x = Math.PI / 2;
  tiltGroup.add(ring);
}

const planetObjects = [];
const clickable = [sun];
const labelSprites = [];
const trailLines = [];

planets.forEach((data, index) => {
  const a = getScaledSemiMajorAxis(data.au);

  const orbitPoints = [];
  for (let i = 0; i <= 512; i++) {
    const E = (i / 512) * Math.PI * 2;
    orbitPoints.push(orbitPosition(a, data.e, E));
  }
  const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPoints);
  const orbitLine = new THREE.LineLoop(
    orbitGeo,
    new THREE.LineBasicMaterial({
      color: 0x3b608c,
      transparent: true,
      opacity: 0.14
    })
  );
  orbitLine.rotation.z = THREE.MathUtils.degToRad(data.inc);
  scene.add(orbitLine);

  const incGroup = new THREE.Group();
  incGroup.rotation.z = THREE.MathUtils.degToRad(data.inc);
  scene.add(incGroup);

  const anchor = new THREE.Group();
  const startAngle = index * 0.85;
  anchor.position.copy(orbitPosition(a, data.e, startAngle));
  incGroup.add(anchor);

  const tiltGroup = new THREE.Group();
  tiltGroup.rotation.z = THREE.MathUtils.degToRad(data.tilt);
  anchor.add(tiltGroup);

  const key = data.name.toLowerCase();
  const geo = new THREE.SphereGeometry(data.r, 64, 64);
  const matOptions = {
    map: loadTexture(key, true, true),
    roughness: 0.85,
    metalness: 0.05
  };

  if (key === 'mercury') {
    matOptions.bumpMap = loadTexture('mercuryBump', false, false);
    matOptions.bumpScale = 0.04;
  } else if (key === 'venus') {
    matOptions.bumpMap = loadTexture('venusBump', false, false);
    matOptions.bumpScale = 0.03;
  } else if (key === 'earth') {
    matOptions.bumpMap = loadTexture('earthBump', false, false);
    matOptions.bumpScale = 0.06;
    matOptions.roughnessMap = loadTexture('earthSpec', false, false);
    matOptions.roughness = 0.65;
  } else if (key === 'mars') {
    matOptions.bumpMap = loadTexture('marsBump', false, false);
    matOptions.bumpScale = 0.05;
  }

  const mat = new THREE.MeshStandardMaterial(matOptions);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.userData.body = data;
  mesh.userData.anchor = anchor;
  tiltGroup.add(mesh);
  clickable.push(mesh);

  let cloudMesh = null;
  if (data.name === 'Earth') {
    const cloudTex = loadTexture('earthClouds', true, false);
    cloudMesh = new THREE.Mesh(
      new THREE.SphereGeometry(data.r * 1.016, 64, 64),
      new THREE.MeshStandardMaterial({
        map: cloudTex,
        alphaMap: cloudTex,
        transparent: true,
        opacity: 0.85,
        depthWrite: false
      })
    );
    tiltGroup.add(cloudMesh);
  }

  if (data.atmoColor) {
    const atmo = createAtmosphereMesh(data.r, data.atmoColor, data.name === 'Earth' ? 0.30 : 0.22);
    tiltGroup.add(atmo);
  }

  if (data.name === 'Saturn' || data.name === 'Uranus') {
    addPlanetaryRing(tiltGroup, data.r, data.name);
  }

  const label = createLabel(data.name);
  label.position.set(0, data.r + 2.3, 0);
  anchor.add(label);
  labelSprites.push(label);

  const trailMax = 90;
  const trailPositions = new Float32Array(trailMax * 3);
  const trailColors = new Float32Array(trailMax * 3);
  const baseCol = new THREE.Color(data.color);
  for (let i = 0; i < trailMax; i++) {
    const fade = 1 - i / trailMax;
    trailColors[i * 3] = baseCol.r * fade;
    trailColors[i * 3 + 1] = baseCol.g * fade;
    trailColors[i * 3 + 2] = baseCol.b * fade;
  }
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
  trailGeo.setAttribute('color', new THREE.BufferAttribute(trailColors, 3));
  const trailLine = new THREE.Line(
    trailGeo,
    new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.45
    })
  );
  trailLine.frustumCulled = false;
  scene.add(trailLine);
  trailLines.push(trailLine);

  planetObjects.push({
    data,
    mesh,
    cloudMesh,
    anchor,
    orbit: orbitLine,
    angle: startAngle,
    a,
    trailHistory: [],
    trailGeo,
    trailMax
  });
});

const earthObj = planetObjects[2];
const moonData = {
  name: 'Moon',
  color: '#cbd5e1',
  type: 'Natural Satellite',
  au: 0.00257,
  period: 27.32,
  rot: 27.32,
  r: 0.44,
  diameter: '3,474 km',
  temp: '-20 °C',
  moons: 'Orbits Earth',
  desc: 'Earth\'s sole natural satellite, orbiting at an average distance of 384,400 km and stabilizing Earth\'s axial tilt.'
};

const moonIncGroup = new THREE.Group();
moonIncGroup.rotation.z = THREE.MathUtils.degToRad(5.14);
earthObj.anchor.add(moonIncGroup);

const moonDist = 3.8;
const moonAnchor = new THREE.Group();
moonAnchor.position.set(moonDist, 0, 0);
moonIncGroup.add(moonAnchor);

const moonOrbitPoints = [];
for (let i = 0; i <= 128; i++) {
  const theta = (i / 128) * Math.PI * 2;
  moonOrbitPoints.push(new THREE.Vector3(Math.cos(theta) * moonDist, 0, Math.sin(theta) * moonDist));
}
const moonOrbitLine = new THREE.LineLoop(
  new THREE.BufferGeometry().setFromPoints(moonOrbitPoints),
  new THREE.LineBasicMaterial({
    color: 0x64748b,
    transparent: true,
    opacity: 0.18
  })
);
moonIncGroup.add(moonOrbitLine);

const moon = new THREE.Mesh(
  new THREE.SphereGeometry(moonData.r, 32, 32),
  new THREE.MeshStandardMaterial({
    map: loadTexture('moon', true, true),
    bumpMap: loadTexture('moon', false, false),
    bumpScale: 0.02,
    roughness: 0.92
  })
);
moon.userData.body = moonData;
moonAnchor.add(moon);
clickable.push(moon);

const moonLabel = createLabel('Moon', true);
moonLabel.position.set(0, moonData.r + 1.05, 0);
moonAnchor.add(moonLabel);
labelSprites.push(moonLabel);

const moonObj = {
  data: moonData,
  mesh: moon,
  anchor: moonAnchor,
  orbit: moonOrbitLine,
  angle: 0.6
};

function createBelt(count, minR, maxR, spreadY, colorHex, size) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = THREE.MathUtils.randFloat(minR, maxR);
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const points = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color: colorHex,
      size,
      transparent: true,
      opacity: 0.75
    })
  );
  scene.add(points);
  return points;
}

const asteroidBelt = createBelt(5500, 39.0, 44.5, 0.85, 0xa89984, 0.16);
const kuiperBelt = createBelt(6500, 212, 285, 8.0, 0x64748b, 0.35);

const cometGroup = new THREE.Group();
scene.add(cometGroup);

const cometHead = new THREE.Mesh(
  new THREE.SphereGeometry(0.45, 16, 16),
  new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
);
cometGroup.add(cometHead);

const tailGeo = new THREE.ConeGeometry(1.4, 24, 24, 1, true);
tailGeo.translate(0, -12, 0);
tailGeo.rotateX(Math.PI / 2);
const cometTail = new THREE.Mesh(
  tailGeo,
  new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.32,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  })
);
cometGroup.add(cometTail);

let cometAngle = 1.2;

function solveKepler(M, e) {
  let E = M;
  for (let i = 0; i < 8; i++) {
    E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  }
  return E;
}

let trackedTarget = null;
let followEnabled = true;
let previousTargetPos = new THREE.Vector3(0, 0, 0);

const navContainer = document.getElementById('planetNav');
const allNavItems = [
  { name: 'Sun', color: '#fb923c', obj: null },
  ...planetObjects.map(p => ({ name: p.data.name, color: p.data.color, obj: p })),
  { name: 'Moon', color: '#cbd5e1', obj: moonObj }
];

allNavItems.forEach((item, idx) => {
  const btn = document.createElement('button');
  btn.className = 'nav-pill' + (idx === 0 ? ' active' : '');
  btn.dataset.name = item.name;
  btn.innerHTML = `<span class="dot" style="background:${item.color};box-shadow:0 0 8px ${item.color}"></span>${item.name}`;
  btn.onclick = () => selectBody(item.obj);
  navContainer.appendChild(btn);
});

function updateInfoUI(bodyData) {
  document.getElementById('pName').textContent = (bodyData.icon ? bodyData.icon + ' ' : '') + bodyData.name;
  document.getElementById('pType').textContent = bodyData.type;
  document.getElementById('pDesc').textContent = bodyData.desc;

  const statsEl = document.getElementById('pStats');
  if (bodyData.name === 'The Sun') {
    statsEl.innerHTML = `
      <div class="stat-box"><span class="stat-label">Diameter</span><span class="stat-val">${bodyData.diameter}</span></div>
      <div class="stat-box"><span class="stat-label">Surface Temp</span><span class="stat-val">${bodyData.temp}</span></div>
      <div class="stat-box"><span class="stat-label">Rotation</span><span class="stat-val">${bodyData.rot} days</span></div>
      <div class="stat-box"><span class="stat-label">Age</span><span class="stat-val">${bodyData.age}</span></div>
    `;
  } else {
    statsEl.innerHTML = `
      <div class="stat-box"><span class="stat-label">Distance</span><span class="stat-val">${bodyData.au} AU</span></div>
      <div class="stat-box"><span class="stat-label">Orbital Period</span><span class="stat-val">${bodyData.period.toLocaleString()} d</span></div>
      <div class="stat-box"><span class="stat-label">Mean Temp</span><span class="stat-val">${bodyData.temp}</span></div>
      <div class="stat-box"><span class="stat-label">Moons</span><span class="stat-val">${bodyData.moons}</span></div>
    `;
  }

  document.querySelectorAll('.nav-pill').forEach(pill => {
    const targetName = bodyData.name === 'The Sun' ? 'Sun' : bodyData.name;
    pill.classList.toggle('active', pill.dataset.name === targetName);
  });

  planetObjects.forEach(p => {
    p.orbit.material.opacity = (p.data.name === bodyData.name) ? 0.48 : 0.14;
  });
  moonOrbitLine.material.opacity = (bodyData.name === 'Moon' || bodyData.name === 'Earth') ? 0.35 : 0.15;
}

function selectBody(planetObj) {
  trackedTarget = planetObj;
  followEnabled = true;
  document.getElementById('followBtn').textContent = '🎯 Tracking: ON';

  if (!planetObj) {
    updateInfoUI(sunData);
    previousTargetPos.set(0, 0, 0);
    controls.target.set(0, 0, 0);
    camera.position.set(0, 85, 195);
    return;
  }

  updateInfoUI(planetObj.data);
  const worldPos = new THREE.Vector3();
  planetObj.anchor.getWorldPosition(worldPos);
  previousTargetPos.copy(worldPos);

  const dist = Math.max(planetObj.data.r * 5.2, 10);
  const offset = new THREE.Vector3(dist, dist * 0.55, dist * 1.15);
  controls.target.copy(worldPos);
  camera.position.copy(worldPos).add(offset);
}

let playing = true;
let speed = 1;
let showOrbits = true;
let showTrails = true;
let showLabels = true;
let bloomEnabled = true;
let elapsedSimDays = 0;

const clock = new THREE.Clock();
const dateDisplay = document.getElementById('simDate');

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  if (twinklingStarSystem) {
    const { brightStars, baseColors, twinklePhases, twinkleSpeeds, brightCount } = twinklingStarSystem;
    const colAttr = brightStars.geometry.attributes.color;
    for (let i = 0; i < brightCount; i++) {
      const shimmer = 0.68 + 0.32 * Math.sin(elapsed * twinkleSpeeds[i] + twinklePhases[i]);
      const c = baseColors[i];
      colAttr.setXYZ(i, c.r * shimmer, c.g * shimmer, c.b * shimmer);
    }
    colAttr.needsUpdate = true;
  }

  if (playing) {
    const days = dt * 24 * speed;
    elapsedSimDays += days;
    dateDisplay.textContent = `EPOCH: J2000 · DAY ${Math.floor(elapsedSimDays).toLocaleString()}`;

    sun.rotation.y += dt * 0.08;
    const pulse = 17 + Math.sin(elapsed * 2.0) * 0.4;
    sunCorona.scale.set(pulse, pulse, 1);

    planetObjects.forEach(obj => {
      const { data, mesh, cloudMesh, anchor, a, trailHistory, trailGeo, trailMax } = obj;

      obj.angle += ((2 * Math.PI) / data.period) * days;
      const E = solveKepler(obj.angle, data.e);
      anchor.position.copy(orbitPosition(a, data.e, E));

      const spinStep = (days / data.rot) * 0.035;
      mesh.rotation.y += spinStep;
      if (cloudMesh) {
        cloudMesh.rotation.y += spinStep * 1.25;
      }

      const worldPos = new THREE.Vector3();
      anchor.getWorldPosition(worldPos);
      trailHistory.unshift(worldPos.clone());
      if (trailHistory.length > trailMax) trailHistory.pop();

      const posAttr = trailGeo.attributes.position;
      for (let i = 0; i < trailMax; i++) {
        const pt = trailHistory[i] || worldPos;
        posAttr.setXYZ(i, pt.x, pt.y, pt.z);
      }
      posAttr.needsUpdate = true;
    });

    moonObj.angle += ((2 * Math.PI) / moonData.period) * days;
    moonAnchor.position.set(
      Math.cos(moonObj.angle) * moonDist,
      0,
      Math.sin(moonObj.angle) * moonDist
    );
    moon.rotation.y = -moonObj.angle;

    asteroidBelt.rotation.y += dt * 0.012 * speed;
    kuiperBelt.rotation.y += dt * 0.003 * speed;

    cometAngle += dt * 0.14 * Math.min(speed, 10);
    const cometA = 115;
    const cometE = 0.86;
    const cE = solveKepler(cometAngle, cometE);
    const cPos = orbitPosition(cometA, cometE, cE);

    cPos.applyAxisAngle(new THREE.Vector3(1, 0, 0.5).normalize(), 0.42);
    cometGroup.position.copy(cPos);
    cometGroup.lookAt(0, 0, 0);
    const sunDist = cPos.length();
    const tailScale = THREE.MathUtils.clamp(38 / sunDist, 0.2, 2.2);
    cometTail.scale.set(1, 1, tailScale);
  }

  if (trackedTarget && followEnabled) {
    const currentPos = new THREE.Vector3();
    trackedTarget.anchor.getWorldPosition(currentPos);
    const deltaMove = currentPos.clone().sub(previousTargetPos);

    camera.position.add(deltaMove);
    controls.target.add(deltaMove);
    previousTargetPos.copy(currentPos);
  }

  controls.update();

  if (bloomEnabled) {
    composer.render();
  } else {
    renderer.render(scene, camera);
  }
}

window.onload = () => {
  animate();
};

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downPos = { x: 0, y: 0 };

renderer.domElement.addEventListener('pointerdown', (e) => {
  downPos = { x: e.clientX, y: e.clientY };
});

renderer.domElement.addEventListener('pointerup', (e) => {
  if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;

  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(clickable, false);

  if (!hits.length) return;
  const hitMesh = hits[0].object;

  if (hitMesh === sun) {
    selectBody(null);
  } else if (hitMesh === moon) {
    selectBody(moonObj);
  } else {
    const found = planetObjects.find(p => p.mesh === hitMesh);
    if (found) selectBody(found);
  }
});

window.togglePlay = () => {
  playing = !playing;
  document.getElementById('playBtn').textContent = playing ? '⏸ Pause' : '▶ Play';
};

window.changeSpeed = () => {
  const speeds = [1, 5, 20, 50];
  const nextIdx = (speeds.indexOf(speed) + 1) % speeds.length;
  speed = speeds[nextIdx];
  document.getElementById('speed-val').textContent = speed + 'x';
};

window.toggleOrbits = () => {
  showOrbits = !showOrbits;
  planetObjects.forEach(p => { p.orbit.visible = showOrbits; });
  moonOrbitLine.visible = showOrbits;
  const btn = document.getElementById('orbitBtn');
  btn.textContent = showOrbits ? 'Orbits: ON' : 'Orbits: OFF';
  btn.classList.toggle('active-toggle', showOrbits);
};

window.toggleTrails = () => {
  showTrails = !showTrails;
  trailLines.forEach(t => { t.visible = showTrails; });
  const btn = document.getElementById('trailBtn');
  btn.textContent = showTrails ? 'Trails: ON' : 'Trails: OFF';
  btn.classList.toggle('active-toggle', showTrails);
};

window.toggleLabels = () => {
  showLabels = !showLabels;
  labelSprites.forEach(l => { l.visible = showLabels; });
  const btn = document.getElementById('labelBtn');
  btn.textContent = showLabels ? 'Labels: ON' : 'Labels: OFF';
  btn.classList.toggle('active-toggle', showLabels);
};

window.toggleBloom = () => {
  bloomEnabled = !bloomEnabled;
  document.getElementById('bloomBtn').classList.toggle('active-toggle', bloomEnabled);
};

window.toggleFollow = () => {
  followEnabled = !followEnabled;
  document.getElementById('followBtn').textContent = followEnabled ? '🎯 Tracking: ON' : '🎯 Tracking: OFF';
};

window.resetCamera = () => {
  trackedTarget = null;
  updateInfoUI(sunData);
  camera.position.set(0, 115, 245);
  controls.target.set(0, 0, 0);
  controls.update();
};

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
  bloomPass.resolution.set(window.innerWidth, window.innerHeight);
});

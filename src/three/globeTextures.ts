import * as THREE from 'three';
import { feature } from 'topojson-client';
import worldLand from 'world-atlas/land-110m.json';

type LonLat = [number, number];
interface LandGeometry {
  type: 'Polygon' | 'MultiPolygon';
  coordinates: LonLat[][] | LonLat[][][];
}
interface LandFeatureCollection {
  type: 'FeatureCollection';
  features: Array<{ geometry: LandGeometry | null }>;
}

export interface GlobeTextureSet {
  albedoMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

const TEX_W = 2048;
const TEX_H = 1024;

function lonLatToCanvas(lng: number, lat: number): [number, number] {
  const x = ((lng + 180) / 360) * TEX_W;
  const y = ((90 - lat) / 180) * TEX_H;
  return [x, y];
}

/** Deterministic pseudo-random noise for stone relief grain */
function hash2(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function drawPolygonPath(ctx: CanvasRenderingContext2D, rings: LonLat[][]) {
  for (const ring of rings) {
    if (!ring.length) continue;
    let prevX = 0;
    for (let i = 0; i < ring.length; i++) {
      const [lng, lat] = ring[i];
      const [x, y] = lonLatToCanvas(lng, lat);
      if (i === 0) {
        ctx.moveTo(x, y);
      } else if (Math.abs(x - prevX) > TEX_W * 0.5) {
        // Avoid horizontal seam streaks across the antimeridian
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
      prevX = x;
    }
    ctx.closePath();
  }
}

function traceLandFeatures(ctx: CanvasRenderingContext2D, land: LandFeatureCollection) {
  ctx.beginPath();
  for (const feat of land.features) {
    const geom = feat.geometry;
    if (!geom) continue;
    if (geom.type === 'Polygon') {
      drawPolygonPath(ctx, geom.coordinates as LonLat[][]);
    } else if (geom.type === 'MultiPolygon') {
      for (const poly of geom.coordinates as LonLat[][][]) {
        drawPolygonPath(ctx, poly);
      }
    }
  }
}

/**
 * Generates high-resolution carved-stone & sandstone archaeological relief maps
 * from accurate bundled GeoJSON land vector data. Zero network fetches.
 */
export function createGlobeTextures(maxAnisotropy: number = 4): GlobeTextureSet {
  const topology = worldLand as unknown as Parameters<typeof feature>[0] & {
    objects: { land: Parameters<typeof feature>[1] };
  };
  const land = feature(topology, topology.objects.land) as unknown as LandFeatureCollection;

  // --- 1. ALBEDO (Ancient obsidian sea + carved sandstone continents) ---
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = TEX_W;
  albedoCanvas.height = TEX_H;
  const ctx = albedoCanvas.getContext('2d')!;

  // Deep museum charcoal-slate ocean with subtle latitude warmth
  const seaGrad = ctx.createLinearGradient(0, 0, 0, TEX_H);
  seaGrad.addColorStop(0, '#0F1315');
  seaGrad.addColorStop(0.28, '#14191B');
  seaGrad.addColorStop(0.5, '#171C1E');
  seaGrad.addColorStop(0.72, '#14191B');
  seaGrad.addColorStop(1, '#0E1113');
  ctx.fillStyle = seaGrad;
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  // Subtle engraved cartographic graticule lines over ocean
  ctx.save();
  ctx.lineWidth = 0.8;
  for (let lng = -180; lng <= 180; lng += 15) {
    const [x] = lonLatToCanvas(lng, 0);
    ctx.strokeStyle = lng % 30 === 0 ? 'rgba(214, 173, 96, 0.10)' : 'rgba(214, 173, 96, 0.045)';
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, TEX_H);
    ctx.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const [, y] = lonLatToCanvas(0, lat);
    ctx.strokeStyle =
      lat === 0
        ? 'rgba(214, 173, 96, 0.18)'
        : lat % 30 === 0
          ? 'rgba(214, 173, 96, 0.09)'
          : 'rgba(214, 173, 96, 0.04)';
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(TEX_W, y);
    ctx.stroke();
  }
  ctx.restore();

  // Subtle bathymetric halo around continents
  ctx.save();
  traceLandFeatures(ctx, land);
  ctx.lineJoin = 'round';
  ctx.lineWidth = 14;
  ctx.strokeStyle = 'rgba(38, 49, 46, 0.35)';
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.strokeStyle = 'rgba(9, 37, 29, 0.55)';
  ctx.stroke();
  ctx.restore();

  // Sandstone land fill with warm archaeological gradient
  ctx.save();
  traceLandFeatures(ctx, land);
  ctx.clip();

  const landGrad = ctx.createLinearGradient(0, 0, 0, TEX_H);
  landGrad.addColorStop(0, '#5A5043');
  landGrad.addColorStop(0.25, '#7A6247');
  landGrad.addColorStop(0.45, '#967650');
  landGrad.addColorStop(0.65, '#7F6445');
  landGrad.addColorStop(0.85, '#5E4D3B');
  landGrad.addColorStop(1, '#4C4339');
  ctx.fillStyle = landGrad;
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  // Subtle highlight glow over the historical prophetic core (Nile, Levant, Arabia, Mesopotamia)
  const [coreX, coreY] = lonLatToCanvas(39, 27);
  const coreGlow = ctx.createRadialGradient(coreX, coreY, 10, coreX, coreY, 210);
  coreGlow.addColorStop(0, 'rgba(214, 173, 96, 0.28)');
  coreGlow.addColorStop(0.55, 'rgba(182, 140, 82, 0.14)');
  coreGlow.addColorStop(1, 'rgba(182, 140, 82, 0)');
  ctx.fillStyle = coreGlow;
  ctx.fillRect(0, 0, TEX_W, TEX_H);

  // Subtle emerald shading around fertile corridors (Nile & Fertile Crescent)
  const [nileX, nileY] = lonLatToCanvas(31.2, 30.0);
  const nileGrad = ctx.createRadialGradient(nileX, nileY, 2, nileX, nileY, 44);
  nileGrad.addColorStop(0, 'rgba(18, 72, 54, 0.35)');
  nileGrad.addColorStop(1, 'rgba(18, 72, 54, 0)');
  ctx.fillStyle = nileGrad;
  ctx.fillRect(nileX - 50, nileY - 50, 100, 100);

  const [fcX, fcY] = lonLatToCanvas(40.5, 34.5);
  const fcGrad = ctx.createRadialGradient(fcX, fcY, 4, fcX, fcY, 64);
  fcGrad.addColorStop(0, 'rgba(18, 66, 49, 0.3)');
  fcGrad.addColorStop(1, 'rgba(18, 66, 49, 0)');
  ctx.fillStyle = fcGrad;
  ctx.fillRect(fcX - 70, fcY - 70, 140, 140);

  // Carved stone mineral speckles & subtle relief patches
  for (let i = 0; i < 12000; i++) {
    const px = hash2(i, 1.3) * TEX_W;
    const py = hash2(i, 7.9) * TEX_H;
    const r = 0.7 + hash2(i, 3.7) * 2.1;
    const dark = hash2(i, 5.1) > 0.5;
    ctx.fillStyle = dark ? 'rgba(32, 24, 16, 0.14)' : 'rgba(235, 210, 168, 0.11)';
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle continental graticule lines etched softly into the stone
  ctx.lineWidth = 0.6;
  ctx.strokeStyle = 'rgba(42, 32, 20, 0.16)';
  for (let lng = -180; lng <= 180; lng += 30) {
    const [x] = lonLatToCanvas(lng, 0);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, TEX_H);
    ctx.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const [, y] = lonLatToCanvas(0, lat);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(TEX_W, y);
    ctx.stroke();
  }
  ctx.restore();

  // Crisp engraved brass coastline edge
  ctx.save();
  traceLandFeatures(ctx, land);
  ctx.lineJoin = 'round';
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = 'rgba(214, 173, 96, 0.52)';
  ctx.stroke();
  ctx.restore();

  // --- 2. BUMP MAP (Raised carved relief continents) ---
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = TEX_W;
  bumpCanvas.height = TEX_H;
  const bCtx = bumpCanvas.getContext('2d')!;

  bCtx.fillStyle = '#181818';
  bCtx.fillRect(0, 0, TEX_W, TEX_H);

  // Beveled continental shelf
  bCtx.save();
  traceLandFeatures(bCtx, land);
  bCtx.lineJoin = 'round';
  bCtx.lineWidth = 8;
  bCtx.strokeStyle = '#606060';
  bCtx.stroke();
  bCtx.fillStyle = '#B8B8B8';
  bCtx.fill();
  bCtx.restore();

  // Tactile stone texture & elevated mountain hints inside landmasses
  bCtx.save();
  traceLandFeatures(bCtx, land);
  bCtx.clip();
  const ridgePatches: Array<[number, number, number]> = [
    [39.5, 22, 65], // Hijaz / Sarawat highlands
    [43, 35, 80], // Zagros / Anatolian highlands
    [35.5, 32, 35], // Levantine ridge
    [52, 34, 70], // Iranian plateau
    [82, 31, 120], // Himalayas / Tibet
    [12, 46, 55], // Alps
    [-70, -18, 90], // Andes
    [-110, 42, 95], // Rockies
    [39, 9, 55], // Ethiopian highlands
  ];
  for (const [lng, lat, rad] of ridgePatches) {
    const [rx, ry] = lonLatToCanvas(lng, lat);
    const rg = bCtx.createRadialGradient(rx, ry, 2, rx, ry, rad);
    rg.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
    rg.addColorStop(1, 'rgba(255, 255, 255, 0)');
    bCtx.fillStyle = rg;
    bCtx.beginPath();
    bCtx.arc(rx, ry, rad, 0, Math.PI * 2);
    bCtx.fill();
  }
  for (let i = 0; i < 10000; i++) {
    const px = hash2(i, 11.7) * TEX_W;
    const py = hash2(i, 2.9) * TEX_H;
    const v = hash2(i, 9.1) > 0.5 ? 235 : 145;
    bCtx.fillStyle = `rgba(${v},${v},${v},0.16)`;
    bCtx.fillRect(px, py, 2.2, 2.2);
  }
  bCtx.restore();

  // --- 3. ROUGHNESS MAP (Satin obsidian ocean vs matte carved sandstone) ---
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = TEX_W;
  roughCanvas.height = TEX_H;
  const rCtx = roughCanvas.getContext('2d')!;

  rCtx.fillStyle = '#585858'; // Slightly reflective dark stone ocean (~0.35 roughness)
  rCtx.fillRect(0, 0, TEX_W, TEX_H);

  rCtx.save();
  traceLandFeatures(rCtx, land);
  rCtx.fillStyle = '#DCDCDC'; // Matte carved sandstone land (~0.86 roughness)
  rCtx.fill();
  rCtx.restore();

  const albedoMap = new THREE.CanvasTexture(albedoCanvas);
  albedoMap.colorSpace = THREE.SRGBColorSpace;
  albedoMap.anisotropy = maxAnisotropy;
  albedoMap.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.anisotropy = maxAnisotropy;
  bumpMap.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.anisotropy = maxAnisotropy;
  roughnessMap.needsUpdate = true;

  return {
    albedoMap,
    bumpMap,
    roughnessMap,
    dispose: () => {
      albedoMap.dispose();
      bumpMap.dispose();
      roughnessMap.dispose();
    },
  };
}

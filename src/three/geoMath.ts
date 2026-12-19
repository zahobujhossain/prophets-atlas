import * as THREE from 'three';
import { Prophet } from '../types/atlas';

export const GLOBE_RADIUS = 2.0;

/**
 * Converts geographic latitude/longitude (degrees) into a 3D point on a Three.js
 * SphereGeometry using the exact equirectangular UV orientation (flipY = true).
 */
export function latLngToVector3(
  lat: number,
  lng: number,
  radius: number = GLOBE_RADIUS,
): THREE.Vector3 {
  const phi = (lng + 180) * (Math.PI / 180);
  const theta = (90 - lat) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(theta) * Math.cos(phi),
    radius * Math.cos(theta),
    radius * Math.sin(theta) * Math.sin(phi),
  );
}

/**
 * Builds an orientation quaternion whose local +Y axis points outward along the
 * surface normal at the given latitude/longitude.
 */
export function surfaceQuaternion(lat: number, lng: number): THREE.Quaternion {
  const normal = latLngToVector3(lat, lng, 1).normalize();
  return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
}

export interface PositionedMarker {
  prophet: Prophet;
  displayLat: number;
  displayLng: number;
  anchorLat: number;
  anchorLng: number;
  isClustered: boolean;
}

/**
 * Keeps authentic anchor coordinates untouched while gently fanning markers that
 * share the exact same city coordinate (e.g. Makkah or Jerusalem) so each pin
 * remains individually legible and clickable on the 3D globe.
 */
export function computeMarkerPositions(prophets: Prophet[]): PositionedMarker[] {
  const mapped = prophets.filter(
    (p) => typeof p.location.lat === 'number' && typeof p.location.lng === 'number',
  );

  // Group prophets closely sharing the same anchor city (e.g. Makkah or Jerusalem)
  const groups: Prophet[][] = [];
  for (const prophet of mapped) {
    const lat = prophet.location.lat!;
    const lng = prophet.location.lng!;
    let bestGroup: Prophet[] | null = null;
    let bestDist = 0.14;
    for (const group of groups) {
      const ref = group[0];
      const d = Math.hypot(ref.location.lat! - lat, ref.location.lng! - lng);
      if (d < bestDist) {
        bestDist = d;
        bestGroup = group;
      }
    }
    if (bestGroup) bestGroup.push(prophet);
    else groups.push([prophet]);
  }

  const results: PositionedMarker[] = [];
  for (const group of groups) {
    if (group.length === 1) {
      const p = group[0];
      results.push({
        prophet: p,
        displayLat: p.location.lat!,
        displayLng: p.location.lng!,
        anchorLat: p.location.lat!,
        anchorLng: p.location.lng!,
        isClustered: false,
      });
    } else {
      const radiusDeg = group.length === 2 ? 0.58 : group.length === 3 ? 0.78 : 0.92;
      group.forEach((p, idx) => {
        const angle = (idx / group.length) * Math.PI * 2 + Math.PI / 6;
        const offsetLat = Math.sin(angle) * radiusDeg * 0.85;
        const offsetLng = Math.cos(angle) * radiusDeg;
        results.push({
          prophet: p,
          displayLat: p.location.lat! + offsetLat,
          displayLng: p.location.lng! + offsetLng,
          anchorLat: p.location.lat!,
          anchorLng: p.location.lng!,
          isClustered: true,
        });
      });
    }
  }
  return results;
}

/**
 * Generates an elevated great-circle arc curve between two lat/lng coordinates.
 */
export function buildGreatCircleCurve(
  from: [number, number],
  to: [number, number],
  radius: number = GLOBE_RADIUS,
): THREE.CatmullRomCurve3 {
  const start = latLngToVector3(from[0], from[1], 1).normalize();
  const end = latLngToVector3(to[0], to[1], 1).normalize();
  const angle = Math.acos(THREE.MathUtils.clamp(start.dot(end), -1, 1));
  const peakHeight = 0.08 + Math.min(angle * 0.28, 0.34);

  const segments = 44;
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = new THREE.Vector3().copy(start).lerp(end, t).normalize();
    const elevation = radius + 0.018 + Math.sin(t * Math.PI) * peakHeight;
    p.multiplyScalar(elevation);
    points.push(p);
  }
  return new THREE.CatmullRomCurve3(points);
}

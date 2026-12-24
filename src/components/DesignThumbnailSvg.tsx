import React from 'react';
import { GRID_COLS, GRID_HALF_COLS, GRID_ROWS } from '../data/symmetryDesigns';
import type { HalfGridPoint, SymmetryDesign } from '../data/symmetryDesigns';

interface DesignThumbnailSvgProps {
  design: SymmetryDesign;
  size?: number;
}

function toPolylinePoints(points: readonly HalfGridPoint[], sign: -1 | 1): string {
  return points
    .map(([d, y]) => `${(GRID_HALF_COLS + sign * d).toFixed(2)},${y.toFixed(2)}`)
    .join(' ');
}

function toPolygonPoints(points: readonly HalfGridPoint[], sign: -1 | 1): string {
  return points
    .map(([d, y]) => `${(GRID_HALF_COLS + sign * d).toFixed(2)},${y.toFixed(2)}`)
    .join(' ');
}

/**
 * Compact pure-vector preview thumbnail for design picker cards in the sidebar.
 */
export function DesignThumbnailSvg({ design, size = 44 }: DesignThumbnailSvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={`0 0 ${GRID_COLS} ${GRID_ROWS}`}
      aria-hidden="true"
      className="block shrink-0"
    >
      {/* Subtle center symmetry guide */}
      <line
        x1={GRID_HALF_COLS}
        y1={1}
        x2={GRID_HALF_COLS}
        y2={GRID_ROWS - 1}
        stroke="#CBD5E1"
        strokeWidth={0.45}
        strokeDasharray="1.1 1.1"
      />

      {/* Mirrored flat color fills */}
      {design.colorRegions.map((region, idx) => (
        <g key={`fill-${idx}`}>
          <polygon points={toPolygonPoints(region.points, -1)} fill={region.fill} />
          <polygon points={toPolygonPoints(region.points, 1)} fill={region.fill} />
        </g>
      ))}

      {/* Mirrored outline paths */}
      {design.outlinePaths.map((path, idx) => (
        <g key={`out-${idx}`}>
          <polyline
            points={toPolylinePoints(path, -1)}
            fill="none"
            stroke="#1E293B"
            strokeWidth={0.62}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points={toPolylinePoints(path, 1)}
            fill="none"
            stroke="#1E293B"
            strokeWidth={0.62}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}

      {/* Mirrored detail paths */}
      {design.detailPaths.map((path, idx) => (
        <g key={`det-${idx}`}>
          <polyline
            points={toPolylinePoints(path, -1)}
            fill="none"
            stroke="#1E293B"
            strokeWidth={0.42}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points={toPolylinePoints(path, 1)}
            fill="none"
            stroke="#1E293B"
            strokeWidth={0.42}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
    </svg>
  );
}

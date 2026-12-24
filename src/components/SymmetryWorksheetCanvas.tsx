import React from 'react';
import {
  GRID_COLS,
  GRID_HALF_COLS,
  GRID_ROWS,
  type HalfGridPoint,
  type SymmetryDesign,
} from '../data/symmetryDesigns';
import type {
  AxisStyle,
  HostTier,
  MirrorMode,
  PaperConfig,
  ReferencePosition,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white grid for everyday low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#94A3B8]'],
  },
  {
    id: 'classroom-pastel',
    name: 'Classroom Pastel',
    description: 'Soft warm paper, sky-blue grid & coral symmetry axis',
    isPro: true,
    swatchClasses: ['bg-[#EDF5FC]', 'bg-[#DC664D]', 'bg-[#6899C8]'],
  },
  {
    id: 'engineering-blueprint',
    name: 'Engineering Blueprint',
    description: 'Drafting-blue grid with A–R & 1–18 coordinate labels',
    isPro: true,
    swatchClasses: ['bg-[#F3F8FD]', 'bg-[#12355B]', 'bg-[#7EA6D4]'],
  },
  {
    id: 'warm-studio',
    name: 'Warm Studio',
    description: 'Cream studio paper, terracotta axis & classic serif title',
    isPro: true,
    swatchClasses: ['bg-[#FAF5EE]', 'bg-[#B85D3B]', 'bg-[#3A2B24]'],
  },
];

interface SheetThemePalette {
  pageFill: string;
  frameStroke: string | null;
  frameWidth: number;
  innerFrameStroke: string | null;
  headerBandFill: string | null;
  headerBandStroke: string | null;
  gridBgFill: string;
  gridOuterStroke: string;
  gridLineStroke: string;
  gridDotFill: string;
  axisStroke: string;
  artStroke: string;
  tracingStroke: string;
  headingFill: string;
  subtitleFill: string;
  mutedTextFill: string;
  nameLineStroke: string;
  guideCardFill: string;
  guideCardStroke: string;
  coordFill: string;
  titleFont: string;
  bodyFont: string;
  metaFont: string;
}

const SHEET_PALETTES: Record<ThemeId, SheetThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    frameStroke: null,
    frameWidth: 0,
    innerFrameStroke: null,
    headerBandFill: null,
    headerBandStroke: null,
    gridBgFill: '#FFFFFF',
    gridOuterStroke: '#52525B',
    gridLineStroke: '#A1A1AA',
    gridDotFill: '#3F3F46',
    axisStroke: '#111111',
    artStroke: '#111111',
    tracingStroke: '#9CA3AF',
    headingFill: '#111111',
    subtitleFill: '#52525B',
    mutedTextFill: '#71717A',
    nameLineStroke: '#A1A1AA',
    guideCardFill: '#FFFFFF',
    guideCardStroke: '#E4E4E7',
    coordFill: '#71717A',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
  },
  'classroom-pastel': {
    pageFill: '#FFFDF9',
    frameStroke: '#D5E5F4',
    frameWidth: 1.25,
    innerFrameStroke: null,
    headerBandFill: '#EDF5FC',
    headerBandStroke: '#CFE1F2',
    gridBgFill: '#FFFFFF',
    gridOuterStroke: '#6B96C2',
    gridLineStroke: '#C2D7EC',
    gridDotFill: '#6B96C2',
    axisStroke: '#DC664D',
    artStroke: '#1E293B',
    tracingStroke: '#A6BDD6',
    headingFill: '#1E3A5F',
    subtitleFill: '#4B6584',
    mutedTextFill: '#64748B',
    nameLineStroke: '#B8CFE5',
    guideCardFill: '#F7FAFD',
    guideCardStroke: '#D5E5F4',
    coordFill: '#6B96C2',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Helvetica", Arial, sans-serif',
  },
  'engineering-blueprint': {
    pageFill: '#F7FAFE',
    frameStroke: '#12355B',
    frameWidth: 1.25,
    innerFrameStroke: '#9BBBE0',
    headerBandFill: null,
    headerBandStroke: null,
    gridBgFill: '#F0F6FC',
    gridOuterStroke: '#255282',
    gridLineStroke: '#9BBBE0',
    gridDotFill: '#3B6EA5',
    axisStroke: '#12355B',
    artStroke: '#0F2947',
    tracingStroke: '#7FA5CF',
    headingFill: '#12355B',
    subtitleFill: '#3A5A7E',
    mutedTextFill: '#537396',
    nameLineStroke: '#8CAED5',
    guideCardFill: '#FFFFFF',
    guideCardStroke: '#B4CCE6',
    coordFill: '#3A5A7E',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'warm-studio': {
    pageFill: '#FAF5EE',
    frameStroke: '#C8B49B',
    frameWidth: 1.25,
    innerFrameStroke: '#DFD2C0',
    headerBandFill: null,
    headerBandStroke: null,
    gridBgFill: '#FFFDF9',
    gridOuterStroke: '#8F7B64',
    gridLineStroke: '#D9CBB7',
    gridDotFill: '#9B866E',
    axisStroke: '#B85D3B',
    artStroke: '#3A2B24',
    tracingStroke: '#BCA992',
    headingFill: '#3A2B24',
    subtitleFill: '#6E5648',
    mutedTextFill: '#877061',
    nameLineStroke: '#C7B6A0',
    guideCardFill: '#FFFDF9',
    guideCardStroke: '#DFD2C0',
    coordFill: '#877061',
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Times", Georgia, serif',
  },
};

const COLUMN_LABELS = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I',
  'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R',
];

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

function getAxisDashArray(style: AxisStyle): string | undefined {
  if (style === 'dashed') return '7 5';
  if (style === 'dash-dot') return '9 4 2 4';
  return undefined;
}

function mapHalfGridPoint(
  point: HalfGridPoint,
  side: 'given' | 'mirror',
  mirrorMode: MirrorMode,
  originX: number,
  originY: number,
  cellSize: number
): [number, number] {
  const [d, y] = point;
  if (mirrorMode === 'horizontal-fold') {
    const px = originX + y * cellSize;
    const py =
      side === 'given'
        ? originY + (GRID_HALF_COLS - d) * cellSize
        : originY + (GRID_HALF_COLS + d) * cellSize;
    return [px, py];
  }

  const isGivenLeft = mirrorMode === 'complete-right';
  const drawLeft = (side === 'given' && isGivenLeft) || (side === 'mirror' && !isGivenLeft);
  const px = drawLeft
    ? originX + (GRID_HALF_COLS - d) * cellSize
    : originX + (GRID_HALF_COLS + d) * cellSize;
  const py = originY + y * cellSize;
  return [px, py];
}

function formatPoints(
  points: readonly HalfGridPoint[],
  side: 'given' | 'mirror',
  mirrorMode: MirrorMode,
  originX: number,
  originY: number,
  cellSize: number
): string {
  return points
    .map((pt) => {
      const [px, py] = mapHalfGridPoint(pt, side, mirrorMode, originX, originY, cellSize);
      return `${px.toFixed(2)},${py.toFixed(2)}`;
    })
    .join(' ');
}

/**
 * Renders the full colored symmetric reference illustration inside a target square box.
 */
function renderColoredReferenceArtwork(
  design: SymmetryDesign,
  boxX: number,
  boxY: number,
  boxSize: number,
  mirrorMode: MirrorMode,
  artStroke: string
) {
  // Fit a 21-unit virtual square (-1.5 .. 19.5) so accent marks have comfortable breathing room
  const span = 21;
  const unit = boxSize / span;
  const originX = boxX + 1.5 * unit;
  const originY = boxY + 1.5 * unit;
  const outlineWidth = Math.max(0.75, unit * 0.25);
  const detailWidth = Math.max(0.55, unit * 0.18);
  const accentWidth = Math.max(1.2, unit * 0.42);

  const sides: ('given' | 'mirror')[] = ['given', 'mirror'];

  return (
    <g>
      {/* Layered flat color fills (both mirrored halves) */}
      {design.colorRegions.map((region, rIdx) => (
        <g key={`ref-fill-${rIdx}`}>
          {sides.map((side) => (
            <polygon
              key={side}
              points={formatPoints(region.points, side, mirrorMode, originX, originY, unit)}
              fill={region.fill}
            />
          ))}
        </g>
      ))}

      {/* Crisp dark outlines (both mirrored halves) */}
      {design.outlinePaths.map((path, pIdx) => (
        <g key={`ref-out-${pIdx}`}>
          {sides.map((side) => (
            <polyline
              key={side}
              points={formatPoints(path, side, mirrorMode, originX, originY, unit)}
              fill="none"
              stroke={artStroke}
              strokeWidth={outlineWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </g>
      ))}

      {/* Crisp internal details */}
      {design.detailPaths.map((path, dIdx) => (
        <g key={`ref-det-${dIdx}`}>
          {sides.map((side) => (
            <polyline
              key={side}
              points={formatPoints(path, side, mirrorMode, originX, originY, unit)}
              fill="none"
              stroke={artStroke}
              strokeWidth={detailWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </g>
      ))}

      {/* Optional playful flat-colored accent strokes */}
      {design.accentMarks?.map((mark, mIdx) => (
        <g key={`ref-acc-${mIdx}`}>
          {sides.map((side) => {
            const [x1, y1] = mapHalfGridPoint(
              mark.from,
              side,
              mirrorMode,
              originX,
              originY,
              unit
            );
            const [x2, y2] = mapHalfGridPoint(
              mark.to,
              side,
              mirrorMode,
              originX,
              originY,
              unit
            );
            return (
              <line
                key={side}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={mark.stroke}
                strokeWidth={accentWidth}
                strokeLinecap="round"
              />
            );
          })}
        </g>
      ))}
    </g>
  );
}

export interface SymmetryWorksheetCanvasProps {
  title: string;
  instructions: string;
  designs: readonly SymmetryDesign[];
  paper: PaperConfig;
  themeId: ThemeId;
  mirrorMode: MirrorMode;
  showGridDots: boolean;
  axisStyle: AxisStyle;
  showTracingGuide: boolean;
  showReferenceGuide: boolean;
  referencePosition: ReferencePosition;
  showNameDate: boolean;
  includeAnswerKey: boolean;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function getTotalSheetPageCount(
  designCount: number,
  includeAnswerKey: boolean
): number {
  const safeCount = Math.max(1, designCount);
  const answerKeyPages = includeAnswerKey ? Math.ceil(safeCount / 4) : 0;
  return safeCount + answerKeyPages;
}

export function SymmetryWorksheetCanvas({
  title,
  instructions,
  designs,
  paper,
  themeId,
  mirrorMode,
  showGridDots,
  axisStyle,
  showTracingGuide,
  showReferenceGuide,
  referencePosition,
  showNameDate,
  includeAnswerKey,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: SymmetryWorksheetCanvasProps) {
  const palette = SHEET_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;
  const isBlueprint = themeId === 'engineering-blueprint';
  const isPastel = themeId === 'classroom-pastel';

  const displayTitle = clampText(
    title || 'Complete the Symmetry Drawing & Color',
    52
  );
  const displayInstructions = clampText(
    instructions || 'Count the grid squares to mirror the other half, then color your drawing.',
    90
  );

  // Build Answer Key chunks (up to 4 completed grids per page)
  const answerKeyChunks: SymmetryDesign[][] = [];
  if (includeAnswerKey) {
    for (let i = 0; i < designs.length; i += 4) {
      answerKeyChunks.push(designs.slice(i, i + 4));
    }
  }

  const totalPages = designs.length + answerKeyChunks.length;
  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';
  const axisDashArray = getAxisDashArray(axisStyle);

  const renderPageBackdrop = () => (
    <>
      <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />
      {palette.frameStroke ? (
        <rect
          x={innerX - 8}
          y={innerY - 8}
          width={innerW + 16}
          height={innerH + 16}
          fill="none"
          stroke={palette.frameStroke}
          strokeWidth={palette.frameWidth}
        />
      ) : null}
      {palette.innerFrameStroke ? (
        <rect
          x={innerX - 4}
          y={innerY - 4}
          width={innerW + 8}
          height={innerH + 8}
          fill="none"
          stroke={palette.innerFrameStroke}
          strokeWidth={0.6}
        />
      ) : null}
    </>
  );

  const renderPageFooter = (leftLabel: string, pageNumber: number) => {
    const footerY = innerY + innerH - 4;
    return (
      <g>
        <text
          x={innerX + 2}
          y={footerY}
          fill={palette.mutedTextFill}
          fontFamily={palette.metaFont}
          fontSize={8}
          fontWeight={400}
          textAnchor="start"
          dominantBaseline="alphabetic"
        >
          {leftLabel}
        </text>

        {showFreeWatermark ? (
          <text
            x={centerX}
            y={footerY}
            fill="#999999"
            fontFamily={palette.bodyFont}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}

        <text
          x={innerX + innerW - 2}
          y={footerY}
          fill={palette.mutedTextFill}
          fontFamily={palette.metaFont}
          fontSize={8}
          fontWeight={600}
          textAnchor="end"
          dominantBaseline="alphabetic"
        >
          {`Page ${pageNumber} of ${totalPages}`}
        </text>
      </g>
    );
  };

  return (
    <>
      {/* 1. Primary Symmetry Drawing Worksheet Pages */}
      {designs.map((design, pageIndex) => {
        const pageNumber = pageIndex + 1;
        const isTopRightGuide = showReferenceGuide && referencePosition === 'top-right';
        const hasBottomGuide = showReferenceGuide && referencePosition !== 'top-right';

        // Vertical layout budget inside safe inner box
        const nameRowHeight = showNameDate ? 24 : 0;
        const headerStartY = innerY + nameRowHeight;
        const headerHeight = isTopRightGuide ? 76 : isPastel ? 56 : 50;
        const gridTopMinY = headerStartY + headerHeight + (isBlueprint ? 22 : 14);

        const footerReserve = 22;
        const bottomGuideReserve = hasBottomGuide ? 114 : 14;
        const gridBottomMaxY = innerY + innerH - footerReserve - bottomGuideReserve;

        const availGridH = Math.max(260, gridBottomMaxY - gridTopMinY);
        const horizontalGutter = isBlueprint ? 32 : 12;
        const availGridW = innerW - horizontalGutter;

        // Compute clean square cell size in 0.5pt increments
        const cellSize =
          Math.floor(Math.min(availGridW / GRID_COLS, availGridH / GRID_ROWS) * 2) / 2;
        const gridW = cellSize * GRID_COLS;
        const gridH = cellSize * GRID_ROWS;
        const gridX = centerX - gridW / 2 + (isBlueprint ? 5 : 0);
        const gridY = gridTopMinY + (availGridH - gridH) / 2;

        // Axis overhang (extends slightly past outer grid lines, matching reference image)
        const axisOverhang = 7;

        // Precompute grid lines and intersection dots
        const colIndices = Array.from({ length: GRID_COLS + 1 }, (_, i) => i);
        const rowIndices = Array.from({ length: GRID_ROWS + 1 }, (_, i) => i);

        // Header text positioning (left-aligned when top-right reference sits beside title)
        const titleAnchor = isTopRightGuide ? 'start' : 'middle';
        const titleX = isTopRightGuide ? innerX + 8 : centerX;
        const titleY = headerStartY + (isTopRightGuide ? 32 : 24);
        const instrY = titleY + 17;

        // Colored reference guide box positioning
        const bottomGuideSize = 82;
        const spaceBelowGrid = innerY + innerH - footerReserve - (gridY + gridH);
        const bottomGuideY =
          gridY + gridH + Math.max(15, (spaceBelowGrid - bottomGuideSize - 16) / 2);
        const bottomGuideX =
          referencePosition === 'bottom-center'
            ? centerX - bottomGuideSize / 2
            : gridX + gridW - bottomGuideSize - 6;

        const topRightGuideSize = 68;
        const topRightGuideX = innerX + innerW - topRightGuideSize - 4;
        const topRightGuideY = headerStartY + 3;

        const mirrorCueLabel =
          mirrorMode === 'complete-right'
            ? 'Mirror Left → Right'
            : mirrorMode === 'complete-left'
              ? 'Mirror Right → Left'
              : 'Mirror Top → Bottom';

        return (
          <div
            key={`sheet-${paper.id}-${design.id}-${pageIndex}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`${displayTitle} — ${design.name} (Page ${pageNumber} of ${totalPages})`}
            >
              {renderPageBackdrop()}

              {/* Optional Name & Date Header Row */}
              {showNameDate ? (
                <g>
                  <text
                    x={innerX + 4}
                    y={innerY + 13}
                    fill={palette.subtitleFill}
                    fontFamily={palette.bodyFont}
                    fontSize={9.5}
                    fontWeight={600}
                    dominantBaseline="alphabetic"
                  >
                    Name:
                  </text>
                  <line
                    x1={innerX + 38}
                    y1={innerY + 14}
                    x2={innerX + 235}
                    y2={innerY + 14}
                    stroke={palette.nameLineStroke}
                    strokeWidth={0.8}
                  />

                  <text
                    x={innerX + innerW - 134}
                    y={innerY + 13}
                    fill={palette.subtitleFill}
                    fontFamily={palette.bodyFont}
                    fontSize={9.5}
                    fontWeight={600}
                    dominantBaseline="alphabetic"
                  >
                    Date:
                  </text>
                  <line
                    x1={innerX + innerW - 104}
                    y1={innerY + 14}
                    x2={innerX + innerW - 4}
                    y2={innerY + 14}
                    stroke={palette.nameLineStroke}
                    strokeWidth={0.8}
                  />
                </g>
              ) : null}

              {/* Classroom Pastel soft header band */}
              {isPastel && palette.headerBandFill ? (
                <rect
                  x={innerX + 2}
                  y={headerStartY + 2}
                  width={isTopRightGuide ? innerW - topRightGuideSize - 18 : innerW - 4}
                  height={isTopRightGuide ? 66 : 50}
                  rx={8}
                  ry={8}
                  fill={palette.headerBandFill}
                  stroke={palette.headerBandStroke ?? 'none'}
                  strokeWidth={0.8}
                />
              ) : null}

              {/* Worksheet Title & Instructions */}
              <text
                x={titleX}
                y={titleY}
                fill={palette.headingFill}
                fontFamily={palette.titleFont}
                fontSize={isTopRightGuide ? 16.5 : 17.5}
                fontWeight={700}
                textAnchor={titleAnchor}
                dominantBaseline="alphabetic"
              >
                {isTopRightGuide ? clampText(displayTitle, 38) : displayTitle}
              </text>

              <text
                x={titleX}
                y={instrY}
                fill={palette.subtitleFill}
                fontFamily={palette.bodyFont}
                fontSize={9.5}
                fontWeight={400}
                textAnchor={titleAnchor}
                dominantBaseline="alphabetic"
              >
                {isTopRightGuide
                  ? clampText(displayInstructions, 66)
                  : displayInstructions}
              </text>

              {/* Top-Right Compact Colored Reference Guide */}
              {isTopRightGuide ? (
                <g>
                  <rect
                    x={topRightGuideX}
                    y={topRightGuideY}
                    width={topRightGuideSize}
                    height={topRightGuideSize}
                    rx={6}
                    ry={6}
                    fill={palette.guideCardFill}
                    stroke={palette.guideCardStroke}
                    strokeWidth={0.85}
                  />
                  {renderColoredReferenceArtwork(
                    design,
                    topRightGuideX + 5,
                    topRightGuideY + 4,
                    topRightGuideSize - 10,
                    mirrorMode,
                    palette.artStroke
                  )}
                </g>
              ) : null}

              {/* Engineering Blueprint Coordinate Markers (A-R, 1-18) */}
              {isBlueprint ? (
                <g>
                  {COLUMN_LABELS.map((label, cIdx) => (
                    <text
                      key={`col-lbl-${label}`}
                      x={gridX + (cIdx + 0.5) * cellSize}
                      y={gridY - 6}
                      fill={palette.coordFill}
                      fontFamily={palette.metaFont}
                      fontSize={6.5}
                      fontWeight={600}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      {label}
                    </text>
                  ))}
                  {Array.from({ length: GRID_ROWS }, (_, rIdx) => (
                    <text
                      key={`row-lbl-${rIdx}`}
                      x={gridX - 6}
                      y={gridY + (rIdx + 0.5) * cellSize + 2.2}
                      fill={palette.coordFill}
                      fontFamily={palette.metaFont}
                      fontSize={6.5}
                      fontWeight={600}
                      textAnchor="end"
                      dominantBaseline="alphabetic"
                    >
                      {rIdx + 1}
                    </text>
                  ))}
                </g>
              ) : null}

              {/* Main Square Drawing Grid */}
              <g>
                <rect
                  x={gridX}
                  y={gridY}
                  width={gridW}
                  height={gridH}
                  fill={palette.gridBgFill}
                  stroke={palette.gridOuterStroke}
                  strokeWidth={0.95}
                />

                {/* Vertical interior grid lines */}
                {colIndices.slice(1, -1).map((c) => {
                  const x = gridX + c * cellSize;
                  return (
                    <line
                      key={`gv-${c}`}
                      x1={x}
                      y1={gridY}
                      x2={x}
                      y2={gridY + gridH}
                      stroke={palette.gridLineStroke}
                      strokeWidth={0.6}
                    />
                  );
                })}

                {/* Horizontal interior grid lines */}
                {rowIndices.slice(1, -1).map((r) => {
                  const y = gridY + r * cellSize;
                  return (
                    <line
                      key={`gh-${r}`}
                      x1={gridX}
                      y1={y}
                      x2={gridX + gridW}
                      y2={y}
                      stroke={palette.gridLineStroke}
                      strokeWidth={0.6}
                    />
                  );
                })}

                {/* Optional crisp intersection dots at every grid vertex */}
                {showGridDots ? (
                  <g>
                    {rowIndices.map((r) =>
                      colIndices.map((c) => {
                        const isOnVerticalAxis =
                          mirrorMode !== 'horizontal-fold' && c === GRID_HALF_COLS;
                        const isOnHorizontalAxis =
                          mirrorMode === 'horizontal-fold' && r === GRID_HALF_COLS;
                        if (isOnVerticalAxis || isOnHorizontalAxis) {
                          return null;
                        }
                        return (
                          <circle
                            key={`dot-${c}-${r}`}
                            cx={gridX + c * cellSize}
                            cy={gridY + r * cellSize}
                            r={1.05}
                            fill={palette.gridDotFill}
                          />
                        );
                      })
                    )}
                  </g>
                ) : null}
              </g>

              {/* Optional Faint Dashed Tracing Guide on the Blank Side */}
              {showTracingGuide ? (
                <g>
                  {design.outlinePaths.map((path, idx) => (
                    <polyline
                      key={`trace-out-${idx}`}
                      points={formatPoints(path, 'mirror', mirrorMode, gridX, gridY, cellSize)}
                      fill="none"
                      stroke={palette.tracingStroke}
                      strokeWidth={1.05}
                      strokeDasharray="3.5 3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ))}
                  {design.detailPaths.map((path, idx) => (
                    <polyline
                      key={`trace-det-${idx}`}
                      points={formatPoints(path, 'mirror', mirrorMode, gridX, gridY, cellSize)}
                      fill="none"
                      stroke={palette.tracingStroke}
                      strokeWidth={0.85}
                      strokeDasharray="3 3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ))}
                </g>
              ) : null}

              {/* Given Half Vector Artwork (crisp grid-snapped linework) */}
              <g>
                {design.outlinePaths.map((path, idx) => (
                  <polyline
                    key={`art-out-${idx}`}
                    points={formatPoints(path, 'given', mirrorMode, gridX, gridY, cellSize)}
                    fill="none"
                    stroke={palette.artStroke}
                    strokeWidth={2.05}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
                {design.detailPaths.map((path, idx) => (
                  <polyline
                    key={`art-det-${idx}`}
                    points={formatPoints(path, 'given', mirrorMode, gridX, gridY, cellSize)}
                    fill="none"
                    stroke={palette.artStroke}
                    strokeWidth={1.45}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
              </g>

              {/* Bold Axis of Symmetry */}
              {mirrorMode === 'horizontal-fold' ? (
                <line
                  x1={gridX - axisOverhang}
                  y1={gridY + GRID_HALF_COLS * cellSize}
                  x2={gridX + gridW + axisOverhang}
                  y2={gridY + GRID_HALF_COLS * cellSize}
                  stroke={palette.axisStroke}
                  strokeWidth={2.35}
                  strokeDasharray={axisDashArray}
                  strokeLinecap="round"
                />
              ) : (
                <line
                  x1={gridX + GRID_HALF_COLS * cellSize}
                  y1={gridY - axisOverhang}
                  x2={gridX + GRID_HALF_COLS * cellSize}
                  y2={gridY + gridH + axisOverhang}
                  stroke={palette.axisStroke}
                  strokeWidth={2.35}
                  strokeDasharray={axisDashArray}
                  strokeLinecap="round"
                />
              )}

              {/* Bottom Colored Reference Guide (Bottom-Right or Bottom-Center) */}
              {hasBottomGuide ? (
                <g>
                  {referencePosition === 'bottom-right' ? (
                    <>
                      {/* Quiet prompt on bottom-left balancing the right-aligned reference artwork */}
                      <text
                        x={gridX + 2}
                        y={bottomGuideY + 34}
                        fill={palette.headingFill}
                        fontFamily={palette.titleFont}
                        fontSize={12}
                        fontWeight={700}
                        textAnchor="start"
                        dominantBaseline="alphabetic"
                      >
                        {design.name}
                      </text>
                      <text
                        x={gridX + 2}
                        y={bottomGuideY + 49}
                        fill={palette.mutedTextFill}
                        fontFamily={palette.bodyFont}
                        fontSize={8.5}
                        fontWeight={400}
                        textAnchor="start"
                        dominantBaseline="alphabetic"
                      >
                        {`${design.difficulty} · ${mirrorCueLabel}`}
                      </text>
                      <text
                        x={gridX + 2}
                        y={bottomGuideY + 64}
                        fill={palette.mutedTextFill}
                        fontFamily={palette.bodyFont}
                        fontSize={8}
                        fontWeight={400}
                        textAnchor="start"
                        dominantBaseline="alphabetic"
                      >
                        Use the colored guide on the right to check your drawing and color.
                      </text>
                    </>
                  ) : null}

                  <rect
                    x={bottomGuideX - 6}
                    y={bottomGuideY - 4}
                    width={bottomGuideSize + 12}
                    height={bottomGuideSize + 10}
                    rx={8}
                    ry={8}
                    fill={palette.guideCardFill}
                    stroke={palette.guideCardStroke}
                    strokeWidth={0.85}
                  />
                  {renderColoredReferenceArtwork(
                    design,
                    bottomGuideX,
                    bottomGuideY,
                    bottomGuideSize,
                    mirrorMode,
                    palette.artStroke
                  )}
                  <text
                    x={bottomGuideX + bottomGuideSize / 2}
                    y={bottomGuideY + bottomGuideSize + 16}
                    fill={palette.mutedTextFill}
                    fontFamily={palette.bodyFont}
                    fontSize={7.5}
                    fontWeight={600}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    {referencePosition === 'bottom-center'
                      ? `Coloring Guide · ${design.name}`
                      : 'Coloring Guide'}
                  </text>
                </g>
              ) : null}

              {/* Footer & Conditional Free Watermark */}
              {renderPageFooter(
                `${design.name} · ${design.difficulty} · ${mirrorCueLabel}`,
                pageNumber
              )}
            </svg>
          </div>
        );
      })}

      {/* 2. Optional Compact 2×2 Answer Key Pages */}
      {answerKeyChunks.map((chunk, chunkIdx) => {
        const pageIndex = designs.length + chunkIdx;
        const pageNumber = pageIndex + 1;
        const firstNum = chunkIdx * 4 + 1;
        const lastNum = firstNum + chunk.length - 1;

        const keyHeaderH = isPastel ? 54 : 46;
        const contentTopY = innerY + keyHeaderH + 18;
        const contentBottomY = innerY + innerH - 28;
        const gapX = 20;
        const gapY = 20;
        const cardW = (innerW - gapX) / 2;
        const cardH = (contentBottomY - contentTopY - gapY) / 2;
        const miniLabelH = 22;
        const miniCell =
          Math.floor(
            Math.min((cardW - 24) / GRID_COLS, (cardH - miniLabelH - 18) / GRID_ROWS) * 2
          ) / 2;
        const miniGridW = miniCell * GRID_COLS;
        const miniGridH = miniCell * GRID_ROWS;

        return (
          <div
            key={`answer-key-${paper.id}-${chunkIdx}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`Answer Key — Solutions ${firstNum} to ${lastNum} (Page ${pageNumber} of ${totalPages})`}
            >
              {renderPageBackdrop()}

              {isPastel && palette.headerBandFill ? (
                <rect
                  x={innerX + 2}
                  y={innerY + 2}
                  width={innerW - 4}
                  height={48}
                  rx={8}
                  ry={8}
                  fill={palette.headerBandFill}
                  stroke={palette.headerBandStroke ?? 'none'}
                  strokeWidth={0.8}
                />
              ) : null}

              <text
                x={centerX}
                y={innerY + 24}
                fill={palette.headingFill}
                fontFamily={palette.titleFont}
                fontSize={17.5}
                fontWeight={700}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                Answer Key
              </text>
              <text
                x={centerX}
                y={innerY + 41}
                fill={palette.subtitleFill}
                fontFamily={palette.bodyFont}
                fontSize={9.5}
                fontWeight={400}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {`${clampText(title || 'Complete the Symmetry Drawing & Color', 64)} · ${
                  firstNum === lastNum
                    ? `Solution ${firstNum} of ${designs.length}`
                    : `Solutions ${firstNum}–${lastNum} of ${designs.length}`
                }`}
              </text>

              {/* 2×2 Solution Grid Cards */}
              {chunk.map((design, idxInChunk) => {
                const col = idxInChunk % 2;
                const row = Math.floor(idxInChunk / 2);
                const cardX = innerX + col * (cardW + gapX);
                const cardY = contentTopY + row * (cardH + gapY);
                const mgX = cardX + (cardW - miniGridW) / 2;
                const mgY = cardY + miniLabelH + (cardH - miniLabelH - miniGridH) / 2 - 2;
                const solutionNumber = firstNum + idxInChunk;

                return (
                  <g key={`sol-${design.id}-${solutionNumber}`}>
                    <rect
                      x={cardX}
                      y={cardY}
                      width={cardW}
                      height={cardH}
                      rx={6}
                      ry={6}
                      fill={palette.guideCardFill}
                      stroke={palette.guideCardStroke}
                      strokeWidth={0.85}
                    />
                    <text
                      x={cardX + 12}
                      y={cardY + 17}
                      fill={palette.headingFill}
                      fontFamily={palette.titleFont}
                      fontSize={10.5}
                      fontWeight={700}
                      dominantBaseline="alphabetic"
                    >
                      {`#${solutionNumber} · ${design.name}`}
                    </text>
                    <text
                      x={cardX + cardW - 12}
                      y={cardY + 17}
                      fill={palette.mutedTextFill}
                      fontFamily={palette.bodyFont}
                      fontSize={8}
                      textAnchor="end"
                      dominantBaseline="alphabetic"
                    >
                      {design.difficulty}
                    </text>

                    {/* Mini 18×18 grid background */}
                    <rect
                      x={mgX}
                      y={mgY}
                      width={miniGridW}
                      height={miniGridH}
                      fill={palette.gridBgFill}
                      stroke={palette.gridOuterStroke}
                      strokeWidth={0.7}
                    />

                    {/* Subtle grid lines every square */}
                    {Array.from({ length: GRID_COLS - 1 }, (_, i) => i + 1).map((c) => (
                      <line
                        key={`mv-${c}`}
                        x1={mgX + c * miniCell}
                        y1={mgY}
                        x2={mgX + c * miniCell}
                        y2={mgY + miniGridH}
                        stroke={palette.gridLineStroke}
                        strokeWidth={0.35}
                      />
                    ))}
                    {Array.from({ length: GRID_ROWS - 1 }, (_, i) => i + 1).map((r) => (
                      <line
                        key={`mh-${r}`}
                        x1={mgX}
                        y1={mgY + r * miniCell}
                        x2={mgX + miniGridW}
                        y2={mgY + r * miniCell}
                        stroke={palette.gridLineStroke}
                        strokeWidth={0.35}
                      />
                    ))}

                    {/* Completed flat color fills (both halves) */}
                    {design.colorRegions.map((region, rIdx) => (
                      <g key={`sol-fill-${rIdx}`}>
                        <polygon
                          points={formatPoints(
                            region.points,
                            'given',
                            mirrorMode,
                            mgX,
                            mgY,
                            miniCell
                          )}
                          fill={region.fill}
                        />
                        <polygon
                          points={formatPoints(
                            region.points,
                            'mirror',
                            mirrorMode,
                            mgX,
                            mgY,
                            miniCell
                          )}
                          fill={region.fill}
                        />
                      </g>
                    ))}

                    {/* Completed outlines & details (both halves) */}
                    {design.outlinePaths.map((path, pIdx) => (
                      <g key={`sol-out-${pIdx}`}>
                        <polyline
                          points={formatPoints(path, 'given', mirrorMode, mgX, mgY, miniCell)}
                          fill="none"
                          stroke={palette.artStroke}
                          strokeWidth={1.15}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <polyline
                          points={formatPoints(path, 'mirror', mirrorMode, mgX, mgY, miniCell)}
                          fill="none"
                          stroke={palette.artStroke}
                          strokeWidth={1.15}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                    ))}
                    {design.detailPaths.map((path, dIdx) => (
                      <g key={`sol-det-${dIdx}`}>
                        <polyline
                          points={formatPoints(path, 'given', mirrorMode, mgX, mgY, miniCell)}
                          fill="none"
                          stroke={palette.artStroke}
                          strokeWidth={0.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <polyline
                          points={formatPoints(path, 'mirror', mirrorMode, mgX, mgY, miniCell)}
                          fill="none"
                          stroke={palette.artStroke}
                          strokeWidth={0.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                    ))}

                    {/* Subtle symmetry axis line over solution */}
                    {mirrorMode === 'horizontal-fold' ? (
                      <line
                        x1={mgX - 3}
                        y1={mgY + GRID_HALF_COLS * miniCell}
                        x2={mgX + miniGridW + 3}
                        y2={mgY + GRID_HALF_COLS * miniCell}
                        stroke={palette.axisStroke}
                        strokeWidth={1.25}
                        strokeDasharray="4 3"
                        strokeLinecap="round"
                      />
                    ) : (
                      <line
                        x1={mgX + GRID_HALF_COLS * miniCell}
                        y1={mgY - 3}
                        x2={mgX + GRID_HALF_COLS * miniCell}
                        y2={mgY + miniGridH + 3}
                        stroke={palette.axisStroke}
                        strokeWidth={1.25}
                        strokeDasharray="4 3"
                        strokeLinecap="round"
                      />
                    )}
                  </g>
                );
              })}

              {renderPageFooter(
                `Answer Key · Solutions ${firstNum}–${lastNum}`,
                pageNumber
              )}
            </svg>
          </div>
        );
      })}
    </>
  );
}

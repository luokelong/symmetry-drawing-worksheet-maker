export type DesignCategory = 'garden' | 'animals' | 'nature' | 'vehicles' | 'seasonal';
export type DesignDifficulty = 'Easy' | 'Medium' | 'Challenge';

/**
 * Coordinates in half-grid units:
 * - d: distance from the symmetry axis (0 = on axis, 9 = outer grid edge)
 * - y: vertical grid coordinate (0 = top edge, 18 = bottom edge)
 */
export type HalfGridPoint = readonly [d: number, y: number];

export interface ColorRegion {
  /** Closed polygon vertices on the half-plane; automatically mirrored for the full guide */
  points: readonly HalfGridPoint[];
  /** Flat hex color fill (PDF-safe, no gradients) */
  fill: string;
}

export interface AccentMark {
  /** Short decorative line segment outside the main figure (rendered in reference guide) */
  from: HalfGridPoint;
  to: HalfGridPoint;
  stroke: string;
}

export interface SymmetryDesign {
  id: string;
  name: string;
  category: DesignCategory;
  difficulty: DesignDifficulty;
  /** Primary silhouette and structural polylines snapped to grid intersections */
  outlinePaths: readonly (readonly HalfGridPoint[])[];
  /** Secondary interior detail polylines (veins, feathers, windows, seeds) */
  detailPaths: readonly (readonly HalfGridPoint[])[];
  /** Layered flat-fill polygons (back-to-front order) used for reference guide & answer key */
  colorRegions: readonly ColorRegion[];
  /** Optional small flat-colored accent strokes in the reference guide */
  accentMarks?: readonly AccentMark[];
}

export const GRID_HALF_COLS = 9;
export const GRID_COLS = GRID_HALF_COLS * 2; // 18 columns (9 left + 9 right)
export const GRID_ROWS = 18;

export const DESIGN_CATEGORIES: { id: 'all' | DesignCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'garden', label: 'Garden' },
  { id: 'animals', label: 'Animals' },
  { id: 'nature', label: 'Nature' },
  { id: 'vehicles', label: 'Vehicles' },
  { id: 'seasonal', label: 'Seasonal' },
];

export const SYMMETRY_DESIGNS: readonly SymmetryDesign[] = [
  // 1. CABBAGE (Faithfully plotted after the classic reference worksheet)
  {
    id: 'cabbage',
    name: 'Cabbage',
    category: 'garden',
    difficulty: 'Medium',
    outlinePaths: [
      // Outer dome and left silhouette down to stem
      [
        [0, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [7, 8],
        [7, 11],
        [6, 13],
        [5, 14],
        [3, 15],
        [1, 16],
        [0, 16],
      ],
      // Stem trapezoid base
      [
        [2, 16],
        [1, 17],
        [0, 17],
      ],
      // Upper inner leaf fold
      [
        [4, 5],
        [2, 5],
        [0, 7],
      ],
      // Prominent front wrapping leaf
      [
        [6, 12],
        [6, 9],
        [4, 7],
        [4, 9],
        [3, 10],
        [2, 10],
        [1, 12],
        [1, 16],
      ],
    ],
    detailPaths: [
      // Inner center leaf diagonal creases
      [
        [2, 7],
        [0, 9],
      ],
      [
        [2, 9],
        [0, 11],
      ],
      // Front leaf primary vein
      [
        [4, 10],
        [3, 12],
        [2, 14],
        [1, 16],
      ],
      // Upper vein side forks
      [
        [5, 11],
        [3, 12],
      ],
      [
        [3, 11],
        [3, 12],
      ],
      // Lower vein side forks
      [
        [4, 13],
        [2, 14],
      ],
      [
        [2, 13],
        [2, 14],
      ],
    ],
    colorRegions: [
      // Top crown leaf (medium leafy green)
      {
        points: [
          [0, 2],
          [2, 3],
          [3, 4],
          [4, 5],
          [2, 5],
          [0, 7],
        ],
        fill: '#86B95B',
      },
      // Middle bright yellow-green inner leaves
      {
        points: [
          [4, 5],
          [7, 8],
          [7, 11],
          [6, 13],
          [5, 14],
          [3, 15],
          [1, 16],
          [0, 16],
          [0, 7],
          [2, 5],
        ],
        fill: '#C4E092',
      },
      // Front wrapping leaf (rich garden green)
      {
        points: [
          [6, 12],
          [6, 9],
          [4, 7],
          [4, 9],
          [3, 10],
          [2, 10],
          [1, 12],
          [1, 16],
          [3, 15],
          [5, 14],
          [6, 13],
        ],
        fill: '#5B9A46',
      },
      // Pale stem base
      {
        points: [
          [0, 16],
          [2, 16],
          [1, 17],
          [0, 17],
        ],
        fill: '#D6EBB0',
      },
    ],
    accentMarks: [
      { from: [8.2, 9.2], to: [9.5, 8.6], stroke: '#EEB545' },
      { from: [8.2, 11.4], to: [9.5, 12.0], stroke: '#EEB545' },
    ],
  },

  // 2. STRAWBERRY
  {
    id: 'strawberry',
    name: 'Strawberry',
    category: 'garden',
    difficulty: 'Easy',
    outlinePaths: [
      // Stem
      [
        [0, 2],
        [1, 2],
        [1, 4],
      ],
      // Leafy crown
      [
        [0, 4],
        [3, 3],
        [5, 5],
        [3, 6],
        [1, 5],
        [0, 6],
      ],
      // Berry body
      [
        [5, 5],
        [6, 7],
        [6, 10],
        [5, 12],
        [3, 14],
        [1, 16],
        [0, 16],
      ],
    ],
    detailPaths: [
      // Seeds (small crisp geometric dashes)
      [
        [4, 8],
        [4, 9],
      ],
      [
        [2, 8],
        [2, 9],
      ],
      [
        [3, 10],
        [3, 11],
      ],
      [
        [5, 10],
        [5, 11],
      ],
      [
        [2, 12],
        [2, 13],
      ],
      [
        [1, 14],
        [1, 15],
      ],
    ],
    colorRegions: [
      // Berry body
      {
        points: [
          [0, 5],
          [5, 5],
          [6, 7],
          [6, 10],
          [5, 12],
          [3, 14],
          [1, 16],
          [0, 16],
        ],
        fill: '#E85A5A',
      },
      // Stem
      {
        points: [
          [0, 2],
          [1, 2],
          [1, 4],
          [0, 4],
        ],
        fill: '#4C8B42',
      },
      // Calyx leaves
      {
        points: [
          [0, 4],
          [3, 3],
          [5, 5],
          [3, 6],
          [1, 5],
          [0, 6],
        ],
        fill: '#68B256',
      },
    ],
  },

  // 3. CARROT
  {
    id: 'carrot',
    name: 'Carrot',
    category: 'garden',
    difficulty: 'Easy',
    outlinePaths: [
      // Feathered top leaves
      [
        [0, 2],
        [1, 3],
        [1, 5],
        [3, 3],
        [4, 4],
        [2, 6],
        [0, 6],
      ],
      // Tapered carrot body
      [
        [0, 6],
        [3, 6],
        [4, 7],
        [4, 9],
        [3, 12],
        [2, 14],
        [1, 16],
        [0, 17],
      ],
    ],
    detailPaths: [
      [
        [3, 8],
        [1, 8],
      ],
      [
        [3, 10],
        [2, 10],
      ],
      [
        [2, 12],
        [1, 12],
      ],
      [
        [1, 14],
        [0, 14],
      ],
    ],
    colorRegions: [
      {
        points: [
          [0, 2],
          [1, 3],
          [1, 5],
          [3, 3],
          [4, 4],
          [2, 6],
          [0, 6],
        ],
        fill: '#5FA64E',
      },
      {
        points: [
          [0, 6],
          [3, 6],
          [4, 7],
          [4, 9],
          [3, 12],
          [2, 14],
          [1, 16],
          [0, 17],
        ],
        fill: '#F18B3B',
      },
    ],
  },

  // 4. MUSHROOM
  {
    id: 'mushroom',
    name: 'Mushroom',
    category: 'garden',
    difficulty: 'Easy',
    outlinePaths: [
      // Rounded polygonal cap
      [
        [0, 3],
        [3, 3],
        [5, 4],
        [7, 6],
        [7, 9],
        [5, 10],
        [0, 10],
      ],
      // Stout stem
      [
        [3, 10],
        [3, 14],
        [4, 16],
        [0, 16],
      ],
    ],
    detailPaths: [
      // Cap spots (squares/diamonds on grid)
      [
        [2, 5],
        [3, 5],
        [3, 6],
        [2, 6],
        [2, 5],
      ],
      [
        [5, 7],
        [6, 7],
        [6, 8],
        [5, 8],
        [5, 7],
      ],
      // Stem gill accent lines
      [
        [2, 11],
        [2, 13],
      ],
    ],
    colorRegions: [
      // Cap
      {
        points: [
          [0, 3],
          [3, 3],
          [5, 4],
          [7, 6],
          [7, 9],
          [5, 10],
          [0, 10],
        ],
        fill: '#D9534F',
      },
      // Spots
      {
        points: [
          [2, 5],
          [3, 5],
          [3, 6],
          [2, 6],
        ],
        fill: '#FFF6E8',
      },
      {
        points: [
          [5, 7],
          [6, 7],
          [6, 8],
          [5, 8],
        ],
        fill: '#FFF6E8',
      },
      // Stem
      {
        points: [
          [0, 10],
          [3, 10],
          [3, 14],
          [4, 16],
          [0, 16],
        ],
        fill: '#F5E4C8',
      },
    ],
  },

  // 5. OWL
  {
    id: 'owl',
    name: 'Owl',
    category: 'animals',
    difficulty: 'Challenge',
    outlinePaths: [
      // Head, ear tuft, and rounded body
      [
        [0, 4],
        [2, 4],
        [4, 2],
        [5, 4],
        [6, 6],
        [6, 12],
        [4, 15],
        [0, 15],
      ],
      // Folded side wing
      [
        [6, 8],
        [4, 9],
        [4, 13],
        [5, 14],
      ],
      // Clawed foot
      [
        [3, 15],
        [3, 16],
        [2, 16],
        [2, 15],
      ],
      [
        [1, 15],
        [1, 16],
      ],
    ],
    detailPaths: [
      // Big geometric eye ring
      [
        [1, 6],
        [2, 5],
        [4, 5],
        [5, 6],
        [5, 8],
        [4, 9],
        [2, 9],
        [1, 8],
        [1, 6],
      ],
      // Eye pupil
      [
        [2, 6],
        [3, 6],
        [3, 7],
        [2, 7],
        [2, 6],
      ],
      // Diamond beak
      [
        [0, 8],
        [1, 9],
        [0, 10],
      ],
      // Belly feather chevrons
      [
        [3, 11],
        [2, 12],
        [1, 11],
      ],
      [
        [3, 13],
        [2, 14],
        [1, 13],
      ],
    ],
    colorRegions: [
      // Main owl plumage
      {
        points: [
          [0, 4],
          [2, 4],
          [4, 2],
          [5, 4],
          [6, 6],
          [6, 12],
          [4, 15],
          [0, 15],
        ],
        fill: '#9C7352',
      },
      // Belly patch
      {
        points: [
          [0, 10],
          [4, 10],
          [4, 15],
          [0, 15],
        ],
        fill: '#EEDBBE',
      },
      // Side wing
      {
        points: [
          [6, 8],
          [4, 9],
          [4, 13],
          [5, 14],
          [6, 12],
        ],
        fill: '#755339',
      },
      // Eye disc
      {
        points: [
          [1, 6],
          [2, 5],
          [4, 5],
          [5, 6],
          [5, 8],
          [4, 9],
          [2, 9],
          [1, 8],
        ],
        fill: '#FFFDF7',
      },
      // Pupil
      {
        points: [
          [2, 6],
          [3, 6],
          [3, 7],
          [2, 7],
        ],
        fill: '#2B2B2B',
      },
      // Beak
      {
        points: [
          [0, 8],
          [1, 9],
          [0, 10],
        ],
        fill: '#F0A830',
      },
    ],
  },

  // 6. FOX
  {
    id: 'fox',
    name: 'Fox',
    category: 'animals',
    difficulty: 'Medium',
    outlinePaths: [
      // Pointed ears and geometric fox head
      [
        [0, 5],
        [2, 5],
        [5, 2],
        [6, 6],
        [7, 10],
        [5, 13],
        [2, 15],
        [0, 16],
      ],
      // Cheek fur boundary
      [
        [7, 10],
        [4, 11],
        [2, 13],
        [0, 14],
      ],
    ],
    detailPaths: [
      // Inner ear triangle
      [
        [3, 6],
        [5, 4],
        [5, 7],
        [3, 6],
      ],
      // Eye diamond
      [
        [3, 9],
        [4, 9],
        [4, 10],
        [3, 10],
        [3, 9],
      ],
      // Nose tip
      [
        [0, 14],
        [1, 14],
        [0, 16],
      ],
    ],
    colorRegions: [
      // Orange head
      {
        points: [
          [0, 5],
          [2, 5],
          [5, 2],
          [6, 6],
          [7, 10],
          [5, 13],
          [2, 15],
          [0, 16],
        ],
        fill: '#E5793B',
      },
      // Cream cheeks
      {
        points: [
          [7, 10],
          [4, 11],
          [2, 13],
          [0, 14],
          [0, 16],
          [2, 15],
          [5, 13],
        ],
        fill: '#FBF4E9',
      },
      // Inner ear
      {
        points: [
          [3, 6],
          [5, 4],
          [5, 7],
        ],
        fill: '#F4C6A0',
      },
      // Eye
      {
        points: [
          [3, 9],
          [4, 9],
          [4, 10],
          [3, 10],
        ],
        fill: '#2D2926',
      },
      // Nose
      {
        points: [
          [0, 14],
          [1, 14],
          [0, 16],
        ],
        fill: '#2D2926',
      },
    ],
  },

  // 7. PENGUIN
  {
    id: 'penguin',
    name: 'Penguin',
    category: 'animals',
    difficulty: 'Medium',
    outlinePaths: [
      // Head & rounded body
      [
        [0, 2],
        [3, 2],
        [4, 4],
        [4, 7],
        [5, 9],
        [5, 14],
        [3, 15],
        [0, 15],
      ],
      // Flipper wing
      [
        [4, 7],
        [7, 10],
        [6, 12],
        [5, 11],
      ],
      // Webbed foot
      [
        [3, 15],
        [4, 16],
        [1, 16],
        [1, 15],
      ],
    ],
    detailPaths: [
      // White belly & face curve
      [
        [0, 5],
        [2, 4],
        [3, 6],
        [2, 8],
        [3, 10],
        [3, 14],
        [0, 14],
      ],
      // Eye
      [
        [1, 5],
        [2, 5],
        [2, 6],
        [1, 6],
        [1, 5],
      ],
      // Beak
      [
        [0, 6],
        [1, 7],
        [0, 8],
      ],
    ],
    colorRegions: [
      // Outer coat
      {
        points: [
          [0, 2],
          [3, 2],
          [4, 4],
          [4, 7],
          [7, 10],
          [6, 12],
          [5, 11],
          [5, 14],
          [3, 15],
          [0, 15],
        ],
        fill: '#334155',
      },
      // White belly
      {
        points: [
          [0, 5],
          [2, 4],
          [3, 6],
          [2, 8],
          [3, 10],
          [3, 14],
          [0, 14],
        ],
        fill: '#FFFFFF',
      },
      // Beak
      {
        points: [
          [0, 6],
          [1, 7],
          [0, 8],
        ],
        fill: '#F59E0B',
      },
      // Feet
      {
        points: [
          [1, 15],
          [3, 15],
          [4, 16],
          [1, 16],
        ],
        fill: '#F59E0B',
      },
      // Eye
      {
        points: [
          [1, 5],
          [2, 5],
          [2, 6],
          [1, 6],
        ],
        fill: '#111827',
      },
    ],
  },

  // 8. CAT
  {
    id: 'cat',
    name: 'Cat',
    category: 'animals',
    difficulty: 'Easy',
    outlinePaths: [
      // Ears and face contour
      [
        [0, 5],
        [2, 5],
        [4, 2],
        [5, 5],
        [6, 8],
        [5, 12],
        [3, 14],
        [0, 14],
      ],
      // Collar & small sitting shoulders
      [
        [3, 14],
        [4, 16],
        [0, 16],
      ],
    ],
    detailPaths: [
      // Inner ear
      [
        [3, 5],
        [4, 3],
        [4, 6],
        [3, 5],
      ],
      // Eye
      [
        [2, 8],
        [3, 8],
        [3, 9],
        [2, 9],
        [2, 8],
      ],
      // Nose & smile
      [
        [0, 10],
        [1, 10],
        [0, 11],
      ],
      [
        [0, 11],
        [1, 12],
        [2, 11],
      ],
      // Whiskers
      [
        [4, 10],
        [7, 9],
      ],
      [
        [4, 11],
        [7, 11],
      ],
    ],
    colorRegions: [
      // Head
      {
        points: [
          [0, 5],
          [2, 5],
          [4, 2],
          [5, 5],
          [6, 8],
          [5, 12],
          [3, 14],
          [0, 14],
        ],
        fill: '#F2C17D',
      },
      // Chest
      {
        points: [
          [0, 14],
          [3, 14],
          [4, 16],
          [0, 16],
        ],
        fill: '#E5A85C',
      },
      // Inner ear
      {
        points: [
          [3, 5],
          [4, 3],
          [4, 6],
        ],
        fill: '#F6A5A5',
      },
      // Eye
      {
        points: [
          [2, 8],
          [3, 8],
          [3, 9],
          [2, 9],
        ],
        fill: '#2C2C2C',
      },
      // Nose
      {
        points: [
          [0, 10],
          [1, 10],
          [0, 11],
        ],
        fill: '#E57A7A',
      },
    ],
  },

  // 9. BUTTERFLY
  {
    id: 'butterfly',
    name: 'Butterfly',
    category: 'nature',
    difficulty: 'Medium',
    outlinePaths: [
      // Antenna
      [
        [0, 5],
        [1, 4],
        [2, 2],
        [3, 2],
      ],
      // Body
      [
        [0, 5],
        [1, 6],
        [1, 14],
        [0, 15],
      ],
      // Upper wing
      [
        [1, 6],
        [4, 4],
        [7, 4],
        [8, 6],
        [7, 9],
        [4, 10],
        [1, 10],
      ],
      // Lower wing
      [
        [1, 10],
        [5, 10],
        [7, 12],
        [6, 15],
        [3, 15],
        [1, 13],
      ],
    ],
    detailPaths: [
      // Upper wing diamond motif
      [
        [4, 6],
        [6, 6],
        [6, 8],
        [4, 8],
        [4, 6],
      ],
      // Lower wing spot
      [
        [3, 12],
        [5, 12],
        [4, 14],
        [3, 12],
      ],
    ],
    colorRegions: [
      // Upper wing
      {
        points: [
          [1, 6],
          [4, 4],
          [7, 4],
          [8, 6],
          [7, 9],
          [4, 10],
          [1, 10],
        ],
        fill: '#F49D52',
      },
      // Lower wing
      {
        points: [
          [1, 10],
          [5, 10],
          [7, 12],
          [6, 15],
          [3, 15],
          [1, 13],
        ],
        fill: '#F7C15C',
      },
      // Upper wing accent
      {
        points: [
          [4, 6],
          [6, 6],
          [6, 8],
          [4, 8],
        ],
        fill: '#60A5D8',
      },
      // Lower wing accent
      {
        points: [
          [3, 12],
          [5, 12],
          [4, 14],
        ],
        fill: '#E76F51',
      },
      // Body
      {
        points: [
          [0, 5],
          [1, 6],
          [1, 14],
          [0, 15],
        ],
        fill: '#3B3054',
      },
    ],
  },

  // 10. LADYBUG
  {
    id: 'ladybug',
    name: 'Ladybug',
    category: 'nature',
    difficulty: 'Easy',
    outlinePaths: [
      // Antenna
      [
        [1, 4],
        [2, 2],
        [3, 2],
      ],
      // Head
      [
        [0, 4],
        [2, 4],
        [3, 6],
        [0, 6],
      ],
      // Wing shell
      [
        [3, 6],
        [5, 7],
        [6, 10],
        [5, 14],
        [3, 16],
        [0, 16],
      ],
      // Three legs
      [
        [5, 8],
        [7, 7],
      ],
      [
        [6, 11],
        [8, 11],
      ],
      [
        [5, 14],
        [7, 15],
      ],
    ],
    detailPaths: [
      // Spots on wing
      [
        [2, 8],
        [4, 8],
        [4, 10],
        [2, 10],
        [2, 8],
      ],
      [
        [2, 12],
        [4, 12],
        [4, 14],
        [2, 14],
        [2, 12],
      ],
    ],
    colorRegions: [
      // Head
      {
        points: [
          [0, 4],
          [2, 4],
          [3, 6],
          [0, 6],
        ],
        fill: '#2A2D34',
      },
      // Red shell
      {
        points: [
          [0, 6],
          [3, 6],
          [5, 7],
          [6, 10],
          [5, 14],
          [3, 16],
          [0, 16],
        ],
        fill: '#E14A4A',
      },
      // Spots
      {
        points: [
          [2, 8],
          [4, 8],
          [4, 10],
          [2, 10],
        ],
        fill: '#2A2D34',
      },
      {
        points: [
          [2, 12],
          [4, 12],
          [4, 14],
          [2, 14],
        ],
        fill: '#2A2D34',
      },
    ],
  },

  // 11. TULIP
  {
    id: 'tulip',
    name: 'Tulip',
    category: 'nature',
    difficulty: 'Easy',
    outlinePaths: [
      // Blossom cup
      [
        [0, 3],
        [1, 5],
        [3, 3],
        [4, 6],
        [4, 9],
        [2, 10],
        [0, 10],
      ],
      // Stem
      [
        [1, 10],
        [1, 16],
        [0, 16],
      ],
      // Side leaf
      [
        [1, 15],
        [4, 14],
        [6, 11],
        [4, 11],
        [1, 13],
      ],
    ],
    detailPaths: [
      // Center petal ridge
      [
        [1, 5],
        [2, 8],
        [0, 10],
      ],
    ],
    colorRegions: [
      // Side petals
      {
        points: [
          [1, 5],
          [3, 3],
          [4, 6],
          [4, 9],
          [2, 10],
          [0, 10],
        ],
        fill: '#EC6A8C',
      },
      // Center petal
      {
        points: [
          [0, 3],
          [1, 5],
          [2, 8],
          [0, 10],
        ],
        fill: '#F79CB3',
      },
      // Stem
      {
        points: [
          [0, 10],
          [1, 10],
          [1, 16],
          [0, 16],
        ],
        fill: '#4E9A51',
      },
      // Leaf
      {
        points: [
          [1, 15],
          [4, 14],
          [6, 11],
          [4, 11],
          [1, 13],
        ],
        fill: '#72BC66',
      },
    ],
  },

  // 12. ROCKET
  {
    id: 'rocket',
    name: 'Rocket',
    category: 'vehicles',
    difficulty: 'Medium',
    outlinePaths: [
      // Nose cone & fuselage
      [
        [0, 2],
        [2, 4],
        [3, 7],
        [3, 13],
        [0, 13],
      ],
      // Swept side fin
      [
        [3, 10],
        [6, 13],
        [6, 15],
        [3, 13],
      ],
      // Engine nozzle & flame
      [
        [2, 13],
        [2, 14],
        [0, 14],
      ],
      [
        [2, 14],
        [1, 16],
        [0, 17],
      ],
    ],
    detailPaths: [
      // Nose cone band
      [
        [0, 5],
        [2, 5],
      ],
      // Octagonal porthole window
      [
        [0, 7],
        [1, 7],
        [2, 8],
        [2, 9],
        [1, 10],
        [0, 10],
      ],
    ],
    colorRegions: [
      // Fuselage
      {
        points: [
          [0, 5],
          [2, 5],
          [3, 7],
          [3, 13],
          [0, 13],
        ],
        fill: '#E8EEF5',
      },
      // Nose cone
      {
        points: [
          [0, 2],
          [2, 4],
          [2, 5],
          [0, 5],
        ],
        fill: '#DF4F4F',
      },
      // Side fin
      {
        points: [
          [3, 10],
          [6, 13],
          [6, 15],
          [3, 13],
        ],
        fill: '#DF4F4F',
      },
      // Window
      {
        points: [
          [0, 7],
          [1, 7],
          [2, 8],
          [2, 9],
          [1, 10],
          [0, 10],
        ],
        fill: '#5CA9E6',
      },
      // Flame
      {
        points: [
          [0, 14],
          [2, 14],
          [1, 16],
          [0, 17],
        ],
        fill: '#F7A93B',
      },
    ],
  },

  // 13. SAILBOAT
  {
    id: 'sailboat',
    name: 'Sailboat',
    category: 'vehicles',
    difficulty: 'Easy',
    outlinePaths: [
      // Top pennant & mast
      [
        [0, 2],
        [2, 3],
        [0, 4],
      ],
      // Triangular sail
      [
        [0, 4],
        [6, 11],
        [0, 11],
      ],
      // Boat hull
      [
        [0, 12],
        [7, 12],
        [5, 15],
        [0, 15],
      ],
    ],
    detailPaths: [
      // Sail vertical stripe
      [
        [3, 8],
        [3, 11],
      ],
      // Hull accent line
      [
        [0, 13],
        [6, 13],
      ],
      // Gentle water wave
      [
        [0, 16],
        [2, 17],
        [4, 16],
        [6, 17],
        [8, 16],
      ],
    ],
    colorRegions: [
      // Pennant
      {
        points: [
          [0, 2],
          [2, 3],
          [0, 4],
        ],
        fill: '#E75A5A',
      },
      // Sail
      {
        points: [
          [0, 4],
          [6, 11],
          [0, 11],
        ],
        fill: '#FBF5E6',
      },
      // Sail stripe
      {
        points: [
          [0, 4],
          [3, 8],
          [3, 11],
          [0, 11],
        ],
        fill: '#8EC5E8',
      },
      // Hull
      {
        points: [
          [0, 12],
          [7, 12],
          [5, 15],
          [0, 15],
        ],
        fill: '#3B6998',
      },
    ],
  },

  // 14. AIRPLANE
  {
    id: 'airplane',
    name: 'Airplane',
    category: 'vehicles',
    difficulty: 'Medium',
    outlinePaths: [
      // Nose & fuselage to tail
      [
        [0, 2],
        [1, 3],
        [2, 6],
        [2, 13],
        [1, 16],
        [0, 16],
      ],
      // Swept main wing
      [
        [2, 7],
        [8, 10],
        [8, 12],
        [2, 10],
      ],
      // Tail stabilizer
      [
        [2, 13],
        [5, 15],
        [5, 16],
        [1, 15],
      ],
    ],
    detailPaths: [
      // Cockpit glass
      [
        [0, 4],
        [1, 5],
        [0, 6],
      ],
      // Wing turbine engine
      [
        [4, 8],
        [5, 8],
        [5, 10],
        [4, 10],
        [4, 8],
      ],
    ],
    colorRegions: [
      // Fuselage
      {
        points: [
          [0, 2],
          [1, 3],
          [2, 6],
          [2, 13],
          [1, 16],
          [0, 16],
        ],
        fill: '#DCE8F5',
      },
      // Main wing
      {
        points: [
          [2, 7],
          [8, 10],
          [8, 12],
          [2, 10],
        ],
        fill: '#4B89C8',
      },
      // Tail wing
      {
        points: [
          [2, 13],
          [5, 15],
          [5, 16],
          [1, 15],
        ],
        fill: '#4B89C8',
      },
      // Cockpit
      {
        points: [
          [0, 4],
          [1, 5],
          [0, 6],
        ],
        fill: '#2D4F76',
      },
      // Engine
      {
        points: [
          [4, 8],
          [5, 8],
          [5, 10],
          [4, 10],
        ],
        fill: '#F09A3E',
      },
    ],
  },

  // 15. CHRISTMAS TREE
  {
    id: 'christmas-tree',
    name: 'Pine Tree',
    category: 'seasonal',
    difficulty: 'Easy',
    outlinePaths: [
      // Top star diamond
      [
        [0, 2],
        [1, 3],
        [0, 4],
      ],
      // Three-tiered evergreen boughs
      [
        [0, 4],
        [3, 7],
        [2, 7],
        [5, 10],
        [3, 10],
        [7, 14],
        [0, 14],
      ],
      // Trunk
      [
        [1, 14],
        [1, 16],
        [0, 16],
      ],
    ],
    detailPaths: [
      // Ornaments
      [
        [1, 6],
        [2, 6],
        [2, 7],
        [1, 7],
        [1, 6],
      ],
      [
        [2, 9],
        [3, 9],
        [3, 10],
        [2, 10],
        [2, 9],
      ],
      [
        [4, 12],
        [5, 12],
        [5, 13],
        [4, 13],
        [4, 12],
      ],
    ],
    colorRegions: [
      // Star
      {
        points: [
          [0, 2],
          [1, 3],
          [0, 4],
        ],
        fill: '#F4C145',
      },
      // Evergreen foliage
      {
        points: [
          [0, 4],
          [3, 7],
          [2, 7],
          [5, 10],
          [3, 10],
          [7, 14],
          [0, 14],
        ],
        fill: '#469156',
      },
      // Trunk
      {
        points: [
          [0, 14],
          [1, 14],
          [1, 16],
          [0, 16],
        ],
        fill: '#8C5B3C',
      },
      // Ornaments
      {
        points: [
          [1, 6],
          [2, 6],
          [2, 7],
          [1, 7],
        ],
        fill: '#E55A5A',
      },
      {
        points: [
          [2, 9],
          [3, 9],
          [3, 10],
          [2, 10],
        ],
        fill: '#F4C145',
      },
      {
        points: [
          [4, 12],
          [5, 12],
          [5, 13],
          [4, 13],
        ],
        fill: '#E55A5A',
      },
    ],
  },

  // 16. CROWN
  {
    id: 'crown',
    name: 'Crown',
    category: 'seasonal',
    difficulty: 'Medium',
    outlinePaths: [
      // Three-peak crown silhouette
      [
        [0, 4],
        [2, 8],
        [4, 6],
        [5, 9],
        [7, 6],
        [6, 13],
        [0, 13],
      ],
      // Crown base band
      [
        [6, 13],
        [6, 15],
        [0, 15],
      ],
    ],
    detailPaths: [
      // Center jewel diamond
      [
        [0, 9],
        [1, 10],
        [0, 11],
      ],
      // Side jewel diamond
      [
        [4, 10],
        [5, 11],
        [4, 12],
        [3, 11],
        [4, 10],
      ],
      // Base band trim line
      [
        [0, 14],
        [6, 14],
      ],
    ],
    colorRegions: [
      // Gold crown body
      {
        points: [
          [0, 4],
          [2, 8],
          [4, 6],
          [5, 9],
          [7, 6],
          [6, 13],
          [0, 13],
        ],
        fill: '#F2C14E',
      },
      // Base trim band
      {
        points: [
          [0, 13],
          [6, 13],
          [6, 15],
          [0, 15],
        ],
        fill: '#D99B2B',
      },
      // Center ruby jewel
      {
        points: [
          [0, 9],
          [1, 10],
          [0, 11],
        ],
        fill: '#D94B5A',
      },
      // Side sapphire jewel
      {
        points: [
          [4, 10],
          [5, 11],
          [4, 12],
          [3, 11],
        ],
        fill: '#4A89DC',
      },
    ],
    accentMarks: [
      { from: [0, 2.2], to: [0, 3.2], stroke: '#F2B84B' },
      { from: [7.6, 5.2], to: [8.5, 4.6], stroke: '#F2B84B' },
    ],
  },
];

export const DESIGN_MAP: ReadonlyMap<string, SymmetryDesign> = new Map(
  SYMMETRY_DESIGNS.map((design) => [design.id, design])
);

export const DEFAULT_SELECTED_DESIGNS = ['cabbage'];
export const STARTER_PACK_DESIGNS = ['cabbage', 'owl', 'butterfly', 'rocket'];

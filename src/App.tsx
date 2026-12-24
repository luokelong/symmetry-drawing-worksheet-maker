import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import {
  SymmetryWorksheetCanvas,
  THEME_OPTIONS,
  getTotalSheetPageCount,
} from './components/SymmetryWorksheetCanvas';
import { DesignThumbnailSvg } from './components/DesignThumbnailSvg';
import {
  DEFAULT_SELECTED_DESIGNS,
  DESIGN_CATEGORIES,
  DESIGN_MAP,
  STARTER_PACK_DESIGNS,
  SYMMETRY_DESIGNS,
  type DesignCategory,
  type SymmetryDesign,
} from './data/symmetryDesigns';
import type {
  AxisStyle,
  HostContext,
  HostTier,
  MirrorMode,
  PaperSize,
  ReferencePosition,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

const TOOL_TITLE = 'Symmetry Drawing Worksheet Maker';
const TOOL_SUBTITLE = 'Customize designs, mirror side, tracing guides & themes';
const TOOL_SLUG = 'symmetry-drawing-worksheet-maker';

interface SymmetryFormState extends Record<string, unknown> {
  title: string;
  instructions: string;
  selectedDesignIds: string[];
  paperSize: PaperSize;
  themeId: ThemeId;
  mirrorMode: MirrorMode;
  showGridDots: boolean;
  axisStyle: AxisStyle;
  showTracingGuide: boolean;
  showReferenceGuide: boolean;
  referencePosition: ReferencePosition;
  showNameDate: boolean;
  includeAnswerKey: boolean;
}

const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);

const DEFAULT_FORM_STATE: SymmetryFormState = {
  title: 'Complete the Symmetry Drawing & Color',
  instructions:
    'Count the grid squares to mirror the other half, then color your drawing.',
  selectedDesignIds: [...DEFAULT_SELECTED_DESIGNS],
  paperSize: 'letter',
  themeId: 'ink-saver',
  mirrorMode: 'complete-right',
  showGridDots: true,
  axisStyle: 'solid',
  showTracingGuide: false,
  showReferenceGuide: true,
  referencePosition: 'bottom-right',
  showNameDate: true,
  includeAnswerKey: false,
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_MIRROR_MODES = new Set<MirrorMode>([
  'complete-right',
  'complete-left',
  'horizontal-fold',
]);
const VALID_AXIS_STYLES = new Set<AxisStyle>(['solid', 'dashed', 'dash-dot']);
const VALID_REF_POSITIONS = new Set<ReferencePosition>([
  'bottom-right',
  'bottom-center',
  'top-right',
]);

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: SymmetryFormState
): SymmetryFormState {
  const title =
    typeof raw.title === 'string' ? raw.title.slice(0, 80) : defaults.title;
  const instructions =
    typeof raw.instructions === 'string'
      ? raw.instructions.slice(0, 110)
      : defaults.instructions;

  let selectedDesignIds = defaults.selectedDesignIds;
  if (Array.isArray(raw.selectedDesignIds)) {
    const deduped: string[] = [];
    for (const item of raw.selectedDesignIds) {
      if (
        typeof item === 'string' &&
        DESIGN_MAP.has(item) &&
        !deduped.includes(item)
      ) {
        deduped.push(item);
      }
    }
    if (deduped.length > 0) {
      selectedDesignIds = deduped;
    }
  }

  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;

  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  const mirrorMode: MirrorMode =
    typeof raw.mirrorMode === 'string' &&
    VALID_MIRROR_MODES.has(raw.mirrorMode as MirrorMode)
      ? (raw.mirrorMode as MirrorMode)
      : defaults.mirrorMode;

  const axisStyle: AxisStyle =
    typeof raw.axisStyle === 'string' &&
    VALID_AXIS_STYLES.has(raw.axisStyle as AxisStyle)
      ? (raw.axisStyle as AxisStyle)
      : defaults.axisStyle;

  const referencePosition: ReferencePosition =
    typeof raw.referencePosition === 'string' &&
    VALID_REF_POSITIONS.has(raw.referencePosition as ReferencePosition)
      ? (raw.referencePosition as ReferencePosition)
      : defaults.referencePosition;

  return {
    title,
    instructions,
    selectedDesignIds,
    paperSize,
    themeId,
    mirrorMode,
    showGridDots:
      typeof raw.showGridDots === 'boolean' ? raw.showGridDots : defaults.showGridDots,
    axisStyle,
    showTracingGuide:
      typeof raw.showTracingGuide === 'boolean'
        ? raw.showTracingGuide
        : defaults.showTracingGuide,
    showReferenceGuide:
      typeof raw.showReferenceGuide === 'boolean'
        ? raw.showReferenceGuide
        : defaults.showReferenceGuide,
    referencePosition,
    showNameDate:
      typeof raw.showNameDate === 'boolean' ? raw.showNameDate : defaults.showNameDate,
    includeAnswerKey:
      typeof raw.includeAnswerKey === 'boolean'
        ? raw.includeAnswerKey
        : defaults.includeAnswerKey,
  };
}

function toSafeFilename(rawTitle: string): string {
  const slug = rawTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

interface ToggleRowProps {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}

function ToggleRow({ id, label, description, checked, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 py-1">
      <div className="min-w-0">
        <label htmlFor={id} className="text-xs font-medium text-slate-800 block cursor-pointer">
          {label}
        </label>
        <p className="text-[11px] text-slate-500 leading-snug">{description}</p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-10 shrink-0 items-center rounded-full border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
          checked
            ? 'bg-slate-900 border-slate-900'
            : 'bg-slate-200 border-slate-300 hover:bg-slate-300/80'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0.5'
          }`}
        />
      </button>
    </div>
  );
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    title,
    instructions,
    selectedDesignIds,
    paperSize,
    themeId,
    mirrorMode,
    showGridDots,
    axisStyle,
    showTracingGuide,
    showReferenceGuide,
    referencePosition,
    showNameDate,
    includeAnswerKey,
  } = formState;

  const [activeCategory, setActiveCategory] = useState<'all' | DesignCategory>('all');

  const updateFormField = useCallback(
    <K extends keyof SymmetryFormState>(field: K, value: SymmetryFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const selectedDesigns = useMemo<SymmetryDesign[]>(() => {
    const resolved = selectedDesignIds
      .map((id) => DESIGN_MAP.get(id))
      .filter((item): item is SymmetryDesign => Boolean(item));
    return resolved.length > 0 ? resolved : [SYMMETRY_DESIGNS[0]];
  }, [selectedDesignIds]);

  const filteredDesigns = useMemo(() => {
    if (activeCategory === 'all') {
      return SYMMETRY_DESIGNS;
    }
    return SYMMETRY_DESIGNS.filter((d) => d.category === activeCategory);
  }, [activeCategory]);

  const pageCount = getTotalSheetPageCount(selectedDesigns.length, includeAnswerKey);
  const answerKeyPageCount = pageCount - selectedDesigns.length;

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  // Trim ref array cleanly whenever packet pageCount changes
  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleToggleDesign = useCallback(
    (designId: string) => {
      setFormState((prev) => {
        const exists = prev.selectedDesignIds.includes(designId);
        if (exists) {
          if (prev.selectedDesignIds.length <= 1) {
            showToast({
              tone: 'info',
              title: 'At least one design required',
              detail: 'Keep at least one symmetry illustration selected for your worksheet.',
            });
            return prev;
          }
          return {
            ...prev,
            selectedDesignIds: prev.selectedDesignIds.filter((id) => id !== designId),
          };
        }
        return {
          ...prev,
          selectedDesignIds: [...prev.selectedDesignIds, designId],
        };
      });
    },
    [setFormState, showToast]
  );

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    setActiveCategory('all');
    showToast({
      tone: 'info',
      title: 'Worksheet reset',
      detail: 'Restored default Cabbage sheet, grid guides, US Letter, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(title);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector (top bar across desktop & mobile) */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Worksheet Header & Packet */}
      <section aria-labelledby="section-header" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-header" className="text-xs font-semibold text-slate-900">
            1. Worksheet Header &amp; Packet
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="sheet-title" className="text-xs font-medium text-slate-700">
              Worksheet Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {title.length}/80
            </span>
          </div>
          <input
            id="sheet-title"
            type="text"
            value={title}
            maxLength={80}
            onChange={(e) => updateFormField('title', e.target.value)}
            placeholder="Complete the Symmetry Drawing & Color"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="sheet-instructions" className="text-xs font-medium text-slate-700">
              Instructions
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {instructions.length}/110
            </span>
          </div>
          <input
            id="sheet-instructions"
            type="text"
            value={instructions}
            maxLength={110}
            onChange={(e) => updateFormField('instructions', e.target.value)}
            placeholder="Count the grid squares to mirror the other half, then color your drawing."
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="pt-1 space-y-2 border-t border-slate-100">
          <ToggleRow
            id="toggle-name-date"
            label="Student Name & Date Line"
            description="Add a clean classroom header row at the top"
            checked={showNameDate}
            onChange={(val) => updateFormField('showNameDate', val)}
          />
          <ToggleRow
            id="toggle-answer-key"
            label="Include Answer Key"
            description={
              includeAnswerKey
                ? `Appends ${answerKeyPageCount} compact 2×2 solution ${answerKeyPageCount === 1 ? 'page' : 'pages'}`
                : 'Append compact 2×2 completed grid solutions at the end'
            }
            checked={includeAnswerKey}
            onChange={(val) => updateFormField('includeAnswerKey', val)}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Symmetry Designs */}
      <section aria-labelledby="section-designs" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-designs" className="text-xs font-semibold text-slate-900">
            2. Symmetry Designs
          </h2>
          <span className="text-[11px] text-slate-500 font-tabular whitespace-nowrap">
            {`${selectedDesigns.length} selected · ${pageCount} ${pageCount === 1 ? 'page' : 'pages'}`}
          </span>
        </div>

        {/* Quick-Pack Presets */}
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="text-slate-500">Quick packet:</span>
          <div className="inline-flex items-center gap-2 font-medium">
            <button
              type="button"
              onClick={() => updateFormField('selectedDesignIds', [...DEFAULT_SELECTED_DESIGNS])}
              className="text-slate-600 hover:text-slate-900 underline underline-offset-2 cursor-pointer"
            >
              Cabbage (1)
            </button>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <button
              type="button"
              onClick={() => updateFormField('selectedDesignIds', [...STARTER_PACK_DESIGNS])}
              className="text-slate-600 hover:text-slate-900 underline underline-offset-2 cursor-pointer"
            >
              Starter 4-Pack
            </button>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <button
              type="button"
              onClick={() =>
                updateFormField(
                  'selectedDesignIds',
                  SYMMETRY_DESIGNS.map((d) => d.id)
                )
              }
              className="text-slate-600 hover:text-slate-900 underline underline-offset-2 cursor-pointer"
            >
              All ({SYMMETRY_DESIGNS.length})
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter designs by category"
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
        >
          {DESIGN_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  active
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Multi-Select Design Grid */}
        <div className="grid grid-cols-2 gap-2">
          {filteredDesigns.map((design) => {
            const orderIndex = selectedDesignIds.indexOf(design.id);
            const isSelected = orderIndex !== -1;
            return (
              <button
                key={design.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleToggleDesign(design.id)}
                className={`p-2 rounded-xl border-2 text-left transition-colors flex items-center gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div className="w-11 h-11 rounded-lg border border-slate-200/90 bg-white flex items-center justify-center shrink-0">
                  <DesignThumbnailSvg design={design} size={38} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-semibold text-slate-900 truncate">
                      {design.name}
                    </span>
                    {isSelected ? (
                      <span
                        className="inline-flex items-center justify-center w-4 h-4 rounded-md bg-slate-900 text-white text-[10px] font-semibold font-tabular shrink-0"
                        aria-hidden="true"
                      >
                        {selectedDesigns.length > 1 ? (
                          orderIndex + 1
                        ) : (
                          <Check className="w-2.5 h-2.5" />
                        )}
                      </span>
                    ) : null}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                    {design.difficulty}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Grid & Drawing Aids */}
      <section aria-labelledby="section-aids" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-aids" className="text-xs font-semibold text-slate-900">
            3. Grid &amp; Drawing Aids
          </h2>
          <span className="text-[11px] text-slate-500 font-tabular whitespace-nowrap">
            18 × 18 Grid
          </span>
        </div>

        {/* Symmetry Mirror Direction */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">
            Symmetry Direction
          </span>
          <div
            role="group"
            aria-label="Symmetry direction"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
          >
            {(
              [
                { id: 'complete-right', label: 'Draw Right' },
                { id: 'complete-left', label: 'Draw Left' },
                { id: 'horizontal-fold', label: 'Horizontal' },
              ] as const
            ).map((opt) => {
              const active = mirrorMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateFormField('mirrorMode', opt.id)}
                  className={`min-h-[32px] px-2 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Symmetry Axis Style */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">
            Symmetry Axis Style
          </span>
          <div
            role="group"
            aria-label="Symmetry axis line style"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
          >
            {(
              [
                { id: 'solid', label: 'Solid Bold' },
                { id: 'dashed', label: 'Dashed' },
                { id: 'dash-dot', label: 'Dash-Dot' },
              ] as const
            ).map((opt) => {
              const active = axisStyle === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateFormField('axisStyle', opt.id)}
                  className={`min-h-[32px] px-2 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid & Tracing Toggles */}
        <div className="space-y-2 pt-1">
          <ToggleRow
            id="toggle-grid-dots"
            label="Grid Intersection Dots"
            description="Show anchor dots at every grid vertex for easier counting"
            checked={showGridDots}
            onChange={(val) => updateFormField('showGridDots', val)}
          />
          <ToggleRow
            id="toggle-tracing-guide"
            label="Faint Tracing Guide (Dashed)"
            description="Add subtle dashed mirror hints for younger learners"
            checked={showTracingGuide}
            onChange={(val) => updateFormField('showTracingGuide', val)}
          />
          <ToggleRow
            id="toggle-reference-guide"
            label="Colored Reference Guide"
            description="Display the finished colored illustration on the sheet"
            checked={showReferenceGuide}
            onChange={(val) => updateFormField('showReferenceGuide', val)}
          />
        </div>

        {/* Reference Guide Position (visible when guide is enabled) */}
        {showReferenceGuide ? (
          <div className="space-y-1.5 pt-1">
            <span className="text-xs font-medium text-slate-700 block">
              Reference Guide Position
            </span>
            <div
              role="group"
              aria-label="Colored reference guide position"
              className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
            >
              {(
                [
                  { id: 'bottom-right', label: 'Bottom Right' },
                  { id: 'bottom-center', label: 'Centered' },
                  { id: 'top-right', label: 'Top Right' },
                ] as const
              ).map((opt) => {
                const active = referencePosition === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateFormField('referencePosition', opt.id)}
                    className={`min-h-[32px] px-2 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                      active
                        ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 24–32 lb (90–120 gsm) bright white paper
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Keep Grid Squares Exact
          </strong>
          Print at <strong>100% / Actual Size</strong> (disable &ldquo;Fit to Page&rdquo;) so every
          symmetry grid square stays perfectly even for counting.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Pencil &amp; Coloring Friendly
          </strong>
          Use 24–32 lb paper so erasers don&rsquo;t tear the sheet and colored pencils or crayons
          blend smoothly without bleeding through.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Reusable Dry-Erase Option
          </strong>
          Slide printed worksheets into clear page protectors or laminate them for reusable
          fine-motor classroom centers with dry-erase markers.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle={TOOL_TITLE}
      toolSubtitle={TOOL_SUBTITLE}
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <SymmetryWorksheetCanvas
          title={title}
          instructions={instructions}
          designs={selectedDesigns}
          paper={paper}
          themeId={themeId}
          mirrorMode={mirrorMode}
          showGridDots={showGridDots}
          axisStyle={axisStyle}
          showTracingGuide={showTracingGuide}
          showReferenceGuide={showReferenceGuide}
          referencePosition={referencePosition}
          showNameDate={showNameDate}
          includeAnswerKey={includeAnswerKey}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  RotateCcw,
  Route,
  Search,
  Tag,
  Compass,
} from 'lucide-react';
import { CERTAINTY_META, REGION_LABELS, UI_COPY } from '../data/i18n';
import { Language, Prophet, RegionId } from '../types/atlas';
import { ErrorBoundary } from './ErrorBoundary';
import { GlobeScene } from './GlobeScene';

interface AtlasViewProps {
  prophets: Prophet[];
  selectedProphetId: string | null;
  onSelectProphet: (id: string) => void;
  language: Language;
  focusTarget: { lat: number; lng: number; seq: number } | null;
  initialRegionFilter?: RegionId | 'all';
}

export function AtlasView({
  prophets,
  selectedProphetId,
  onSelectProphet,
  language,
  focusTarget,
  initialRegionFilter = 'all',
}: AtlasViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [regionFilter, setRegionFilter] = useState<RegionId | 'all'>(initialRegionFilter);
  const [searchQuery, setSearchQuery] = useState('');
  const [showArcs, setShowArcs] = useState(true);
  const [showLabels, setShowLabels] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [controlsOpen, setControlsOpen] = useState(true);
  const [legendOpen, setLegendOpen] = useState(false);
  const [unspecifiedOpen, setUnspecifiedOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [zoomSignal, setZoomSignal] = useState({ delta: 0, seq: 0 });

  useEffect(() => {
    setRegionFilter(initialRegionFilter);
  }, [initialRegionFilter]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const filteredProphets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return prophets.filter((p) => {
      if (regionFilter !== 'all' && p.regionId !== regionFilter) return false;
      if (!q) return true;
      return (
        p.nameEn.toLowerCase().includes(q) ||
        p.nameAr.includes(q) ||
        p.nameBn.toLowerCase().includes(q) ||
        p.location.regionLabel.en.toLowerCase().includes(q) ||
        p.location.regionLabel.bn.toLowerCase().includes(q)
      );
    });
  }, [prophets, regionFilter, searchQuery]);

  const mappedProphets = useMemo(
    () => filteredProphets.filter((p) => typeof p.location.lat === 'number'),
    [filteredProphets],
  );

  const unspecifiedProphets = useMemo(
    () => prophets.filter((p) => typeof p.location.lat !== 'number'),
    [prophets],
  );

  const toggleFullscreen = async () => {
    if (isFullscreen && !document.fullscreenElement) {
      setIsFullscreen(false);
      return;
    }
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback safely when fullscreen is blocked in sandboxed iframes
      setIsFullscreen((prev) => !prev);
    }
  };

  useEffect(() => {
    if (!isFullscreen || selectedProphetId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen, selectedProphetId]);

  const quickSearchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return prophets
      .filter(
        (p) =>
          p.nameEn.toLowerCase().includes(q) ||
          p.nameAr.includes(q) ||
          p.nameBn.toLowerCase().includes(q) ||
          p.location.regionLabel.en.toLowerCase().includes(q) ||
          p.location.regionLabel.bn.toLowerCase().includes(q),
      )
      .slice(0, 6);
  }, [prophets, searchQuery]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden bg-[#09090B] ${
        isFullscreen ? 'fixed inset-0 z-50 h-screen' : 'h-[calc(100vh-4rem)] min-h-[580px]'
      }`}
    >
      {/* Full-viewport 3D Canvas Layer */}
      {!webglFailed ? (
        <ErrorBoundary
          fallback={
            <FallbackAtlasList
              prophets={filteredProphets}
              language={language}
              onSelectProphet={onSelectProphet}
            />
          }
        >
          <GlobeScene
            prophets={mappedProphets}
            selectedProphetId={selectedProphetId}
            onSelectProphet={onSelectProphet}
            language={language}
            showArcs={showArcs}
            showLabels={showLabels}
            autoRotate={autoRotate}
            resetSignal={resetSignal}
            zoomSignal={zoomSignal}
            focusTarget={focusTarget}
            onWebGLFail={() => setWebglFailed(true)}
            onWebGLRestore={() => setWebglFailed(false)}
          />
        </ErrorBoundary>
      ) : (
        <FallbackAtlasList
          prophets={filteredProphets}
          language={language}
          onSelectProphet={onSelectProphet}
        />
      )}

      {/* Minimal Top-Left Search & Title Anchor (solid dark surface, zero backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute left-4 top-4 md:left-6 md:top-5 z-20 flex max-w-[min(280px,calc(100vw-180px))] sm:max-w-[300px] md:max-w-[310px] flex-col gap-2">
        <div className="pointer-events-auto border border-[#2C2924] bg-[#0D0D10]/94 p-3">
          <div className="flex items-center gap-2 border-b border-[#2C2924] pb-2">
            <Search className="h-3.5 w-3.5 shrink-0 text-[#D6AD60]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={UI_COPY.atlas.searchPlaceholder[language]}
              aria-label="Search prophets on atlas"
              className="w-full bg-transparent text-xs text-[#EAE4D9] placeholder:text-[#787166] focus:outline-none"
            />
          </div>
          {quickSearchMatches.length > 0 && (
            <div className="mt-2 flex flex-col divide-y divide-[#22201C]">
              {quickSearchMatches.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onSelectProphet(p.id);
                    setSearchQuery('');
                  }}
                  className="flex cursor-pointer items-center justify-between gap-2 py-2 text-left text-xs text-[#EAE4D9] transition-colors hover:text-[#D6AD60]"
                >
                  <span>
                    {language === 'en' ? p.nameEn : p.nameBn}
                    <span className="ml-2 text-[#8C8375]">
                      · {CERTAINTY_META[p.certainty][language === 'en' ? 'shortEn' : 'shortBn']}
                    </span>
                  </span>
                  <span className="font-arabic text-sm text-[#D6AD60]">{p.nameAr}</span>
                </button>
              ))}
            </div>
          )}
          <div className="mt-2 flex items-center justify-between text-[11px] text-[#8C8375]">
            <span className="tabular-nums">
              {mappedProphets.length} {language === 'en' ? 'placed' : 'মানচিত্রে'} ·{' '}
              {unspecifiedProphets.length} {language === 'en' ? 'unplaced' : 'অনির্দিষ্ট'}
            </span>
            <button
              type="button"
              onClick={() => setUnspecifiedOpen((prev) => !prev)}
              className="cursor-pointer whitespace-nowrap text-[#D6AD60] hover:text-[#E5C27D]"
            >
              {language === 'en' ? 'View unplaced' : 'অনির্দিষ্ট তালিকা'}
            </button>
          </div>
        </div>

        {/* Unspecified Locations Drawer (honoring strict honesty — no fake pins) */}
        {unspecifiedOpen && (
          <div className="pointer-events-auto border border-[#2C2924] bg-[#0D0D10]/96 p-3">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[11px] font-medium tracking-wide text-[#D6AD60]">
                {UI_COPY.atlas.unspecifiedTrayTitle[language]}
              </p>
              <button
                type="button"
                onClick={() => setUnspecifiedOpen(false)}
                className="cursor-pointer text-[11px] text-[#8C8375] hover:text-[#EAE4D9]"
              >
                ×
              </button>
            </div>
            <div className="flex flex-col gap-1">
              {unspecifiedProphets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectProphet(p.id)}
                  className="flex cursor-pointer items-center justify-between border border-[#22201C] bg-[#141418] px-2.5 py-1.5 text-xs text-[#EAE4D9] transition-colors hover:border-[#D6AD60] hover:bg-[#09251D]"
                >
                  <span>{language === 'en' ? p.nameEn : p.nameBn}</span>
                  <span className="font-arabic text-sm text-[#9E8048]">{p.nameAr}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Top-Right Compact Utility Buttons (Legend + Fullscreen + Zoom) */}
      <div className="absolute right-4 top-4 md:right-6 md:top-5 z-20 flex flex-col items-end gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setLegendOpen((prev) => !prev)}
            aria-label={UI_COPY.atlas.legendTitle[language]}
            className={`inline-flex h-9 cursor-pointer items-center gap-1.5 border px-3 text-xs transition-colors ${
              legendOpen
                ? 'border-[#D6AD60] bg-[#09251D] text-[#F3ECE0]'
                : 'border-[#2C2924] bg-[#0D0D10]/94 text-[#B8AD9B] hover:border-[#D6AD60] hover:text-[#EAE4D9]'
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5 text-[#D6AD60]" />
            <span className="hidden sm:inline whitespace-nowrap">
              {UI_COPY.atlas.legendTitle[language]}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setZoomSignal((s) => ({ delta: -0.75, seq: s.seq + 1 }))}
            aria-label={UI_COPY.atlas.zoomIn[language]}
            className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#2C2924] bg-[#0D0D10]/94 text-[#B8AD9B] transition-colors hover:border-[#D6AD60] hover:text-[#EAE4D9]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setZoomSignal((s) => ({ delta: 0.75, seq: s.seq + 1 }))}
            aria-label={UI_COPY.atlas.zoomOut[language]}
            className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#2C2924] bg-[#0D0D10]/94 text-[#B8AD9B] transition-colors hover:border-[#D6AD60] hover:text-[#EAE4D9]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={
              isFullscreen ? UI_COPY.atlas.exitFullscreen[language] : UI_COPY.atlas.fullscreen[language]
            }
            className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#2C2924] bg-[#0D0D10]/94 text-[#B8AD9B] transition-colors hover:border-[#D6AD60] hover:text-[#EAE4D9]"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* Collapsible Map Legend */}
        {legendOpen && (
          <div className="w-72 border border-[#2C2924] bg-[#0D0D10]/96 p-4 text-xs">
            <h3 className="font-display text-xs font-semibold tracking-[0.1em] text-[#D6AD60]">
              {UI_COPY.atlas.legendTitle[language]}
            </h3>
            <div className="mt-3 space-y-3">
              {(['confirmed', 'disputed', 'uncertain'] as const).map((tier) => (
                <div key={tier} className="flex items-start gap-2.5">
                  <span
                    className={`mt-1 inline-block h-2.5 w-2.5 shrink-0 ${
                      tier === 'confirmed'
                        ? 'rotate-45 bg-[#D6AD60]'
                        : tier === 'disputed'
                          ? 'rounded-full border border-[#9C8255]'
                          : 'border border-dashed border-[#6E7A74]'
                    }`}
                  />
                  <div>
                    <p className="font-medium text-[#EAE4D9]">{CERTAINTY_META[tier][language]}</p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-[#9A9184]">
                      {language === 'en'
                        ? CERTAINTY_META[tier].descEn
                        : CERTAINTY_META[tier].descBn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Collapsible Unified Bottom Control Dock (zero side-flank occlusion) */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 z-20 flex w-[min(920px,95vw)] -translate-x-1/2 flex-col items-center">
        <button
          type="button"
          onClick={() => setControlsOpen((prev) => !prev)}
          className="pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 border border-b-0 border-[#2C2924] bg-[#0D0D10]/94 px-3 py-1 text-[11px] text-[#B8AD9B] transition-colors hover:text-[#D6AD60]"
        >
          {controlsOpen ? (
            <>
              <ChevronDown className="h-3 w-3" />
              <span className="whitespace-nowrap">{UI_COPY.atlas.hideControls[language]}</span>
            </>
          ) : (
            <>
              <ChevronUp className="h-3 w-3" />
              <span className="whitespace-nowrap">{UI_COPY.atlas.showControls[language]}</span>
            </>
          )}
        </button>

        {controlsOpen && (
          <div className="pointer-events-auto flex w-full flex-col gap-2.5 border border-[#2C2924] bg-[#0D0D10]/95 px-4 py-3 md:flex-row md:items-center md:justify-between">
            {/* Region Filter Controls */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
              <button
                type="button"
                onClick={() => setRegionFilter('all')}
                className={`cursor-pointer whitespace-nowrap shrink-0 px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                  regionFilter === 'all'
                    ? 'bg-[#09251D] text-[#D6AD60] border border-[#D6AD60]/50'
                    : 'text-[#B8AD9B] border border-transparent hover:text-[#EAE4D9]'
                }`}
              >
                {UI_COPY.atlas.allRegions[language]}
              </button>
              {(
                ['hijaz', 'levant', 'egypt_sinai', 'mesopotamia', 'southern_arabia'] as RegionId[]
              ).map((rid) => (
                <button
                  key={rid}
                  type="button"
                  onClick={() => setRegionFilter(rid)}
                  className={`cursor-pointer whitespace-nowrap shrink-0 px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                    regionFilter === rid
                      ? 'bg-[#09251D] text-[#D6AD60] border border-[#D6AD60]/50'
                      : 'text-[#B8AD9B] border border-transparent hover:text-[#EAE4D9]'
                  }`}
                >
                  {REGION_LABELS[rid][language].split(' (')[0]}
                </button>
              ))}
            </div>

            {/* Map Layer Toggles */}
            <div className="flex items-center gap-1.5 border-t border-[#22201C] pt-2 md:border-t-0 md:border-l md:pl-3 md:pt-0 shrink-0">
              <button
                type="button"
                onClick={() => setShowArcs((prev) => !prev)}
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 border px-2.5 py-1.5 text-[11px] transition-colors ${
                  showArcs
                    ? 'border-[#D6AD60]/45 bg-[#1B1812] text-[#D6AD60]'
                    : 'border-[#2C2924] text-[#8C8375] hover:text-[#EAE4D9]'
                }`}
              >
                <Route className="h-3 w-3" />
                <span>{UI_COPY.atlas.showArcs[language]}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowLabels((prev) => !prev)}
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 border px-2.5 py-1.5 text-[11px] transition-colors ${
                  showLabels
                    ? 'border-[#D6AD60]/45 bg-[#1B1812] text-[#D6AD60]'
                    : 'border-[#2C2924] text-[#8C8375] hover:text-[#EAE4D9]'
                }`}
              >
                <Tag className="h-3 w-3" />
                <span>{UI_COPY.atlas.showLabels[language]}</span>
              </button>

              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 border px-2.5 py-1.5 text-[11px] transition-colors ${
                  autoRotate
                    ? 'border-[#D6AD60]/45 bg-[#1B1812] text-[#D6AD60]'
                    : 'border-[#2C2924] text-[#8C8375] hover:text-[#EAE4D9]'
                }`}
              >
                <Compass className="h-3 w-3" />
                <span>{UI_COPY.atlas.autoRotate[language]}</span>
              </button>

              <button
                type="button"
                onClick={() => setResetSignal((s) => s + 1)}
                title={UI_COPY.atlas.resetView[language]}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 border border-[#2C2924] px-2.5 py-1.5 text-[11px] text-[#B8AD9B] transition-colors hover:border-[#D6AD60] hover:text-[#EAE4D9]"
              >
                <RotateCcw className="h-3 w-3" />
                <span className="hidden sm:inline">{UI_COPY.atlas.resetView[language]}</span>
              </button>
            </div>
          </div>
        )}
        <p className="mt-1.5 hidden text-[11px] text-[#8C8375] sm:block">
          {UI_COPY.atlas.dragHint[language]}
        </p>
      </div>
    </div>
  );
}

function FallbackAtlasList({
  prophets,
  language,
  onSelectProphet,
}: {
  prophets: Prophet[];
  language: Language;
  onSelectProphet: (id: string) => void;
}) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center overflow-y-auto bg-[#0D0D10] p-6">
      <div className="max-w-3xl text-center">
        <p className="font-display text-lg text-[#D6AD60]">
          {UI_COPY.brand[language]}
        </p>
        <p className="mt-2 text-sm text-[#B8AD9B]">
          {UI_COPY.atlas.webglFallback[language]}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
          {prophets.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectProphet(p.id)}
              className="cursor-pointer border border-[#2C2924] bg-[#151519] px-3 py-2.5 text-left transition-colors hover:border-[#D6AD60] hover:bg-[#09251D]"
            >
              <div className="text-xs font-medium text-[#EAE4D9]">
                {language === 'en' ? p.nameEn : p.nameBn}
              </div>
              <div className="font-arabic text-sm text-[#9E8048]">{p.nameAr}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

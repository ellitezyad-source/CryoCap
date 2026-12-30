import React, { useCallback, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Grid,
  Maximize2,
  Minimize2,
  MonitorPlay,
  StickyNote,
  X,
} from 'lucide-react';
import { DECK_SLIDES } from '../../data/slidesData';
import {
  Slide1Cover,
  Slide2GapObjective,
  Slide3Architecture,
  Slide4Chemistry,
  Slide5ThermalBudget,
  Slide6Upgrades,
} from './slides/SlidesPartA';
import {
  Slide7DigitalTwin,
  Slide8ModelPredictions,
  Slide9BenchAndSafety,
  Slide10Protocol,
  Slide11Economics,
  Slide12RoadmapClose,
} from './slides/SlidesPartB';

interface DeckStageProps {
  onOpenSimulator: (sectionId?: string) => void;
}

const VIRTUAL_W = 1280;
const VIRTUAL_H = 720;

export function DeckStage({ onOpenSimulator }: DeckStageProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [showNotes, setShowNotes] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [scale, setScale] = useState(1);

  const total = DECK_SLIDES.length;
  const activeSlide = DECK_SLIDES[index];

  // Dynamic 16:9 viewport scaling with reserve for subtle bottom control rail
  useEffect(() => {
    const computeScale = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const padX = vw < 768 ? 12 : 28;
      const padY = showNotes ? 148 : 72;
      const s = Math.min((vw - padX) / VIRTUAL_W, (vh - padY) / VIRTUAL_H);
      setScale(Math.max(0.25, Math.min(s, 1.55)));
    };
    computeScale();
    window.addEventListener('resize', computeScale);
    return () => window.removeEventListener('resize', computeScale);
  }, [showNotes]);

  const goTo = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(total - 1, nextIdx));
      if (clamped === index) return;
      setDirection(clamped > index ? 'next' : 'prev');
      setIndex(clamped);
      setShowGrid(false);
    },
    [index, total]
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if embedded preview iframe blocks fullscreen API
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Keyboard navigation: Left/Right/Space/Home/End/N/F/G/Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        if (!showGrid) next();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (!showGrid) prev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(total - 1);
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setShowNotes((v) => !v);
      } else if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        setShowGrid((v) => !v);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        void toggleFullscreen();
      } else if (e.key === 'Escape') {
        setShowGrid(false);
        setShowNotes(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goTo, next, prev, showGrid, toggleFullscreen, total]);

  const renderSlide = (slideNumber: number) => {
    switch (slideNumber) {
      case 1:
        return <Slide1Cover onOpenSimulator={() => onOpenSimulator('overview')} />;
      case 2:
        return <Slide2GapObjective />;
      case 3:
        return <Slide3Architecture />;
      case 4:
        return <Slide4Chemistry />;
      case 5:
        return <Slide5ThermalBudget />;
      case 6:
        return <Slide6Upgrades />;
      case 7:
        return <Slide7DigitalTwin onOpenSimulator={() => onOpenSimulator('simulator')} />;
      case 8:
        return <Slide8ModelPredictions />;
      case 9:
        return <Slide9BenchAndSafety />;
      case 10:
        return <Slide10Protocol />;
      case 11:
        return <Slide11Economics />;
      case 12:
        return <Slide12RoadmapClose onOpenSimulator={() => onOpenSimulator('overview')} />;
      default:
        return <Slide1Cover onOpenSimulator={() => onOpenSimulator('overview')} />;
    }
  };

  const progressPct = ((index + 1) / total) * 100;

  return (
    <div className="fixed inset-0 poster-stage-backdrop flex flex-col overflow-hidden select-none">
      {/* Main 16:9 centered canvas */}
      <div className="flex-1 flex items-center justify-center relative overflow-hidden">
        <div
          style={{
            width: `${VIRTUAL_W}px`,
            height: `${VIRTUAL_H}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
          }}
          className="shrink-0 rounded-[18px] overflow-hidden shadow-[0_26px_70px_-18px_rgba(7,34,68,0.34)] ring-1 ring-[#0A2D57]/20"
        >
          <div
            key={index}
            className={`w-full h-full ${
              direction === 'next' ? 'slide-enter-next' : 'slide-enter-prev'
            }`}
          >
            {renderSlide(activeSlide.id)}
          </div>
        </div>
      </div>

      {/* Collapsible Speaker Notes Drawer (N key) */}
      {showNotes && (
        <div
          role="region"
          aria-label="Speaker notes"
          className="shrink-0 bg-white/95 backdrop-blur-md border-t border-[#9CC5E6] px-6 py-3 flex items-start justify-between gap-6 max-h-[112px] overflow-y-auto shadow-lg"
        >
          <div className="max-w-5xl mx-auto flex items-start gap-4 w-full">
            <div className="shrink-0 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#0369A1] pt-0.5 whitespace-nowrap">
              Slide {String(activeSlide.id).padStart(2, '0')} · 15–20s Cue
            </div>
            <p className="text-[14px] leading-[1.45] text-[#0A2240] select-text">
              {activeSlide.speakerNote}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowNotes(false)}
            aria-label="Close speaker notes"
            className="text-[#475569] hover:text-[#0A2240] p-1 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Bottom control rail matched to CryoCap poster light blue + navy */}
      <footer className="shrink-0 h-[56px] bg-white/88 backdrop-blur-md border-t border-[#8BBCE1] px-4 sm:px-6 flex items-center justify-between gap-4 relative">
        {/* Hairline continuous progress bar at top edge of rail */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C5E0F5]">
          <div
            className="h-full bg-[#0A2D57] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Left: Deck label */}
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-[11.5px] font-bold text-[#0A2D57] whitespace-nowrap">
            BMED-05
          </span>
          <span className="hidden md:inline text-[12.5px] text-[#335174] font-medium truncate">
            {activeSlide.section} · {activeSlide.title}
          </span>
        </div>

        {/* Center: Prev / 12 clickable dot rail / Counter / Next */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={prev}
            disabled={index === 0}
            aria-label="Previous slide"
            className="w-8 h-8 rounded-full flex items-center justify-center bg-[#DCEEFB] hover:bg-[#BFDEF6] text-[#0A2240] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="hidden sm:flex items-center gap-1.5" role="tablist" aria-label="Slide progress">
            {DECK_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to slide ${s.id}: ${s.title}`}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === index
                    ? 'w-6 bg-[#0A2D57]'
                    : i < index
                    ? 'w-2 bg-[#0284C7] hover:bg-[#0A2D57]'
                    : 'w-2 bg-[#9AC4E6] hover:bg-[#5B9BD0]'
                }`}
              />
            ))}
          </div>

          <span className="font-mono text-[12px] font-bold text-[#0A2240] tabular-nums w-[52px] text-center">
            {String(index + 1).padStart(2, '0')} / {total}
          </span>

          <button
            type="button"
            onClick={next}
            disabled={index === total - 1}
            aria-label="Next slide"
            className="w-8 h-8 rounded-full flex items-center justify-center bg-[#DCEEFB] hover:bg-[#BFDEF6] text-[#0A2240] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Right: Action controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenSimulator('overview')}
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0A2D57] hover:bg-[#133F75] text-white text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <MonitorPlay className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
            Full Website &amp; Twin
          </button>
          <button
            type="button"
            onClick={() => setShowNotes((v) => !v)}
            aria-label="Toggle speaker notes (N)"
            title="Speaker Notes (N)"
            className={`px-2.5 py-1.5 rounded-lg text-[12px] font-mono font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              showNotes
                ? 'bg-[#0284C7] text-white'
                : 'bg-[#DCEEFB] hover:bg-[#BFDEF6] text-[#0A2240]'
            }`}
          >
            <StickyNote className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Notes</span>
          </button>
          <button
            type="button"
            onClick={() => setShowGrid((v) => !v)}
            aria-label="Slide overview grid (G)"
            title="Slide Grid (G)"
            className={`p-2 rounded-lg transition-colors cursor-pointer ${
              showGrid
                ? 'bg-[#0284C7] text-white'
                : 'bg-[#DCEEFB] hover:bg-[#BFDEF6] text-[#0A2240]'
            }`}
          >
            <Grid className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen (F)' : 'Enter fullscreen (F)'}
            title="Fullscreen (F)"
            className="p-2 rounded-lg bg-[#DCEEFB] hover:bg-[#BFDEF6] text-[#0A2240] transition-colors cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </footer>

      {/* Slide Overview Grid Modal (G key) */}
      {showGrid && (
        <div
          role="dialog"
          aria-label="Slide overview grid"
          className="fixed inset-0 z-50 poster-sky-bg p-8 flex flex-col"
        >
          <div className="flex items-center justify-between mb-6 max-w-6xl mx-auto w-full">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#0A2240]">
                BMED-05 · All 12 Slides
              </h2>
              <p className="text-sm text-[#335174] font-medium">
                Click any slide to jump directly · Press G or Esc to close
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowGrid(false)}
              aria-label="Close slide grid"
              className="p-2 rounded-xl bg-white/85 hover:bg-white text-[#0A2240] border border-[#8BBCE1] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto w-full overflow-y-auto pb-6">
            {DECK_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(i)}
                className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                  i === index
                    ? 'bg-[#0A2D57] border-[#0A2D57] text-white shadow-lg'
                    : 'bg-white/90 border-[#9AC4E6] text-[#0A2240] hover:bg-white hover:border-[#0284C7]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`font-mono text-xs font-bold ${i === index ? 'text-[#7DD3FC]' : 'text-[#0284C7]'}`}>
                    {String(s.id).padStart(2, '0')}
                  </span>
                  <span className={`font-mono text-[10px] uppercase tracking-wider ${i === index ? 'text-white/75' : 'text-[#476A8F]'}`}>
                    {s.section}
                  </span>
                </div>
                <div className="font-display text-[15px] font-bold leading-snug">
                  {s.title}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

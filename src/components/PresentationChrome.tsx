import { ArrowLeft, ArrowRight, Maximize2, Minimize2 } from 'lucide-react';
import { SLIDES } from '../data/slidesData';

interface PresentationHeaderProps {
  currentIndex: number;
  onGoToSlide: (index: number) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

const TOP_NAV_ITEMS = [
  { label: 'Início', slideIndex: 0 },
  { label: 'Dinâmica', slideIndex: 1 },
  { label: 'Canais', slideIndex: 3 },
  { label: 'Carrinho', slideIndex: 4 },
  { label: 'Entrega & SAC', slideIndex: 6 },
];

export function PresentationHeader({
  currentIndex,
  onGoToSlide,
  isFullscreen,
  onToggleFullscreen,
}: PresentationHeaderProps) {
  const progressPercent = ((currentIndex + 1) / SLIDES.length) * 100;

  return (
    <div className="sticky top-0 z-30 bg-[#130724]/95 backdrop-blur-md border-b border-white/10">
      <header className="max-w-[1360px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onGoToSlide(0)}
          className="font-display font-bold text-base md:text-lg tracking-tight text-white hover:text-[#C4B5FD] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B4A]"
        >
          Operação Compra Direta
        </button>

        {/* Zone 2: Concise single-line section links */}
        <nav
          aria-label="Navegação das etapas"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#C4B5FD]"
        >
          {TOP_NAV_ITEMS.map((item) => {
            const isActive =
              (item.slideIndex === 0 && currentIndex === 0) ||
              (item.slideIndex === 1 && (currentIndex === 1 || currentIndex === 2)) ||
              (item.slideIndex === 3 && currentIndex === 3) ||
              (item.slideIndex === 4 && (currentIndex === 4 || currentIndex === 5)) ||
              (item.slideIndex === 6 && currentIndex >= 6 && currentIndex <= 9);

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onGoToSlide(item.slideIndex)}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B4A] ${
                  isActive
                    ? 'text-white border-[#FF6B4A]'
                    : 'border-transparent hover:text-white hover:border-[#C4B5FD]/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={onToggleFullscreen}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs md:text-sm font-semibold bg-[#241242] hover:bg-[#311A59] text-white border border-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B4A]"
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="w-4 h-4 text-[#C4B5FD]" aria-hidden="true" />
              <span>Sair da Tela Cheia</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-4 h-4 text-[#FF6B4A]" aria-hidden="true" />
              <span>Tela Cheia</span>
            </>
          )}
        </button>
      </header>

      {/* Journey Progress Hairline */}
      <div className="w-full h-[3px] bg-white/10" role="progressbar" aria-valuenow={currentIndex + 1} aria-valuemin={1} aria-valuemax={SLIDES.length}>
        <div
          className="h-full bg-gradient-to-r from-[#A78BFA] to-[#FF6B4A] transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
}

interface PresentationFooterProps {
  currentIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onGoToSlide: (index: number) => void;
}

export function PresentationFooter({
  currentIndex,
  onPrev,
  onNext,
  onGoToSlide,
}: PresentationFooterProps) {
  const currentSlide = SLIDES[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === SLIDES.length - 1;

  return (
    <footer className="border-t border-white/10 bg-[#130724]/95">
      <div className="max-w-[1360px] mx-auto px-4 md:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        {/* Previous Button */}
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 ${
            isFirst
              ? 'opacity-40 cursor-not-allowed bg-white/5 border-white/10 text-white/50'
              : 'bg-[#241242] hover:bg-[#311A59] border-white/15 text-white cursor-pointer'
          }`}
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Voltar</span>
        </button>

        {/* Stage Progress Stepper */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-2 text-xs text-[#C4B5FD]">
            <span className="font-mono-nums font-semibold text-white">
              {String(currentIndex + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium truncate max-w-[200px] sm:max-w-none">{currentSlide.title}</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5" aria-label="Progresso das etapas">
            {SLIDES.map((slide) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => onGoToSlide(slide.index)}
                title={`${slide.index + 1}. ${slide.title}`}
                aria-label={`Ir para etapa ${slide.index + 1}: ${slide.title}`}
                className={`h-2 rounded-sm transition-all cursor-pointer ${
                  slide.index === currentIndex
                    ? 'w-7 bg-[#FF6B4A]'
                    : slide.index < currentIndex
                      ? 'w-3.5 bg-[#A78BFA]'
                      : 'w-3.5 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Next Button */}
        <button
          type="button"
          onClick={onNext}
          disabled={isLast}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
            isLast
              ? 'opacity-40 cursor-not-allowed bg-white/5 border border-white/10 text-white/50'
              : 'bg-[#FF6B4A] hover:bg-[#EA5838] text-white shadow-lg shadow-[#FF6B4A]/20 cursor-pointer'
          }`}
        >
          <span>Avançar</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}

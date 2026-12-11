import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PresentationFooter, PresentationHeader } from './components/PresentationChrome';
import { FinalResultSlide, LoyaltySlide } from './components/slides/FinalSlides';
import { DynamicsSlide, HomeSlide, StorySlide } from './components/slides/IntroSlides';
import { Stage1ChannelsSlide } from './components/slides/Stage1ChannelsSlide';
import { CartCheckoutSlide, CartRecoverySlide } from './components/slides/Stage2CartSlides';
import { DeliveryProblemSlide, SacSimulationSlide } from './components/slides/Stage3DeliverySacSlides';
import { SLIDES } from './data/slidesData';
import { QuestionId, VoteChoice } from './types/presentation';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [votes, setVotes] = useState<Partial<Record<QuestionId, VoteChoice>>>({});
  const [isFullscreen, setIsFullscreen] = useState(false);

  const currentSlide = SLIDES[currentIndex];

  const goToSlide = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, index));
    setCurrentIndex(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNext = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  const handleVote = useCallback((questionId: QuestionId, choice: VoteChoice) => {
    setVotes((prev) => ({
      ...prev,
      [questionId]: choice,
    }));
  }, []);

  const handleResetVote = useCallback((questionId: QuestionId) => {
    setVotes((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  }, []);

  const handleRestartPresentation = useCallback(() => {
    setVotes({});
    goToSlide(0);
  }, [goToSlide]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if fullscreen is blocked by embedded preview permissions
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (event.key === 'f' || event.key === 'F') {
        event.preventDefault();
        void toggleFullscreen();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, toggleFullscreen]);

  const renderSlide = () => {
    switch (currentSlide.id) {
      case 'home':
        return <HomeSlide onNext={handleNext} />;
      case 'dynamics':
        return <DynamicsSlide onNext={handleNext} />;
      case 'story':
        return <StorySlide onNext={handleNext} />;
      case 'stage1_channels':
        return (
          <Stage1ChannelsSlide
            votes={votes}
            onVote={handleVote}
            onResetVote={handleResetVote}
          />
        );
      case 'stage2_cart':
        return (
          <CartCheckoutSlide
            votes={votes}
            onVote={handleVote}
            onResetVote={handleResetVote}
          />
        );
      case 'stage2_recovery':
        return (
          <CartRecoverySlide
            votes={votes}
            onVote={handleVote}
            onResetVote={handleResetVote}
          />
        );
      case 'stage3_delivery':
        return (
          <DeliveryProblemSlide
            votes={votes}
            onVote={handleVote}
            onResetVote={handleResetVote}
          />
        );
      case 'stage3_sac':
        return (
          <SacSimulationSlide
            votes={votes}
            onVote={handleVote}
            onResetVote={handleResetVote}
          />
        );
      case 'stage4_loyalty':
        return (
          <LoyaltySlide
            votes={votes}
            onVote={handleVote}
            onResetVote={handleResetVote}
          />
        );
      case 'final_result':
        return (
          <FinalResultSlide
            votes={votes}
            onRestartPresentation={handleRestartPresentation}
          />
        );
      default:
        return <HomeSlide onNext={handleNext} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#130724] text-white">
      <PresentationHeader
        currentIndex={currentIndex}
        onGoToSlide={goToSlide}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />

      <main className="flex-1 flex flex-col justify-center w-full max-w-[1360px] mx-auto px-4 md:px-8 py-6 md:py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>
      </main>

      <PresentationFooter
        currentIndex={currentIndex}
        onPrev={handlePrev}
        onNext={handleNext}
        onGoToSlide={goToSlide}
      />
    </div>
  );
}

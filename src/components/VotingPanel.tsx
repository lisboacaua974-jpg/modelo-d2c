import { Briefcase, CheckCircle2, Lock, RotateCcw, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { QuestionConfig, VoteChoice } from '../types/presentation';

interface VotingPanelProps {
  question: QuestionConfig;
  selectedVote: VoteChoice | undefined;
  onVote: (choice: VoteChoice) => void;
  onReset: () => void;
  compact?: boolean;
}

export function VotingPanel({
  question,
  selectedVote,
  onVote,
  onReset,
  compact = false,
}: VotingPanelProps) {
  const hasVoted = selectedVote !== undefined;
  const matchedExpected = selectedVote === question.expectedVote;

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-semibold tracking-wider text-[#C4B5FD]">
            {question.numberLabel} · Votação do Auditório
          </span>
          <h3 className={`font-display font-bold text-white ${compact ? 'text-xl' : 'text-2xl md:text-3xl'}`}>
            {question.prompt}
          </h3>
        </div>
        {hasVoted && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#DDD6FE] bg-white/10 hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B4A]"
            title="Limpar voto desta pergunta"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Refazer voto</span>
          </button>
        )}
      </div>

      {/* Big Auditorium Voting Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <button
          type="button"
          onClick={() => onVote('green')}
          aria-pressed={selectedVote === 'green'}
          className={`group relative flex items-center gap-3.5 text-left rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
            compact ? 'p-4 min-h-[68px]' : 'p-5 min-h-[84px]'
          } ${
            selectedVote === 'green'
              ? 'bg-[#059669] border-[#34D399] text-white shadow-lg shadow-[#059669]/30 scale-[1.01]'
              : selectedVote === 'red'
                ? 'bg-[#059669]/20 border-[#059669]/40 text-white/75 hover:bg-[#059669]/35 hover:text-white'
                : 'bg-[#059669] border-[#34D399]/60 text-white hover:bg-[#047857] hover:scale-[1.01]'
          }`}
        >
          <CheckCircle2 className={`${compact ? 'w-7 h-7' : 'w-9 h-9'} shrink-0 text-white`} aria-hidden="true" />
          <div className="flex flex-col min-w-0">
            <span className={`font-display font-bold leading-tight ${compact ? 'text-base' : 'text-xl'}`}>
              {question.greenLabel}
            </span>
            <span className="text-xs md:text-sm font-medium text-emerald-100 mt-0.5">
              {question.greenSublabel}
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onVote('red')}
          aria-pressed={selectedVote === 'red'}
          className={`group relative flex items-center gap-3.5 text-left rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
            compact ? 'p-4 min-h-[68px]' : 'p-5 min-h-[84px]'
          } ${
            selectedVote === 'red'
              ? 'bg-[#DC2626] border-[#F87171] text-white shadow-lg shadow-[#DC2626]/30 scale-[1.01]'
              : selectedVote === 'green'
                ? 'bg-[#DC2626]/20 border-[#DC2626]/40 text-white/75 hover:bg-[#DC2626]/35 hover:text-white'
                : 'bg-[#DC2626] border-[#F87171]/60 text-white hover:bg-[#B91C1C] hover:scale-[1.01]'
          }`}
        >
          <XCircle className={`${compact ? 'w-7 h-7' : 'w-9 h-9'} shrink-0 text-white`} aria-hidden="true" />
          <div className="flex flex-col min-w-0">
            <span className={`font-display font-bold leading-tight ${compact ? 'text-base' : 'text-xl'}`}>
              {question.redLabel}
            </span>
            <span className="text-xs md:text-sm font-medium text-red-100 mt-0.5">
              {question.redSublabel}
            </span>
          </div>
        </button>
      </div>

      {/* Locked State vs Revealed Answer */}
      <AnimatePresence mode="wait">
        {!hasVoted ? (
          <motion.div
            key="locked"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-[#C4B5FD]"
          >
            <Lock className="w-4 h-4 shrink-0 text-[#FF6B4A]" aria-hidden="true" />
            <p className="text-sm font-medium">
              Aguardando votação do auditório para revelar a análise e a resposta.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="revealed"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl bg-white text-[#130724] p-5 border border-[#C4B5FD]/40 shadow-xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                {question.expectedVote === 'green' ? (
                  <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" aria-hidden="true" />
                ) : (
                  <XCircle className="w-5 h-5 text-[#DC2626] shrink-0" aria-hidden="true" />
                )}
                <h4 className="font-display font-bold text-lg md:text-xl text-[#130724]">
                  {question.answerHeadline}
                </h4>
              </div>
              <span className="text-xs font-semibold text-[#5B21B6]">
                {question.mode === 'experience'
                  ? `Maioria votou: ${selectedVote === 'green' ? 'Boa experiência' : 'Experiência ruim'}`
                  : matchedExpected
                    ? 'Auditório acertou'
                    : 'Ponto de atenção para a turma'}
              </span>
            </div>

            <p className="mt-3 text-sm md:text-base text-slate-700 leading-relaxed font-medium">
              {question.explanation}
            </p>

            <div className="mt-3 pt-3 border-t border-slate-100 flex items-start gap-2 text-xs md:text-sm font-semibold text-[#4C1D95]">
              <Briefcase className="w-4 h-4 shrink-0 text-[#FF6B4A] mt-0.5" aria-hidden="true" />
              <span>Visão de Administração: {question.adminTakeaway}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

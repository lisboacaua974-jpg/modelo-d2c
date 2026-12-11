import { useState } from 'react';
import { AlertCircle, Check, CheckCheck, MessageCircle, PackageCheck, RotateCcw, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { PRESENTATION_IMAGES, QUESTIONS } from '../../data/slidesData';
import { QuestionId, VoteChoice } from '../../types/presentation';
import { MediaFrame } from '../MediaFrame';
import { VotingPanel } from '../VotingPanel';

interface Stage3SlideProps {
  votes: Partial<Record<QuestionId, VoteChoice>>;
  onVote: (questionId: QuestionId, choice: VoteChoice) => void;
  onResetVote: (questionId: QuestionId) => void;
}

export function DeliveryProblemSlide({ votes, onVote, onResetVote }: Stage3SlideProps) {
  const question = QUESTIONS.q6_exchange_owner;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left: Visual Order vs Received Product */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <MediaFrame
          src={PRESENTATION_IMAGES.deliveryBox}
          alt="Caixa de entrega aberta com tênis de corrida enviado para Júlia"
          className="h-56 sm:h-64 rounded-2xl"
        />

        <div className="rounded-2xl bg-white text-[#130724] p-5 border border-white/20 flex-1 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-2.5 text-sm font-semibold text-[#DC2626]">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <p>&ldquo;O tênis chegou, mas Júlia pediu o tamanho 38 e recebeu o tamanho 36.&rdquo;</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#059669]">
                <PackageCheck className="w-4 h-4" aria-hidden="true" />
                <span>Pedido Realizado</span>
              </div>
              <p className="font-mono-nums font-extrabold text-3xl text-[#130724] mt-2">
                Tam. 38
              </p>
              <p className="text-xs text-slate-600 mt-1">Solicitado no site</p>
            </div>

            <div className="p-4 rounded-xl bg-red-50 border border-red-200">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#DC2626]">
                <AlertCircle className="w-4 h-4" aria-hidden="true" />
                <span>Recebido na Caixa</span>
              </div>
              <p className="font-mono-nums font-extrabold text-3xl text-[#DC2626] mt-2">
                Tam. 36
              </p>
              <p className="text-xs text-slate-600 mt-1">Erro de separação</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Question 6 */}
      <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#241242] border border-white/15 flex flex-col justify-center gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs md:text-sm font-semibold text-[#FF6B4A]">
            Etapa 3 · Entrega e Pós-Venda
          </span>
          <p className="text-base sm:text-lg text-[#DDD6FE] leading-relaxed">
            A venda foi feita diretamente pela loja oficial da marca. Ao abrir a caixa, Júlia
            percebeu a numeração errada.
          </p>
        </div>

        <VotingPanel
          question={question}
          selectedVote={votes[question.id]}
          onVote={(choice) => onVote(question.id, choice)}
          onReset={() => onResetVote(question.id)}
        />
      </div>
    </section>
  );
}

export function SacSimulationSlide({ votes, onVote, onResetVote }: Stage3SlideProps) {
  const question = QUESTIONS.q7_sac_quality;
  // Roleplay reveal steps: 0 = pronta para encenar, 1 = fala da Júlia, 2 = fala do SAC
  const [roleplayStep, setRoleplayStep] = useState<number>(2);

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left: Messaging App Simulation + Live Roleplay Control */}
      <div className="lg:col-span-6 rounded-2xl bg-white text-[#130724] border border-white/20 shadow-xl flex flex-col overflow-hidden">
        {/* Chat App Header */}
        <div className="px-5 py-3.5 bg-[#1B0D33] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={PRESENTATION_IMAGES.sacAgent}
              alt="Atendente do SAC Oficial Nike"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover border border-[#C4B5FD]/50 shrink-0"
            />
            <div className="min-w-0">
              <p className="font-display font-bold text-sm sm:text-base truncate">
                Atendimento Nike (SAC Oficial)
              </p>
              <p className="text-xs text-[#C4B5FD]">Canal direto com o consumidor</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setRoleplayStep(0)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer whitespace-nowrap"
              title="Reiniciar falas para encenação ao vivo no palco"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Encenar ao vivo</span>
            </button>
          </div>
        </div>

        {/* Roleplay Stage Cue Strip */}
        <div className="px-5 py-2.5 bg-[#F3F0FA] border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 font-semibold text-[#4C1D95]">
            <Users className="w-4 h-4 text-[#FF6B4A] shrink-0" aria-hidden="true" />
            <span>Encenação: Apresentador 1 (Júlia) · Apresentador 2 (Atendente SAC)</span>
          </div>
          {roleplayStep < 2 && (
            <button
              type="button"
              onClick={() => setRoleplayStep((s) => Math.min(2, s + 1))}
              className="px-3 py-1 rounded-md bg-[#FF6B4A] hover:bg-[#EA5838] text-white font-bold cursor-pointer transition-colors"
            >
              {roleplayStep === 0 ? 'Mostrar fala da Júlia' : 'Mostrar resposta do SAC'}
            </button>
          )}
        </div>

        {/* Chat Messages Canvas */}
        <div className="flex-1 p-5 bg-[#ECE8F5] flex flex-col justify-center gap-4 min-h-[270px]">
          {roleplayStep === 0 && (
            <div className="text-center py-8 flex flex-col items-center gap-3">
              <MessageCircle className="w-10 h-10 text-[#5B21B6]" aria-hidden="true" />
              <p className="font-display font-bold text-lg text-[#130724]">
                Pronto para a encenação no palco
              </p>
              <p className="text-sm text-slate-600 max-w-sm">
                Clique em &ldquo;Mostrar fala da Júlia&rdquo; para acompanhar a conversa mensagem por
                mensagem durante a atuação.
              </p>
            </div>
          )}

          {roleplayStep >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="self-end max-w-[88%] rounded-2xl rounded-tr-sm bg-[#4C1D95] text-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between gap-4 text-[11px] font-bold text-[#DDD6FE] mb-1">
                <span>JÚLIA · Cliente</span>
                <span className="font-mono-nums">14:12</span>
              </div>
              <p className="text-sm sm:text-base leading-relaxed">
                &ldquo;Oi! Meu tênis veio no tamanho 36, mas eu pedi 38.&rdquo;
              </p>
              <div className="mt-1.5 flex justify-end">
                <CheckCheck className="w-4 h-4 text-[#C4B5FD]" aria-hidden="true" />
              </div>
            </motion.div>
          )}

          {roleplayStep >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="self-start max-w-[90%] rounded-2xl rounded-tl-sm bg-white text-[#130724] p-4 border border-slate-200 shadow-sm"
            >
              <div className="flex items-center justify-between gap-4 text-[11px] font-bold text-[#FF6B4A] mb-1">
                <span>SAC · Atendimento Nike</span>
                <span className="font-mono-nums text-slate-400">14:13</span>
              </div>
              <p className="text-sm sm:text-base leading-relaxed font-medium text-slate-800">
                &ldquo;Olá, Júlia! Pedimos desculpas pelo ocorrido. Vamos providenciar a troca
                gratuitamente. Seu tamanho correto chegará em até três dias.&rdquo;
              </p>
              <div className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-[#059669]">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Troca gratuita confirmada · Prazo: até 3 dias</span>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Right: Question 7 Voting */}
      <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#241242] border border-white/15 flex flex-col justify-center gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs md:text-sm font-semibold text-[#FF6B4A]">
            Etapa 3 · Simulação do SAC
          </span>
          <p className="text-base sm:text-lg text-[#DDD6FE] leading-relaxed">
            Depois de ouvir a conversa entre Júlia e o atendimento oficial da marca, é hora de
            avaliar a qualidade desse suporte.
          </p>
        </div>

        <VotingPanel
          question={question}
          selectedVote={votes[question.id]}
          onVote={(choice) => onVote(question.id, choice)}
          onReset={() => onResetVote(question.id)}
        />
      </div>
    </section>
  );
}

import { useState } from 'react';
import { CheckCircle2, Globe, Lock, ShoppingBag, Store, XCircle } from 'lucide-react';
import { PRESENTATION_IMAGES, QUESTIONS } from '../../data/slidesData';
import { QuestionId, VoteChoice } from '../../types/presentation';
import { VotingPanel } from '../VotingPanel';

interface Stage1ChannelsSlideProps {
  votes: Partial<Record<QuestionId, VoteChoice>>;
  onVote: (questionId: QuestionId, choice: VoteChoice) => void;
  onResetVote: (questionId: QuestionId) => void;
}

interface ChannelCardSpec {
  optionNumber: string;
  questionId: QuestionId;
  title: string;
  channelType: string;
  urlLabel: string;
  sellerName: string;
  description: string;
  icon: 'nike' | 'netshoes' | 'mercadolivre';
  accentClass: string;
}

const CHANNELS: ChannelCardSpec[] = [
  {
    optionNumber: 'OPÇÃO 1',
    questionId: 'q1_nike_site',
    title: 'SITE OFICIAL DA NIKE',
    channelType: 'Canal Próprio da Marca',
    urlLabel: 'www.nike.com.br',
    sellerName: 'Vendido e entregue por: Nike do Brasil',
    description: 'A própria Nike vende diretamente ao consumidor.',
    icon: 'nike',
    accentClass: 'bg-[#130724] text-white',
  },
  {
    optionNumber: 'OPÇÃO 2',
    questionId: 'q2_netshoes',
    title: 'NETSHOES',
    channelType: 'Varejo Multimarcas',
    urlLabel: 'www.netshoes.com.br',
    sellerName: 'Vendido e entregue por: Netshoes',
    description: 'Uma loja que revende produtos de diversas marcas.',
    icon: 'netshoes',
    accentClass: 'bg-[#4C1D95] text-white',
  },
  {
    optionNumber: 'OPÇÃO 3',
    questionId: 'q3_mercadolivre',
    title: 'MERCADO LIVRE – LOJA OFICIAL NIKE',
    channelType: 'Loja Oficial em Marketplace',
    urlLabel: 'mercadolivre.com.br/loja/nike',
    sellerName: 'Loja Oficial Nike · Estoque próprio da marca',
    description: 'A própria Nike vende seus produtos dentro de um marketplace.',
    icon: 'mercadolivre',
    accentClass: 'bg-[#F59E0B] text-[#130724]',
  },
];

export function Stage1ChannelsSlide({
  votes,
  onVote,
  onResetVote,
}: Stage1ChannelsSlideProps) {
  const [activeChannelIdx, setActiveChannelIdx] = useState(0);
  const [viewAllSummary, setViewAllSummary] = useState(false);

  const activeChannel = CHANNELS[activeChannelIdx];
  const activeQuestion = QUESTIONS[activeChannel.questionId];
  const votedCount = CHANNELS.filter((ch) => votes[ch.questionId] !== undefined).length;

  return (
    <section className="flex flex-col gap-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs md:text-sm font-semibold text-[#FF6B4A]">
            Etapa 1 · Escolha do Canal de Compra
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-1">
            Onde Comprar?
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-[#C4B5FD] font-mono-nums">
            {votedCount}/3 canais votados
          </span>
          <button
            type="button"
            onClick={() => setViewAllSummary((prev) => !prev)}
            className="px-4 py-2 rounded-lg text-xs md:text-sm font-semibold bg-[#241242] hover:bg-[#311A59] text-white border border-white/15 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {viewAllSummary ? 'Voltar ao Modo Foco' : 'Ver os 3 cartões juntos'}
          </button>
        </div>
      </div>

      {/* 3 Interactive Channel Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CHANNELS.map((channel, index) => {
          const vote = votes[channel.questionId];
          const question = QUESTIONS[channel.questionId];
          const isSelected = !viewAllSummary && activeChannelIdx === index;

          return (
            <div
              key={channel.questionId}
              className={`rounded-2xl border transition-all duration-150 flex flex-col justify-between ${
                isSelected
                  ? 'bg-white text-[#130724] border-[#FF6B4A] shadow-xl'
                  : 'bg-[#241242] text-white border-white/15 hover:border-[#C4B5FD]/50'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  setActiveChannelIdx(index);
                  setViewAllSummary(false);
                }}
                className="w-full p-5 text-left flex flex-col gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B4A]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold tracking-wide ${
                      isSelected ? 'text-[#FF6B4A]' : 'text-[#C4B5FD]'
                    }`}
                  >
                    {channel.optionNumber}
                  </span>
                  {vote !== undefined ? (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold ${
                        question.expectedVote === 'green'
                          ? isSelected
                            ? 'text-[#059669]'
                            : 'text-emerald-400'
                          : isSelected
                            ? 'text-[#DC2626]'
                            : 'text-red-400'
                      }`}
                    >
                      {question.expectedVote === 'green' ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>SIM · É D2C</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>NÃO É D2C</span>
                        </>
                      )}
                    </span>
                  ) : (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium ${
                        isSelected ? 'text-slate-500' : 'text-[#C4B5FD]/70'
                      }`}
                    >
                      <Lock className="w-3 h-3" aria-hidden="true" />
                      <span>A votar</span>
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl leading-snug">
                    {channel.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed ${
                      isSelected ? 'text-slate-700' : 'text-slate-200'
                    }`}
                  >
                    {channel.description}
                  </p>
                </div>
              </button>

              {viewAllSummary && (
                <div className="px-5 pb-5 pt-3 border-t border-white/10 flex flex-col gap-3">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onVote(channel.questionId, 'green')}
                      className={`py-2.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                        vote === 'green'
                          ? 'bg-[#059669] text-white ring-2 ring-emerald-300'
                          : 'bg-[#059669]/80 hover:bg-[#059669] text-white'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>VERDE · SIM</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onVote(channel.questionId, 'red')}
                      className={`py-2.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                        vote === 'red'
                          ? 'bg-[#DC2626] text-white ring-2 ring-red-300'
                          : 'bg-[#DC2626]/80 hover:bg-[#DC2626] text-white'
                      }`}
                    >
                      <XCircle className="w-4 h-4" aria-hidden="true" />
                      <span>VERMELHO · NÃO</span>
                    </button>
                  </div>

                  {vote !== undefined ? (
                    <div className="p-3 rounded-lg bg-white text-[#130724] text-xs leading-relaxed">
                      <p className="font-bold">{question.answerHeadline}</p>
                      <p className="mt-1 text-slate-700">{question.explanation}</p>
                    </div>
                  ) : (
                    <p className="text-xs text-[#C4B5FD] flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#FF6B4A]" aria-hidden="true" />
                      <span>Vote acima para revelar a resposta.</span>
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Focused Projector Stage (Default View for Large Legibility) */}
      {!viewAllSummary && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Simulated Storefront Preview */}
          <div className="lg:col-span-5 rounded-2xl bg-white text-[#130724] overflow-hidden border border-white/20 flex flex-col shadow-xl">
            {/* Fake Browser Chrome */}
            <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center gap-2 text-xs text-slate-600 font-mono-nums">
              <Globe className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
              <span className="truncate">{activeChannel.urlLabel}</span>
            </div>

            {/* Store Banner */}
            <div className={`px-5 py-3.5 flex items-center justify-between ${activeChannel.accentClass}`}>
              <div className="flex items-center gap-2.5">
                {activeChannel.icon === 'nike' && <ShoppingBag className="w-5 h-5" aria-hidden="true" />}
                {activeChannel.icon === 'netshoes' && <Store className="w-5 h-5" aria-hidden="true" />}
                {activeChannel.icon === 'mercadolivre' && <Store className="w-5 h-5" aria-hidden="true" />}
                <span className="font-display font-bold text-sm sm:text-base">
                  {activeChannel.title}
                </span>
              </div>
              <span className="text-xs font-semibold opacity-90">{activeChannel.channelType}</span>
            </div>

            {/* Product Card inside Store */}
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={PRESENTATION_IMAGES.sneakerHero}
                  alt="Tênis de corrida anunciado na loja"
                  referrerPolicy="no-referrer"
                  className="w-28 h-24 object-cover rounded-xl border border-slate-200 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#5B21B6]">Tênis de Corrida</p>
                  <h4 className="font-display font-bold text-lg text-[#130724]">
                    Nike Velocity Run
                  </h4>
                  <p className="font-mono-nums font-bold text-xl text-[#130724] mt-1">
                    R$ 499,90
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 font-medium">
                <p className="font-bold text-[#130724]">{activeChannel.sellerName}</p>
                <p className="mt-1">{activeChannel.description}</p>
              </div>
            </div>
          </div>

          {/* Focused Voting Panel */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-[#241242] border border-white/15 flex flex-col justify-center">
            <VotingPanel
              question={activeQuestion}
              selectedVote={votes[activeChannel.questionId]}
              onVote={(choice) => onVote(activeChannel.questionId, choice)}
              onReset={() => onResetVote(activeChannel.questionId)}
            />
          </div>
        </div>
      )}
    </section>
  );
}

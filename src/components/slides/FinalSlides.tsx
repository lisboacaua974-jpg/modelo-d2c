import { Award, CheckCircle2, HeartHandshake, RefreshCw, RotateCcw, ShieldCheck } from 'lucide-react';
import { PRESENTATION_IMAGES, QUESTIONS } from '../../data/slidesData';
import { QuestionId, VoteChoice } from '../../types/presentation';
import { MediaFrame } from '../MediaFrame';
import { VotingPanel } from '../VotingPanel';

interface LoyaltySlideProps {
  votes: Partial<Record<QuestionId, VoteChoice>>;
  onVote: (questionId: QuestionId, choice: VoteChoice) => void;
  onResetVote: (questionId: QuestionId) => void;
}

export function LoyaltySlide({ votes, onVote, onResetVote }: LoyaltySlideProps) {
  const question = QUESTIONS.q8_loyalty_repurchase;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left: Happy Customer & Journey Recap */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <MediaFrame
          src={PRESENTATION_IMAGES.loyaltyHappy}
          alt="Júlia feliz amarrando seu tênis de corrida tamanho 38 após a troca rápida"
          className="h-60 sm:h-72 rounded-2xl"
          caption="Tamanho 38 entregue no prazo após atendimento ágil e gratuito."
        />

        <div className="p-5 rounded-2xl bg-[#241242] border border-white/15 flex-1 flex flex-col justify-center gap-3">
          <h3 className="font-display font-bold text-base text-[#C4B5FD]">
            Resumo da Experiência da Júlia
          </h3>
          <ul className="flex flex-col gap-2 text-sm text-slate-200">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
              <span>Comprou direto no canal oficial da marca</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
              <span>Recebeu cupom de frete grátis após abandonar o carrinho</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
              <span>Teve troca gratuita resolvida sem burocracia em 3 dias</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Right: Question 8 */}
      <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#241242] border border-white/15 flex flex-col justify-center gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs md:text-sm font-semibold text-[#FF6B4A]">
            Etapa 4 · Fidelização e Recompra
          </span>
          <p className="text-base sm:text-lg text-[#DDD6FE] leading-relaxed">
            Mesmo com um imprevisto no envio, todo o ciclo foi conduzido diretamente pela marca.
            Qual será a decisão final da Júlia?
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

interface FinalResultSlideProps {
  votes: Partial<Record<QuestionId, VoteChoice>>;
  onRestartPresentation: () => void;
}

export function FinalResultSlide({ votes, onRestartPresentation }: FinalResultSlideProps) {
  const totalQuestions = Object.keys(QUESTIONS).length;
  const answeredCount = Object.keys(votes).length;

  return (
    <section className="flex flex-col gap-8 py-2">
      {/* Main Quote Headline */}
      <div className="p-7 sm:p-10 rounded-2xl bg-gradient-to-br from-[#271547] to-[#1B0D33] border border-[#C4B5FD]/30 text-center flex flex-col items-center gap-4">
        <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#FF6B4A]">
          Conclusão da Operação: Compra Direta
        </span>
        <blockquote className="font-display font-extrabold text-2xl sm:text-4xl lg:text-[2.6rem] leading-tight text-white max-w-4xl text-balance">
          &ldquo;Uma boa venda não termina quando o cliente paga. Ela termina quando ele fica
          satisfeito e tem vontade de voltar.&rdquo;
        </blockquote>
      </div>

      {/* Three Pillars of D2C */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="p-6 rounded-2xl bg-white text-[#130724] flex flex-col gap-3 shadow-lg">
          <div className="w-11 h-11 rounded-xl bg-[#241242] text-[#FF6B4A] flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="font-display font-extrabold text-xl">
            Controle da venda e da experiência
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed font-medium">
            A marca define preço, apresentação do produto, checkout, logística e qualidade do
            atendimento sem depender de intermediários.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white text-[#130724] flex flex-col gap-3 shadow-lg">
          <div className="w-11 h-11 rounded-xl bg-[#241242] text-[#C4B5FD] flex items-center justify-center">
            <HeartHandshake className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="font-display font-extrabold text-xl">
            Relacionamento direto com o consumidor
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed font-medium">
            Com dados próprios e canais diretos, a empresa recupera carrinhos, ouve reclamações e
            responde rápido ao cliente.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white text-[#130724] flex flex-col gap-3 shadow-lg">
          <div className="w-11 h-11 rounded-xl bg-[#241242] text-[#059669] flex items-center justify-center">
            <RefreshCw className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="font-display font-extrabold text-xl">
            Fidelização e recompra
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed font-medium">
            Clientes bem atendidos mesmo diante de falhas tornam-se promotores da marca e voltam a
            comprar no canal oficial.
          </p>
        </div>
      </div>

      {/* Closing Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#241242] border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#FF6B4A] text-white flex items-center justify-center shrink-0">
            <Award className="w-7 h-7" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              OBRIGADO PELA PARTICIPAÇÃO!
            </h2>
            <p className="text-sm text-[#C4B5FD] mt-1 font-medium">
              Curso Técnico em Administração ·{' '}
              <span className="font-mono-nums text-white font-semibold">
                {answeredCount}/{totalQuestions}
              </span>{' '}
              decisões votadas pelo auditório nesta sessão.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onRestartPresentation}
          className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#FF6B4A] hover:bg-[#EA5838] text-white font-display font-bold text-base cursor-pointer transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Reiniciar Apresentação</span>
        </button>
      </div>
    </section>
  );
}

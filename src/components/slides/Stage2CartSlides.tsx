import { AlertTriangle, MessageSquareText, ShoppingCart, Tag, Truck } from 'lucide-react';
import { PRESENTATION_IMAGES, QUESTIONS } from '../../data/slidesData';
import { QuestionId, VoteChoice } from '../../types/presentation';
import { VotingPanel } from '../VotingPanel';

interface Stage2SlideProps {
  votes: Partial<Record<QuestionId, VoteChoice>>;
  onVote: (questionId: QuestionId, choice: VoteChoice) => void;
  onResetVote: (questionId: QuestionId) => void;
}

export function CartCheckoutSlide({ votes, onVote, onResetVote }: Stage2SlideProps) {
  const question = QUESTIONS.q4_checkout_freight;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left: Visual Online Shopping Cart */}
      <div className="lg:col-span-5 rounded-2xl bg-white text-[#130724] border border-white/20 shadow-xl flex flex-col justify-between overflow-hidden">
        <div className="px-6 py-4 bg-[#241242] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="w-5 h-5 text-[#FF6B4A]" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg">Carrinho de Compras · Nike</h2>
          </div>
          <span className="text-xs font-mono-nums text-[#C4B5FD]">1 item</span>
        </div>

        <div className="p-6 flex flex-col gap-5 flex-1">
          {/* Product Item */}
          <div className="flex items-center gap-4 pb-5 border-b border-slate-200">
            <img
              src={PRESENTATION_IMAGES.sneakerHero}
              alt="Tênis de corrida no carrinho"
              referrerPolicy="no-referrer"
              className="w-24 h-20 object-cover rounded-xl border border-slate-200 shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-[#5B21B6]">Loja Oficial D2C</p>
              <h3 className="font-display font-bold text-lg text-[#130724]">Tênis de corrida</h3>
              <p className="text-xs text-slate-600 mt-0.5">Tamanho: 38 · Qtd: 1</p>
            </div>
            <p className="font-mono-nums font-bold text-base text-[#130724] shrink-0">
              R$ 499,90
            </p>
          </div>

          {/* Surprise Freight Alert */}
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3 text-red-900">
            <AlertTriangle className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm">
              <p className="font-bold">Situação no Checkout</p>
              <p className="mt-0.5 font-medium">
                &ldquo;O frete apareceu somente no final da compra.&rdquo;
              </p>
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="mt-auto pt-4 border-t border-slate-200 flex flex-col gap-2.5 text-sm">
            <div className="flex items-center justify-between text-slate-700">
              <span>Produto (Tênis de corrida)</span>
              <span className="font-mono-nums font-semibold">R$ 499,90</span>
            </div>
            <div className="flex items-center justify-between text-[#DC2626] font-semibold">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4" aria-hidden="true" />
                <span>Frete (adicionado agora)</span>
              </span>
              <span className="font-mono-nums">+ R$ 39,90</span>
            </div>
            <div className="pt-3 mt-1 border-t border-slate-200 flex items-center justify-between">
              <span className="font-display font-bold text-lg text-[#130724]">Total</span>
              <span className="font-mono-nums font-extrabold text-2xl text-[#130724]">
                R$ 539,80
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Audience Decision */}
      <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#241242] border border-white/15 flex flex-col justify-center gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs md:text-sm font-semibold text-[#FF6B4A]">
            Etapa 2 · Experiência no Checkout
          </span>
          <p className="text-base sm:text-lg text-[#DDD6FE] leading-relaxed">
            Júlia clicou em pagar esperando gastar <strong className="font-mono-nums text-white">R$ 499,90</strong>,
            mas na última tela o valor subiu para <strong className="font-mono-nums text-white">R$ 539,80</strong>.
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

export function CartRecoverySlide({ votes, onVote, onResetVote }: Stage2SlideProps) {
  const question = QUESTIONS.q5_cart_recovery;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left: Brand Direct Notification & Updated Cart */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="rounded-2xl bg-[#241242] border border-[#A78BFA]/40 p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-sm font-bold text-white">
              <MessageSquareText className="w-5 h-5 text-[#FF6B4A]" aria-hidden="true" />
              <span>Mensagem Direta da Nike</span>
            </div>
            <span className="text-xs font-medium text-[#C4B5FD]">No dia seguinte</span>
          </div>

          <div className="p-4 rounded-xl bg-white text-[#130724] shadow-md">
            <p className="text-sm sm:text-base leading-relaxed font-medium">
              &ldquo;Oi, Júlia! Notamos que seu tênis de corrida ficou no carrinho. Para você fechar
              hoje direto com a gente, liberamos <strong>frete grátis</strong>!&rdquo;
            </p>
            <div className="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B21B6]">
                <Tag className="w-4 h-4 text-[#FF6B4A]" aria-hidden="true" />
                <span>CUPOM APLICADO</span>
              </span>
              <span className="font-mono-nums font-bold text-sm px-2.5 py-1 rounded bg-[#130724] text-white">
                FRETEGRATIS
              </span>
            </div>
          </div>
        </div>

        {/* Updated Total Comparison */}
        <div className="rounded-2xl bg-white text-[#130724] p-6 border border-white/20 flex-1 flex flex-col justify-between gap-4">
          <h3 className="font-display font-bold text-lg text-[#130724]">Resumo Atualizado</h3>
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between text-slate-700">
              <span>Tênis de corrida (Tam. 38)</span>
              <span className="font-mono-nums font-semibold">R$ 499,90</span>
            </div>
            <div className="flex justify-between text-[#059669] font-semibold">
              <span>Frete com cupom D2C</span>
              <span className="font-mono-nums">
                <s className="text-slate-400 mr-2">R$ 39,90</s> R$ 0,00
              </span>
            </div>
            <div className="pt-3 mt-1 border-t border-slate-200 flex items-center justify-between">
              <span className="font-display font-bold text-lg">Novo Total</span>
              <span className="font-mono-nums font-extrabold text-2xl text-[#059669]">
                R$ 499,90
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Voting Panel */}
      <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#241242] border border-white/15 flex flex-col justify-center gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs md:text-sm font-semibold text-[#FF6B4A]">
            Etapa 2 · Recuperação de Carrinho Abandonado
          </span>
          <p className="text-base sm:text-lg text-[#DDD6FE] leading-relaxed">
            Como comprou no canal direto, a marca possui os dados de contato da Júlia e age no
            momento certo para recuperar a venda.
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

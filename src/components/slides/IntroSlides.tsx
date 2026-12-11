import { ArrowRight, CheckCircle2, HelpCircle, ShoppingBag, Target, XCircle } from 'lucide-react';
import { PRESENTATION_IMAGES } from '../../data/slidesData';
import { MediaFrame } from '../MediaFrame';

interface IntroSlideProps {
  onNext: () => void;
}

export function HomeSlide({ onNext }: IntroSlideProps) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
      <div className="lg:col-span-7 flex flex-col justify-center gap-6 py-4">
        <div className="flex items-center gap-2 text-xs md:text-sm font-semibold text-[#C4B5FD]">
          <span>Curso Técnico em Administração</span>
          <span aria-hidden="true">·</span>
          <span>Tema: D2C (Direct to Consumer)</span>
        </div>

        <h1 className="font-display font-extrabold text-4xl sm:text-5xl xl:text-6xl tracking-tight text-white leading-[1.08] text-balance">
          OPERAÇÃO: COMPRA DIRETA
        </h1>

        <p className="font-display font-semibold text-xl sm:text-2xl text-[#C4B5FD] text-balance">
          A jornada de compra da Júlia – D2C na prática.
        </p>

        <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
          &ldquo;Você está prestes a participar de uma experiência de compra. Suas decisões vão ajudar
          Júlia a passar por todas as etapas de uma compra online.&rdquo;
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-[#FF6B4A] hover:bg-[#EA5838] text-white font-display font-bold text-lg shadow-xl shadow-[#FF6B4A]/25 transition-all duration-150 hover:scale-[1.01] cursor-pointer focus-visible:outline-2 focus-visible:outline-white whitespace-nowrap shrink-0"
          >
            <span>INICIAR EXPERIÊNCIA</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>

          <span className="text-sm text-[#C4B5FD] font-medium">
            8 decisões interativas · Participação do auditório
          </span>
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col">
        <div className="relative h-full rounded-2xl overflow-hidden bg-[#241242] border border-white/15 flex flex-col">
          <MediaFrame
            src={PRESENTATION_IMAGES.sneakerHero}
            alt="Tênis de corrida nas cores branco, roxo e coral utilizado na simulação de compra da Júlia"
            className="flex-1 min-h-[280px] border-0"
          />
          <div className="p-5 bg-[#1B0D33] border-t border-white/10 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#C4B5FD]">Produto da Missão</p>
              <p className="font-display font-bold text-lg text-white">Tênis de Corrida Velocity</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium text-[#C4B5FD]">Preço Base</p>
              <p className="font-mono-nums font-bold text-xl text-[#FF6B4A]">R$ 499,90</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DynamicsSlide({ onNext }: IntroSlideProps) {
  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-col gap-3 max-w-3xl">
        <span className="text-xs md:text-sm font-semibold text-[#FF6B4A]">
          Regras da Apresentação Interativa
        </span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white text-balance">
          Como funciona a dinâmica do auditório
        </h2>
        <p className="text-base sm:text-lg text-[#DDD6FE] leading-relaxed">
          Em cada etapa da jornada, o público decide primeiro. Somente depois da votação coletiva
          revelamos a resposta recomendada e o conceito de Administração por trás da decisão.
        </p>
      </div>

      {/* 3-Step Flow */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="p-6 rounded-2xl bg-[#241242] border border-white/15 flex flex-col gap-2">
          <span className="font-mono-nums text-sm font-bold text-[#FF6B4A]">01. Cenário</span>
          <h3 className="font-display font-bold text-xl text-white">Analisamos a etapa</h3>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            Mostramos o desafio real enfrentado por Júlia na loja, no carrinho ou no pós-venda.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#241242] border border-white/15 flex flex-col gap-2">
          <span className="font-mono-nums text-sm font-bold text-[#FF6B4A]">02. Votação</span>
          <h3 className="font-display font-bold text-xl text-white">O auditório vota primeiro</h3>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            Todos escolhem entre VERDE ou VERMELHO antes de qualquer resposta aparecer no telão.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#241242] border border-white/15 flex flex-col gap-2">
          <span className="font-mono-nums text-sm font-bold text-[#FF6B4A]">03. Revelação</span>
          <h3 className="font-display font-bold text-xl text-white">Debate e conceito D2C</h3>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            Registramos o voto da maioria e revelamos na hora o impacto estratégico para a marca.
          </p>
        </div>
      </div>

      {/* Color Code Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 sm:p-8 rounded-2xl bg-[#059669] border border-[#34D399]/60 text-white flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-10 h-10 shrink-0 text-white" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-emerald-100">Código de Voto 01</p>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl">
                VERDE – SIM / É D2C
              </h3>
            </div>
          </div>
          <div className="pt-3 border-t border-white/25 text-sm sm:text-base text-emerald-50 font-medium">
            Nas perguntas sobre experiência de compra, o Verde representa: <strong>Boa experiência</strong>.
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-2xl bg-[#DC2626] border border-[#F87171]/60 text-white flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <XCircle className="w-10 h-10 shrink-0 text-white" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-red-100">Código de Voto 02</p>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl">
                VERMELHO – NÃO / NÃO É D2C
              </h3>
            </div>
          </div>
          <div className="pt-3 border-t border-white/25 text-sm sm:text-base text-red-50 font-medium">
            Nas perguntas sobre experiência de compra, o Vermelho representa: <strong>Experiência ruim</strong>.
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-1">
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#FF6B4A] hover:bg-[#EA5838] text-white font-display font-bold text-base shadow-lg cursor-pointer transition-colors whitespace-nowrap shrink-0"
        >
          <span>Conhecer a história da Júlia</span>
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

export function StorySlide({ onNext }: IntroSlideProps) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-6 flex flex-col">
        <MediaFrame
          src={PRESENTATION_IMAGES.juliaStory}
          alt="Júlia olhando seu smartphone no parque após correr para escolher um novo tênis de corrida"
          className="h-full min-h-[320px] rounded-2xl"
          caption="Júlia pesquisa online o modelo ideal para seus treinos diários."
        />
      </div>

      <div className="lg:col-span-6 flex flex-col justify-between gap-6 p-6 sm:p-8 rounded-2xl bg-[#241242] border border-white/15">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#FF6B4A]">
            <Target className="w-4 h-4" aria-hidden="true" />
            <span>A Personagem da Nossa Jornada</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white text-balance">
            A História da Júlia
          </h2>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
            Júlia quer comprar um <strong>tênis de corrida</strong> e encontrou exatamente o modelo
            que gostou. Agora ela precisa decidir <strong>onde comprar</strong> e vai enfrentar
            situações reais do comércio eletrônico brasileiro.
          </p>
        </div>

        {/* Product Profile Box (clean white contrast card) */}
        <div className="rounded-xl bg-white text-[#130724] p-4 sm:p-5 flex items-center gap-4">
          <img
            src={PRESENTATION_IMAGES.sneakerHero}
            alt="Tênis de corrida escolhido pela Júlia"
            referrerPolicy="no-referrer"
            className="w-24 h-20 object-cover rounded-lg border border-slate-200 shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#5B21B6]">
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Desejo de Compra</span>
            </div>
            <h3 className="font-display font-bold text-lg text-[#130724] truncate">
              Tênis de Corrida Nike
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-slate-600 font-medium">
              <span>
                Tamanho: <strong className="font-mono-nums text-[#130724]">38</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Valor: <strong className="font-mono-nums text-[#130724]">R$ 499,90</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-[#C4B5FD]">
            <HelpCircle className="w-4 h-4 text-[#FF6B4A] shrink-0" aria-hidden="true" />
            <span>Primeira decisão: qual canal é D2C?</span>
          </div>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF6B4A] hover:bg-[#EA5838] text-white font-display font-bold text-base cursor-pointer transition-colors whitespace-nowrap shrink-0"
          >
            <span>Ir para Etapa 1</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

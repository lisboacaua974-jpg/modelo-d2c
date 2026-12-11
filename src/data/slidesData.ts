import deliveryBoxImg from '../assets/images/delivery_box_sneaker_1796987141743.jpg';
import juliaStoryImg from '../assets/images/julia_runner_story_1796987141771.jpg';
import loyaltyHappyImg from '../assets/images/loyalty_happy_customer_1796987142450.jpg';
import sacAgentImg from '../assets/images/sac_support_agent_1796987143001.jpg';
import sneakerHeroImg from '../assets/images/sneaker_hero_studio_1796987141328.jpg';
import { QuestionConfig, QuestionId, SlideMeta } from '../types/presentation';

export const PRESENTATION_IMAGES = {
  sneakerHero: sneakerHeroImg,
  juliaStory: juliaStoryImg,
  deliveryBox: deliveryBoxImg,
  sacAgent: sacAgentImg,
  loyaltyHappy: loyaltyHappyImg,
} as const;

export const SLIDES: SlideMeta[] = [
  {
    id: 'home',
    index: 0,
    shortLabel: 'Início',
    title: 'Operação: Compra Direta',
    sectionLabel: 'Abertura',
  },
  {
    id: 'dynamics',
    index: 1,
    shortLabel: 'Dinâmica',
    title: 'Como Funciona a Votação',
    sectionLabel: 'Regras do Auditório',
  },
  {
    id: 'story',
    index: 2,
    shortLabel: 'Júlia',
    title: 'A História da Júlia',
    sectionLabel: 'Contextualização',
  },
  {
    id: 'stage1_channels',
    index: 3,
    shortLabel: 'Etapa 1',
    title: 'Onde Comprar?',
    sectionLabel: 'Canais de Venda · Perguntas 1 a 3',
  },
  {
    id: 'stage2_cart',
    index: 4,
    shortLabel: 'Etapa 2A',
    title: 'O Carrinho de Compras',
    sectionLabel: 'Checkout e Frete · Pergunta 4',
  },
  {
    id: 'stage2_recovery',
    index: 5,
    shortLabel: 'Etapa 2B',
    title: 'Recuperação de Carrinho',
    sectionLabel: 'Estratégia D2C · Pergunta 5',
  },
  {
    id: 'stage3_delivery',
    index: 6,
    shortLabel: 'Etapa 3',
    title: 'Entrega e Pós-Venda',
    sectionLabel: 'Logística Reversa · Pergunta 6',
  },
  {
    id: 'stage3_sac',
    index: 7,
    shortLabel: 'SAC',
    title: 'Simulação do Atendimento',
    sectionLabel: 'Encenação ao Vivo · Pergunta 7',
  },
  {
    id: 'stage4_loyalty',
    index: 8,
    shortLabel: 'Etapa 4',
    title: 'Fidelização',
    sectionLabel: 'Recompra e Confiança · Pergunta 8',
  },
  {
    id: 'final_result',
    index: 9,
    shortLabel: 'Conclusão',
    title: 'Resultado Final',
    sectionLabel: 'Pilares do Modelo D2C',
  },
];

export const QUESTIONS: Record<QuestionId, QuestionConfig> = {
  q1_nike_site: {
    id: 'q1_nike_site',
    numberLabel: 'Pergunta 1',
    prompt: 'Isso é D2C?',
    mode: 'd2c',
    greenLabel: 'VERDE · SIM',
    greenSublabel: 'É D2C',
    redLabel: 'VERMELHO · NÃO',
    redSublabel: 'Não é D2C',
    expectedVote: 'green',
    answerHeadline: 'Resposta: SIM — É D2C puro.',
    explanation:
      'A própria fabricante (Nike) vende diretamente ao consumidor final pelo seu e-commerce oficial, sem intermediários.',
    adminTakeaway: 'Controle total de margem, marca, preços e dados do cliente.',
  },
  q2_netshoes: {
    id: 'q2_netshoes',
    numberLabel: 'Pergunta 2',
    prompt: 'Isso é D2C?',
    mode: 'd2c',
    greenLabel: 'VERDE · SIM',
    greenSublabel: 'É D2C',
    redLabel: 'VERMELHO · NÃO',
    redSublabel: 'Não é D2C',
    expectedVote: 'red',
    answerHeadline: 'Resposta: NÃO — É varejo multimarcas (B2C tradicional).',
    explanation:
      'A Netshoes atua como loja revendedora intermediária, comprando e comercializando produtos de diversas marcas concorrentes.',
    adminTakeaway: 'Quem controla a vitrine, o pós-venda e os dados é o varejista, não a fabricante.',
  },
  q3_mercadolivre: {
    id: 'q3_mercadolivre',
    numberLabel: 'Pergunta 3',
    prompt: 'Isso é D2C?',
    mode: 'd2c',
    greenLabel: 'VERDE · SIM',
    greenSublabel: 'É D2C',
    redLabel: 'VERMELHO · NÃO',
    redSublabel: 'Não é D2C',
    expectedVote: 'green',
    answerHeadline: 'Resposta: SIM — Considerando que a própria marca é a vendedora.',
    explanation:
      'Mesmo operando dentro de um marketplace (Mercado Livre), é a Loja Oficial da Nike que define preço, estoque, nota fiscal e envia direto ao consumidor.',
    adminTakeaway: 'D2C em marketplace une alcance massivo de tráfego com venda direta da marca.',
  },
  q4_checkout_freight: {
    id: 'q4_checkout_freight',
    numberLabel: 'Pergunta 4',
    prompt: 'Vocês finalizariam essa compra?',
    mode: 'experience',
    greenLabel: 'VERDE · SIM',
    greenSublabel: 'Finalizaria · Boa experiência',
    redLabel: 'VERMELHO · NÃO',
    redSublabel: 'Abandonaria · Experiência ruim',
    expectedVote: 'red',
    answerHeadline: 'Impacto na Experiência: Frete surpresa gera abandono de carrinho.',
    explanation:
      'Quando custos extras (como R$ 39,90 de frete) aparecem apenas no último passo, o cliente sente quebra de transparência e frustração imediata.',
    adminTakeaway:
      'No e-commerce, custos ocultos no checkout são uma das maiores causas de abandono antes do pagamento.',
  },
  q5_cart_recovery: {
    id: 'q5_cart_recovery',
    numberLabel: 'Pergunta 5',
    prompt: 'No dia seguinte, Júlia recebe um cupom de frete grátis da Nike. Ela volta e finaliza a compra?',
    mode: 'experience',
    greenLabel: 'VERDE · SIM',
    greenSublabel: 'Ela volta e compra · Boa experiência',
    redLabel: 'VERMELHO · NÃO',
    redSublabel: 'Não volta · Experiência ruim',
    expectedVote: 'green',
    answerHeadline: 'Recuperação de Carrinho Abandonado: O contato direto converte a venda.',
    explanation:
      'Como a marca possui o cadastro e o histórico direto da Júlia, consegue agir rapidamente enviando um incentivo sob medida (frete grátis) que remove a objeção.',
    adminTakeaway:
      'No D2C, os dados primários (First-Party Data) permitem recuperar vendas perdidas com precisão.',
  },
  q6_exchange_owner: {
    id: 'q6_exchange_owner',
    numberLabel: 'Pergunta 6',
    prompt: 'Quem deve resolver o problema da troca?',
    mode: 'responsibility',
    greenLabel: 'A PRÓPRIA MARCA',
    greenSublabel: 'Nike · Quem realizou a venda',
    redLabel: 'TERCEIROS / CLIENTE',
    redSublabel: 'Transportadora ou outro',
    expectedVote: 'green',
    answerHeadline: 'Resposta: A própria marca, que realizou a venda.',
    explanation:
      'No modelo D2C, não existe "jogo de empurra" entre fabricante e revendedor. Quem vendeu assume 100% da responsabilidade pela logística reversa e pela solução.',
    adminTakeaway:
      'Centralizar o pós-venda protege a reputação da marca e elimina atritos para o cliente.',
  },
  q7_sac_quality: {
    id: 'q7_sac_quality',
    numberLabel: 'Pergunta 7',
    prompt: 'O atendimento foi bom?',
    mode: 'experience',
    greenLabel: 'VERDE · SIM',
    greenSublabel: 'Boa experiência',
    redLabel: 'VERMELHO · NÃO',
    redSublabel: 'Experiência ruim',
    expectedVote: 'green',
    answerHeadline: 'Atendimento Exemplar: Agilidade e empatia revertem o erro.',
    explanation:
      'O SAC pediu desculpas imediatamente, assumiu a troca gratuita e deu um prazo claro (até 3 dias). Isso transforma uma falha operacional em confiança.',
    adminTakeaway:
      'Um pós-venda resolutivo e sem burocracia vale mais que qualquer campanha de propaganda.',
  },
  q8_loyalty_repurchase: {
    id: 'q8_loyalty_repurchase',
    numberLabel: 'Pergunta 8',
    prompt: 'Depois de toda essa experiência, Júlia compraria novamente no site da Nike?',
    mode: 'experience',
    greenLabel: 'VERDE · SIM',
    greenSublabel: 'Compraria novamente · Boa experiência',
    redLabel: 'VERMELHO · NÃO',
    redSublabel: 'Não compraria · Experiência ruim',
    expectedVote: 'green',
    answerHeadline: 'Fidelização Conquistada: Confiança gera recompra e indicação.',
    explanation:
      'Mesmo havendo um erro no envio, a recuperação do carrinho, a troca gratuita e o atendimento humano mostraram que a marca se importa do início ao fim.',
    adminTakeaway:
      'No D2C, o verdadeiro lucro está na recompra recorrente e no relacionamento de longo prazo.',
  },
};

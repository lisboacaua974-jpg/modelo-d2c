export type VoteChoice = 'green' | 'red';

export type QuestionId =
  | 'q1_nike_site'
  | 'q2_netshoes'
  | 'q3_mercadolivre'
  | 'q4_checkout_freight'
  | 'q5_cart_recovery'
  | 'q6_exchange_owner'
  | 'q7_sac_quality'
  | 'q8_loyalty_repurchase';

export type SlideId =
  | 'home'
  | 'dynamics'
  | 'story'
  | 'stage1_channels'
  | 'stage2_cart'
  | 'stage2_recovery'
  | 'stage3_delivery'
  | 'stage3_sac'
  | 'stage4_loyalty'
  | 'final_result';

export interface SlideMeta {
  id: SlideId;
  index: number;
  shortLabel: string;
  title: string;
  sectionLabel: string;
}

export interface QuestionConfig {
  id: QuestionId;
  numberLabel: string;
  prompt: string;
  mode: 'd2c' | 'experience' | 'responsibility';
  greenLabel: string;
  greenSublabel: string;
  redLabel: string;
  redSublabel: string;
  expectedVote: VoteChoice;
  answerHeadline: string;
  explanation: string;
  adminTakeaway: string;
}

export type Weekday = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri';

export type DietaryOption =
  | 'Veg Only'
  | 'No Preference'
  | 'Light & Fresh'
  | 'High Protein';

export type PaymentPlan = 'pay-per-order' | 'lunchpass';

export type NavTarget =
  | 'onboarding'
  | 'step1'
  | 'step2'
  | 'step3'
  | 'step4'
  | 'home'
  | 'pay-per-order'
  | 'pay-lunchpass'
  | 'tracking';

export type TrackingStageIndex = 0 | 1 | 2 | 3;

export interface TrackingStageMeta {
  readonly badge: string;
  readonly kicker: string;
  readonly eta: string;
  readonly progress: string;
  readonly banner: string;
}

export interface LunchComposerState {
  currentNav: NavTarget;
  days: Weekday[];
  time: string;
  diet: DietaryOption[];
  budgetLabel: string;
  basePrice: number;
  paymentPlan: PaymentPlan;
  trackingStage: TrackingStageIndex;
}

export type WireframeFilter = 'all' | 'setup' | 'core';

export type FlowNodeId =
  | 'app-open'
  | 'set-preferences'
  | 'select-cuisine'
  | 'choose-budget-time'
  | 'preferences-saved'
  | 'confirm-order'
  | 'order-confirmation'
  | 'daily-reminder'
  | 'quick-reorder'
  | 'repeat-order'
  | 'satisfied'
  | 'provide-feedback'
  | 'system-address-feedback'
  | 'frequency-doubled'
  | 'system-habit'
  | 'exclusive-offers';

export type FlowNodeKind = 'process' | 'decision' | 'trigger' | 'system';

export interface FlowChoice {
  readonly label: string;
  readonly tone: 'neutral' | 'yes' | 'no' | 'loop';
  readonly nextId: FlowNodeId;
}

export interface FlowNodeMeta {
  readonly id: FlowNodeId;
  readonly title: string;
  readonly kind: FlowNodeKind;
  readonly phase: string;
  readonly description: string;
  readonly prototypeTarget?: NavTarget;
  readonly prototypeLabel?: string;
  readonly nextChoices: readonly FlowChoice[];
}

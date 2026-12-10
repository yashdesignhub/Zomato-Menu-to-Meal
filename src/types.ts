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

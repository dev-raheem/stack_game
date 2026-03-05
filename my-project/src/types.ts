export type Risk = "low" | "medium" | "high";

export type DartZone = {
  id: number;
  label: string;
  multiplier: number;
  weight: number;
  color: string;
};

export type PlayResult = {
  zone: DartZone;
  payout: number;
  selectedIndex: number;
};

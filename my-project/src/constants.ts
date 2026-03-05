import type { DartZone, Risk } from "./types";

export const ZONES_LOW: DartZone[] = [
    { id: 1, label: "0.4x", multiplier: 0.4, weight: 40, color: "pink" },
    { id: 2, label: "0.6x", multiplier: 0.6, weight: 30, color: "yellow" },
    { id: 3, label: "1.3x", multiplier: 1.3, weight: 20, color: "orange" },
    { id: 4, label: "3.1x", multiplier: 3.1, weight: 8, color: "pink" },
    { id: 5, label: "6x", multiplier: 6, weight: 1.5, color: "yellow" },
    { id: 6, label: "16x", multiplier: 16, weight: 0.5, color: "orange" },
];

export const ZONES_MEDIUM: DartZone[] = ZONES_LOW.map((z) => ({ ...z, weight: z.weight * 0.9 }));
export const ZONES_HIGH: DartZone[] = ZONES_LOW.map((z) => ({ ...z, weight: z.weight * 0.7 }));

export const RISK_MAP: Record<Risk, DartZone[]> = {
    low: ZONES_LOW,
    medium: ZONES_MEDIUM,
    high: ZONES_HIGH,
};

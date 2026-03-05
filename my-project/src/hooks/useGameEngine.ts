import { useState } from "react";
import type { Risk, PlayResult } from "../types";
import { RISK_MAP } from "../constants";
import { pickWeighted, expandToSegments } from "../utils";

export function useGameEngine(defaultRisk: Risk = "medium") {
    const [risk, setRisk] = useState<Risk>(defaultRisk);

    function play(bet: number): PlayResult {
        const zones = RISK_MAP[risk];
        const chosenZone = pickWeighted(zones);
        const payout = +(bet * chosenZone.multiplier).toFixed(2);

        const segments = expandToSegments(zones, 24);
        const indices = segments.map((s, i) => (s.id === chosenZone.id ? i : -1)).filter((i) => i >= 0);
        const selectedIndex = indices[Math.floor(Math.random() * indices.length)];

        return { zone: chosenZone, payout, selectedIndex };
    }

    return { risk, setRisk, play };
}

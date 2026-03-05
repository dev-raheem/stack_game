import type { DartZone } from "./types";

export function pickWeighted<T extends { weight: number }>(items: T[]) {
    const total = items.reduce((s, x) => s + x.weight, 0);
    let r = Math.random() * total;
    for (const it of items) {
        if (r < it.weight) return it;
        r -= it.weight;
    }
    return items[items.length - 1];
}

export function expandToSegments(zones: DartZone[], segmentCount = 24) {
    const totalW = zones.reduce((s, z) => s + z.weight, 0);
    const segments: DartZone[] = [];
    for (const z of zones) {
        const count = Math.max(1, Math.round((z.weight / totalW) * segmentCount));
        for (let i = 0; i < count; i++) segments.push(z);
    }
    while (segments.length < segmentCount) segments.push(zones[0]);
    if (segments.length > segmentCount) segments.length = segmentCount;
    return segments;
}

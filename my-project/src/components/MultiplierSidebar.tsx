import type { DartZone, PlayResult } from "../types";

export function MultiplierSidebar({ zones, history }: { zones: DartZone[], history: PlayResult[] }) {
    // Get last 4 results or show default multipliers
    const displayItems = history.slice(0, 4);
    while (displayItems.length < 4) {
        displayItems.push({ zone: zones[0], payout: 0, selectedIndex: 0 });
    }

    return (
        <div className="flex flex-col gap-3">
            {displayItems.map((item, idx) => (
                <div
                    key={idx}
                    className="bg-[#213743] rounded-lg px-6 py-4 text-center min-w-25"
                >
                    <div className="text-[#8b9bb0] text-lg font-bold">{item.zone.label}</div>
                </div>
            ))}
        </div>
    );
}

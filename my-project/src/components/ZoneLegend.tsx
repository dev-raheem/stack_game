export function ZoneLegend() {
    // Map multipliers to colors based on design
    const multiplierColors: Record<string, string> = {
        "0.2x": "bg-[#2f4a5c]",
        "0.5x": "bg-[#2f4a5c]",
        "2.5x": "bg-[#f59e0b]",
        "3.6x": "bg-[#f97316]",
        "8.8x": "bg-[#ec4899]",
        "63x": "bg-[#22c55e]",
    };

    const displayMultipliers = ["0.2x", "0.5x", "2.5x", "3.6x", "8.8x", "63x"];

    return (
        <div className="flex gap-2 justify-center">
            {displayMultipliers.map((multiplier) => {
                const bgColor = multiplierColors[multiplier];
                const isHighlighted = ["2.5x", "3.6x", "8.8x", "63x"].includes(multiplier);

                return (
                    <div key={multiplier} className="flex flex-col items-center gap-2">
                        <div
                            className={`px-6 py-3 rounded-lg ${bgColor} text-white text-base font-bold ${isHighlighted ? "brightness-110" : ""
                                }`}
                        >
                            {multiplier}
                        </div>
                        <div className={`w-full h-1 rounded-full ${bgColor}`} />
                    </div>
                );
            })}
        </div>
    );
}

import type { Risk } from "../types";

export function ControlPanel({
    bet,
    setBet,
    onPlay,
    risk,
    setRisk,
    isPlaying,
    mode,
    setMode,
}: {
    bet: number;
    setBet: (v: number) => void;
    onPlay: () => void;
    risk: Risk;
    setRisk: (r: Risk) => void;
    isPlaying: boolean;
    mode: "manual" | "auto";
    setMode: (m: "manual" | "auto") => void;
}) {

    return (
        <div className="w-full max-w-sm">
            <div className="bg-[#213743] rounded-2xl overflow-hidden">
                {/* Manual/Auto Tabs */}
                <div className="flex p-2 gap-2">
                    <button
                        onClick={() => setMode("manual")}
                        className={`flex-1 py-2.5 font-medium text-sm rounded-xl transition-colors ${mode === "manual"
                            ? "bg-[#1a2c38] text-white"
                            : "bg-transparent text-gray-400 hover:text-gray-300"
                            }`}
                    >
                        Manual
                    </button>
                    <button
                        onClick={() => setMode("auto")}
                        className={`flex-1 py-2.5 font-medium text-sm rounded-xl transition-colors ${mode === "auto"
                            ? "bg-[#1a2c38] text-white"
                            : "bg-transparent text-gray-400 hover:text-gray-300"
                            }`}
                    >
                        Auto
                    </button>
                </div>

                <div className="p-4 pt-2">
                    {/* Bet Amount */}
                    <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                            <label className="text-[#8b9bb0] text-sm font-medium">Bet Amount</label>
                            <span className="text-[#557086] text-xs">0.00000000 LTC</span>
                        </div>
                        <div className="flex gap-2">
                            <div className="flex-1 relative">
                                <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
                                    <span className="text-white font-medium">GHS</span>
                                </div>
                                <input
                                    type="number"
                                    min={0}
                                    step="0.01"
                                    value={bet}
                                    onChange={(e) => setBet(Number(e.target.value))}
                                    disabled={isPlaying}
                                    className="w-full p-3 pl-16 pr-12 rounded-lg bg-[#0f212e] text-white border-none outline-none disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                                    placeholder="0.00"
                                />
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                                    {/* Ghana Flag */}
                                    <div className="w-6 h-4 rounded-sm overflow-hidden flex flex-col">
                                        <div className="h-1/3 bg-red-600"></div>
                                        <div className="h-1/3 bg-yellow-400 flex items-center justify-center">
                                            <div className="w-2 h-2 text-black text-xs leading-none">★</div>
                                        </div>
                                        <div className="h-1/3 bg-green-600"></div>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => setBet(bet / 2)}
                                disabled={isPlaying}
                                className="px-4 py-3 rounded-lg bg-[#0f212e] text-gray-300 hover:text-white transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                ½
                            </button>
                            <button
                                onClick={() => setBet(bet * 2)}
                                disabled={isPlaying}
                                className="px-4 py-3 rounded-lg bg-[#0f212e] text-gray-300 hover:text-white transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                2×
                            </button>
                        </div>
                    </div>

                    {/* Difficulty */}
                    <div className="mb-4">
                        <label className="text-[#8b9bb0] text-sm mb-2 block font-medium">Difficulty</label>
                        <select
                            value={risk}
                            onChange={(e) => setRisk(e.target.value as Risk)}
                            disabled={isPlaying}
                            className="w-full p-3 rounded-lg bg-[#0f212e] text-white outline-none appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                            style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%23ffffff' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                                backgroundRepeat: "no-repeat",
                                backgroundPosition: "right 12px center",
                            }}
                        >
                            <option value="high">Hard</option>
                            <option value="medium">Medium</option>
                            <option value="low">Easy</option>
                        </select>
                    </div>

                    {/* Bet Button */}
                    <button
                        onClick={onPlay}
                        disabled={isPlaying || bet <= 0}
                        className="w-full bg-[#00e701] hover:brightness-110 text-[#0a1f1a] font-bold py-3.5 rounded-lg transition-all text-base disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:brightness-100"
                    >
                        {isPlaying ? "Spinning..." : "Bet"}
                    </button>
                </div>
            </div>
        </div>
    );
}

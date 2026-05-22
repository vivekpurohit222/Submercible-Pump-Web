import React, { useState } from 'react';
import { Search, ShieldCheck, Zap, Waves, TableProperties, HelpCircle } from 'lucide-react';

export const SEOSect: React.FC = () => {
  const [borewellDepth, setBorewellDepth] = useState<number>(150);

  // Sizing Sorter
  const getAdvisement = (depth: number) => {
    if (depth <= 100) {
      return { hp: '1.5 - 2.0 HP', phase: 'Single Phase', stages: '10 - 15 Stages', flow: '80 - 180 LPM', usage: 'Domestic overhead tanks & small farms' };
    } else if (depth <= 200) {
      return { hp: '3.0 - 5.0 HP', phase: 'Single Phase / Three Phase', stages: '18 - 25 Stages', flow: '100 - 300 LPM', usage: 'Standard rural borewells & drip irrigation' };
    } else if (depth <= 400) {
      return { hp: '5.0 - 7.5 HP', phase: 'Three Phase (415V)', stages: '28 - 35 Stages', flow: '150 - 400 LPM', usage: 'Deep borewells, commercial estates & orchards' };
    } else {
      return { hp: '10.0 - 15.0 HP', phase: 'Three Phase High Strength', stages: '40+ Stages', flow: '200 - 600 LPM', usage: 'Industrial lift water, heavy sugar refineries, deep drought zones' };
    }
  };

  const advice = getAdvisement(borewellDepth);

  const ST_WATER_TABLES = [
    { state: 'Punjab', avgDepth: '220 - 320 ft', situation: 'Critical water depletion. Requires high-stage energy-efficient 4" or 6" borewells.', recHp: '5.0 HP to 7.5 HP' },
    { state: 'Gujarat', avgDepth: '180 - 280 ft', situation: 'Sandy water tables in Saurashtra. Requires abrasion-resistant polymer impellers.', recHp: '3.0 HP to 5.0 HP' },
    { state: 'Maharashtra', avgDepth: '120 - 200 ft', situation: 'Basaltic rock wells. Openwell submersibles are optimal for sumps and wide open borewells.', recHp: '3.0 HP or Monoblock' },
    { state: 'Tamil Nadu', avgDepth: '250 - 400 ft', situation: 'Hard granite bores. High-head multistage pumps are necessary for continuous flow.', recHp: '5.0 HP to 10.0 HP' },
    { state: 'Rajasthan', avgDepth: '350 - 600 ft', situation: 'Hyper-dry zone. Extreme heads. Specialized heavy duty 6" stainless-steel series with sand guards.', recHp: '7.5 HP to 15.0 HP' },
  ];

  return (
    <div id="advisor-panel" class="bg-[#fcfbfc] border-y border-gray-100 py-16 px-4 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto">
        <div class="text-center max-w-3xl mx-auto mb-12">
          <span class="text-xs font-bold tracking-wider text-amber-600 uppercase">Industrial Technical Advisory</span>
          <h2 class="text-3xl font-bold font-['Space_Grotesk'] text-[#1c1c1e] mt-2 tracking-tight">
            Selecting the Optimal Submersible Pump for Indian Hard-Water & Depleting Wells
          </h2>
          <p class="text-gray-500 mt-3 text-sm font-['Plus_Jakarta_Sans']">
            Indian groundwater tables vary vastly across geological formations. From hard granite fractures in Tamil Nadu to porous sand bed deep bores in Gujarat, buying decision requires rigorous technical selection.
          </p>
        </div>

        {/* Advisor Selector */}
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          <div class="lg:col-span-5 bg-white p-6 rounded-xl border border-gray-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-2 mb-4 text-[#1c1c1e]">
                <Zap class="w-5 h-5 text-amber-500" />
                <h3 class="font-bold text-base font-['Space_Grotesk']">Borewell Depth Advisor</h3>
              </div>
              <p class="text-xs text-gray-500 mb-6">
                Drag the slider to your drill depth (in feet) to find the mandated heavy-duty horse power rating and phase configuration.
              </p>

              <div class="mb-6">
                <div class="flex justify-between text-xs font-semibold text-gray-600 mb-2">
                  <span>Current Depth</span>
                  <span class="text-amber-600 font-bold">{borewellDepth} Feet ({Math.round(borewellDepth * 0.3048)} Meters)</span>
                </div>
                <input
                  id="depth-slider"
                  type="range"
                  min="50"
                  max="600"
                  step="10"
                  value={borewellDepth}
                  onChange={(e) => setBorewellDepth(Number(e.target.value))}
                  class="w-full accent-amber-500 bg-gray-100 hover:bg-gray-200 cursor-pointer h-2 rounded-lg"
                />
                <div class="flex justify-between text-[10px] text-gray-405 mt-1">
                  <span>50 ft (Shallow)</span>
                  <span>300 ft</span>
                  <span>600 ft (Deep)</span>
                </div>
              </div>
            </div>

            <div class="bg-amber-50/60 p-4 rounded-lg border border-amber-100">
              <span class="text-[10px] uppercase font-bold tracking-wider text-amber-700 block mb-1">Recommended Configuration</span>
              <div class="grid grid-cols-2 gap-y-3 gap-x-2 text-xs text-gray-750">
                <div>
                  <span class="text-gray-400 block text-[10px]">Motor Power</span>
                  <strong class="text-[#1c1c1e] text-sm">{advice.hp}</strong>
                </div>
                <div>
                  <span class="text-gray-400 block text-[10px]">Electrical Phase</span>
                  <strong class="text-[#1c1c1e] text-sm">{advice.phase}</strong>
                </div>
                <div>
                  <span class="text-gray-400 block text-[10px]">Impeller Stages</span>
                  <strong class="text-[#1c1c1e] text-sm">{advice.stages}</strong>
                </div>
                <div>
                  <span class="text-gray-400 block text-[10px]">Approx Discharge</span>
                  <strong class="text-[#1c1c1e] text-sm">{advice.flow}</strong>
                </div>
              </div>
              <p class="text-[11px] text-amber-800 mt-3 font-medium border-t border-amber-100 pt-2">
                <strong>Best For:</strong> {advice.usage}
              </p>
            </div>
          </div>

          <div class="lg:col-span-7 bg-white p-6 rounded-xl border border-gray-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-2 mb-4 text-[#1c1c1e]">
                <Waves class="w-5 h-5 text-blue-500" />
                <h3 class="font-bold text-base font-['Space_Grotesk']">Regional Hydro-Geological Reference Table</h3>
              </div>
              <p class="text-xs text-gray-400 mb-4">
                Groundwater extraction guidelines mapped to prevailing power grid metrics and soil abrasiveness across industrial belts.
              </p>

              <div class="overflow-x-auto">
                <table class="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr class="bg-gray-50 border-b border-gray-200">
                      <th class="p-2.5 font-bold text-gray-600">Indian State</th>
                      <th class="p-2.5 font-bold text-gray-600">Groundwater Depth</th>
                      <th class="p-2.5 font-bold text-gray-600">Geological Profile</th>
                      <th class="p-2.5 font-bold text-gray-600 text-right">Standard Spec</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ST_WATER_TABLES.map((row) => (
                      <tr key={row.state} class="border-b border-gray-100 hover:bg-gray-50">
                        <td class="p-2.5 font-bold text-gray-800">{row.state}</td>
                        <td class="p-2.5 text-gray-600">{row.avgDepth}</td>
                        <td class="p-2.5 text-gray-500 text-[11px] leading-tight">{row.situation}</td>
                        <td class="p-2.5 text-amber-600 font-bold text-[11px] text-right">{row.recHp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div class="text-[11px] text-gray-505 bg-gray-50 p-3 rounded mt-4 border border-gray-150">
              💡 <strong>Fluctuation Guard:</strong> Our motors are wound with premium double-shielded dynamic copper wire conforming to <strong>IS: 8783</strong>, providing seamless endurance even under acute single-phasing or severe agricultural grid drops in rural feeder lines.
            </div>
          </div>
        </div>

        {/* Tech Grid */}
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white border border-gray-200/70 p-5 rounded-lg">
            <div class="w-8 h-8 rounded bg-amber-50 flex items-center justify-center text-amber-600 mb-3">
              <ShieldCheck class="w-5 h-5" />
            </div>
            <h4 class="font-bold text-sm text-[#1c1c1e] mb-1.5 font-['Space_Grotesk']">BIS / BEE Star High-Efficiency standards</h4>
            <p class="text-xs text-gray-500 leading-relaxed font-['Plus_Jakarta_Sans']">
              All motors conform strictly to IS: 12225 Bureau of Indian Standards guidelines. Energy efficiency is guaranteed with BEE 5-star ratings, ensuring lowest possible electricity costs for farm feeders.
            </p>
          </div>

          <div class="bg-white border border-gray-200/70 p-5 rounded-lg">
            <div class="w-8 h-8 rounded bg-blue-50 flex items-center justify-center text-blue-600 mb-3">
              <Waves class="w-5 h-5" />
            </div>
            <h4 class="font-bold text-sm text-[#1c1c1e] mb-1.5 font-['Space_Grotesk']">Abrasion-Resistant Bronze Impellers</h4>
            <p class="text-xs text-gray-500 leading-relaxed font-['Plus_Jakarta_Sans']">
              Equipped with heavy radial and mixed flow structural impellers using durable leaded bronze housing and stainless steel bushes, designed perfectly to bypass silty water without rapid structural decay.
            </p>
          </div>

          <div class="bg-white border border-gray-200/70 p-5 rounded-lg">
            <div class="w-8 h-8 rounded bg-green-50 flex items-center justify-center text-green-600 mb-3">
              <TableProperties class="w-5 h-5" />
            </div>
            <h4 class="font-bold text-sm text-[#1c1c1e] mb-1.5 font-['Space_Grotesk']">Comprehensive Sand Guard Filter Array</h4>
            <p class="text-xs text-gray-500 leading-relaxed font-['Plus_Jakarta_Sans']">
              Engineered with physical sand protection shields and robust synthetic seal barriers to ensure absolute protection of wet-wound water-cool bearings from sandy mud standard to newly drilled rural bores.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

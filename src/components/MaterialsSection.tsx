import React, { useState } from 'react';
import { PROTOTYPE_BOM, SYSTEM_COMPARISON, TEST_PLATE_BOM } from '../data/cryocapData';
import { CheckCircle2 } from 'lucide-react';

export const MaterialsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'prototype' | 'bench' | 'compare'>('compare');

  return (
    <section id="materials" className="py-16 lg:py-22 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7] mb-2">
            Local Supply Chain · Transparent Costing
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#0A1D3B] [text-wrap:balance]">
            Materials &amp; benchmark comparison
          </h2>
          <p className="mt-2 text-[#475569] max-w-[65ch]">
            Every CryoCap component is sourced locally in Egypt without refrigeration compressors.
            Prices reflect pharmacy, supermarket, and Makers Electronics quotes (54–56 EGP/USD reference).
          </p>
        </div>

        {/* Clean Tab Switcher */}
        <div
          role="tablist"
          aria-label="Materials and comparison tables"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white border border-[#DCE6F4] self-start lg:self-auto"
        >
          {(
            [
              { id: 'compare', label: 'vs. Paxman & Amma' },
              { id: 'prototype', label: 'CryoCap BOM (1,465 EGP)' },
              { id: 'bench', label: 'Test Plate (330–380 EGP)' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#0A1D3B] text-white'
                  : 'text-[#475569] hover:text-[#0A1D3B] hover:bg-[#EDF2F9]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table Card */}
      <div className="rounded-2xl bg-white border border-[#DCE6F4] cryo-card-shadow overflow-hidden">
        {activeTab === 'compare' && (
          <div className="overflow-x-auto cryo-scroll">
            <table className="w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr className="bg-[#0A1D3B] text-white text-xs uppercase tracking-wider">
                  <th className="py-4 px-5 font-bold">Attribute</th>
                  <th className="py-4 px-5 font-bold bg-[#0284C7]/30">CryoCap (Phase 1)</th>
                  <th className="py-4 px-5 font-bold">Paxman</th>
                  <th className="py-4 px-5 font-bold">Amma (Cooler Heads)</th>
                  <th className="py-4 px-5 font-bold">Cold-Gel Caps</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF2F9] text-sm">
                {SYSTEM_COMPARISON.map((row, idx) => (
                  <tr key={row.feature} className={idx % 2 === 1 ? 'bg-[#F8FBFF]' : 'bg-white'}>
                    <td className="py-3.5 px-5 font-bold text-[#0A1D3B] whitespace-nowrap">{row.feature}</td>
                    <td className="py-3.5 px-5 font-semibold text-[#0369A1] bg-[#E0F2FE]/35">
                      <span className="inline-flex items-start gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                        <span>{row.cryocap}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-[#475569]">{row.paxman}</td>
                    <td className="py-3.5 px-5 text-[#475569]">{row.amma}</td>
                    <td className="py-3.5 px-5 text-[#475569]">{row.coldGel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'prototype' && (
          <div>
            <div className="px-5 py-3.5 bg-[#F4F8FD] border-b border-[#DCE6F4] flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-[#0A1D3B]">Full CryoCap Prototype Materials (Poster Table 1)</span>
              <span className="font-mono font-bold text-[#0284C7]">Total Cost: 1,465 EGP (≈ $27 USD)</span>
            </div>
            <div className="overflow-x-auto cryo-scroll">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-[#0A1D3B] text-white text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-5 font-bold">Item</th>
                    <th className="py-3.5 px-5 font-bold">Quantity</th>
                    <th className="py-3.5 px-5 font-bold">Usage</th>
                    <th className="py-3.5 px-5 font-bold">Source</th>
                    <th className="py-3.5 px-5 font-bold text-right">Cost (EGP)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF2F9] text-sm">
                  {PROTOTYPE_BOM.map((row, idx) => (
                    <tr key={row.item} className={idx % 2 === 1 ? 'bg-[#F8FBFF]' : 'bg-white'}>
                      <td className="py-3 px-5 font-semibold text-[#0A1D3B]">{row.item}</td>
                      <td className="py-3 px-5 text-[#475569] font-mono text-xs">{row.quantity}</td>
                      <td className="py-3 px-5 text-[#475569]">{row.usage}</td>
                      <td className="py-3 px-5 text-[#64748B] text-xs">{row.source}</td>
                      <td className="py-3 px-5 text-right font-mono font-bold text-[#0A1D3B] tabular-nums">
                        {row.costEgp}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#E0F2FE]/50 font-bold text-[#0A1D3B]">
                    <td className="py-3.5 px-5" colSpan={4}>
                      Total Prototype Cost
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono text-base tabular-nums text-[#0369A1]">
                      1,465 EGP
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'bench' && (
          <div>
            <div className="px-5 py-3.5 bg-[#F4F8FD] border-b border-[#DCE6F4] flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-[#0A1D3B]">10×10 cm Heated Test Plate BOM (Includes KSD301 &amp; 2 A Fuse)</span>
              <span className="font-mono font-bold text-[#0284C7]">Total: ≈ 330–380 EGP (+100 EGP if 12 V adapter needed)</span>
            </div>
            <div className="overflow-x-auto cryo-scroll">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-[#0A1D3B] text-white text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-5 font-bold">Item</th>
                    <th className="py-3.5 px-5 font-bold">Quantity</th>
                    <th className="py-3.5 px-5 font-bold">Used For</th>
                    <th className="py-3.5 px-5 font-bold">Where to Buy</th>
                    <th className="py-3.5 px-5 font-bold text-right">Est. EGP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF2F9] text-sm">
                  {TEST_PLATE_BOM.map((row, idx) => (
                    <tr key={row.item} className={idx % 2 === 1 ? 'bg-[#F8FBFF]' : 'bg-white'}>
                      <td className="py-3 px-5 font-semibold text-[#0A1D3B]">{row.item}</td>
                      <td className="py-3 px-5 text-[#475569] font-mono text-xs">{row.quantity}</td>
                      <td className="py-3 px-5 text-[#475569]">{row.usage}</td>
                      <td className="py-3 px-5 text-[#64748B] text-xs">{row.source}</td>
                      <td className="py-3 px-5 text-right font-mono font-bold text-[#0A1D3B] tabular-nums">
                        {row.costEgp}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#E0F2FE]/50 font-bold text-[#0A1D3B]">
                    <td className="py-3.5 px-5" colSpan={4}>
                      Total Bench Plate Cost (* starred prices are estimates; unstarred verified at Makers Electronics)
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono text-base tabular-nums text-[#0369A1]">
                      ≈ 330–380
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

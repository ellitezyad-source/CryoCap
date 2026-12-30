import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#06142B] text-white py-12 border-t border-white/10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-6">
          <div className="font-display font-extrabold text-2xl tracking-tight">CRYOCAP</div>
          <p className="mt-2.5 text-sm text-[#94A3B8] max-w-[52ch] leading-relaxed">
            Semi-Automated Scalp Hypothermia System for Chemotherapy-Induced Alopecia Prevention.
            ISEF / BASEF Biomedical Engineering Project — Phase 1 Digital Twin &amp; System Architecture.
          </p>
          <p className="mt-3 text-xs text-[#FDE68A]/90">
            All thermal curves and dose-record readouts shown on this site are calibrated modeled predictions
            (±3°C uncertainty). No human-subject testing has been performed.
          </p>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#7DD3FC] mb-3">Sections</h4>
          <ul className="space-y-2 text-sm text-[#CBD5E1]">
            <li><a href="#overview" className="hover:text-white transition-colors">Overview</a></li>
            <li><a href="#simulator" className="hover:text-white transition-colors">Patient Simulator</a></li>
            <li><a href="#experiments" className="hover:text-white transition-colors">Experiments (E1–E6)</a></li>
            <li><a href="#materials" className="hover:text-white transition-colors">Materials &amp; Cost</a></li>
            <li><a href="#hardware" className="hover:text-white transition-colors">Hardware &amp; Safety</a></li>
            <li><a href="#roadmap" className="hover:text-white transition-colors">Phase 2 Roadmap</a></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#7DD3FC] mb-3">Core Specifications</h4>
          <ul className="space-y-2 text-xs font-mono text-[#CBD5E1]">
            <li>PCM: MgSO₄·11H₂O (−3.7° to −3.9°C)</li>
            <li>Coolant: 30% glycerol (−9.5°C fp)</li>
            <li>Target: 18–22°C scalp skin</li>
            <li>Prototype BOM: 1,465 EGP</li>
            <li>Test Plate BOM: ≈330–380 EGP</li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B]">
        <span>© {new Date().getFullYear()} CryoCap Engineering Team · Phase 1 Modeled Data</span>
        <span>100% Offline Local Digital Twin · Zero External Telemetry</span>
      </div>
    </footer>
  );
};
